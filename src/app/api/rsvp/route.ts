import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';
import {
  hasLikelySpamContent,
  hasSuspiciousRepetition,
  hasUrlOrContact,
  isValidVietnamPhone,
  normalizeSpaces,
} from '@/lib/spam';
import { getSupabaseClient } from '@/lib/supabase';

interface RSVPRequestBody {
  name: string;
  phone?: string;
  attending: boolean | string;
  guestsCount?: number | string;
  side?: 'groom' | 'bride' | 'both';
  event?: 'groom' | 'bride' | 'both';
  message?: string;
  dietaryRequirements?: string;
  website?: string;
}

const getEnv = (key: string): string | null => {
  const value = process.env[key]?.trim();
  return value ? value : null;
};

const getSheetsClient = () => {
  const clientEmail = getEnv('GOOGLE_SERVICE_ACCOUNT_EMAIL');
  let privateKey = getEnv('GOOGLE_PRIVATE_KEY');

  if (!clientEmail || !privateKey) {
    return null;
  }

  if (privateKey.startsWith('"') && privateKey.endsWith('"')) {
    privateKey = privateKey.slice(1, -1);
  }
  privateKey = privateKey.replace(/\\n/g, '\n');

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return google.sheets({ version: 'v4', auth });
};

export async function POST(req: NextRequest) {
  try {
    const raw = (await req.json()) as Partial<RSVPRequestBody>;

    // 1. Honeypot check
    if (raw.website && raw.website.trim()) {
      return NextResponse.json(
        { success: false, message: 'Yêu cầu không hợp lệ.' },
        { status: 400 }
      );
    }

    const name = typeof raw.name === 'string' ? normalizeSpaces(raw.name) : '';
    const phone = typeof raw.phone === 'string' ? normalizeSpaces(raw.phone) : '';
    const message = typeof raw.message === 'string' ? normalizeSpaces(raw.message) : '';

    // 2. Validate name
    if (!name || name.length < 2 || name.length > 50 || hasSuspiciousRepetition(name)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Vui lòng nhập họ và tên hợp lệ (từ 2 đến 50 ký tự).',
        },
        { status: 400 }
      );
    }

    // 3. Validate phone when provided
    if (phone) {
      const digitsOnly = phone.replace(/[\s\-()+.]/g, '');
      if (!isValidVietnamPhone(phone) && !/^\d{7,15}$/.test(digitsOnly)) {
        return NextResponse.json(
          {
            success: false,
            message: 'Vui lòng nhập số điện thoại hợp lệ hoặc để trống.',
          },
          { status: 400 }
        );
      }
    }

    // 4. Validate message
    if (
      message.length > 280 ||
      hasSuspiciousRepetition(message) ||
      hasLikelySpamContent(message) ||
      hasUrlOrContact(message)
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            'Nội dung lời nhắn có dấu hiệu bất thường hoặc chứa liên kết quảng cáo.',
        },
        { status: 400 }
      );
    }

    const attending =
      raw.attending === true || raw.attending === 'yes' || raw.attending === 'true';
    const guestsCount = attending ? Math.max(1, Number(raw.guestsCount) || 1) : 0;
    const side = raw.side || 'both';

    const now = new Date();
    const timestamp = now.toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const userAgent = req.headers.get('user-agent') ?? '';
    const forwardedFor = req.headers.get('x-forwarded-for') ?? '';
    const realIp = req.headers.get('x-real-ip') ?? '';
    const ipAddress =
      (forwardedFor ? forwardedFor.split(',')[0].trim() : '') || realIp || '';

    const attendanceLabel = attending ? 'Có' : 'Không';
    const guestOfLabel =
      side === 'bride' ? 'Nhà Gái' : side === 'groom' ? 'Nhà Trai' : 'Cả Hai';
    const eventLabel =
      raw.event === 'bride'
        ? 'Nhà Gái'
        : raw.event === 'groom'
          ? 'Nhà Trai'
          : guestOfLabel;

    let savedToGoogleSheets = false;
    let savedToSupabase = false;
    let googleSheetError: string | null = null;

    // Save to Google Sheets (10 columns A -> J matching reference project)
    const sheetId = getEnv('GOOGLE_SHEET_ID');
    const sheetName = getEnv('GOOGLE_SHEET_NAME');
    const sheets = getSheetsClient();

    if (sheetId && sheets) {
      const rowData = [
        timestamp,
        name,
        phone,
        attendanceLabel,
        guestOfLabel,
        guestsCount.toString(),
        eventLabel,
        message,
        userAgent,
        ipAddress,
      ];

      try {
        const targetRange = sheetName ? `${sheetName}!A:J` : 'A:J';
        await sheets.spreadsheets.values.append({
          spreadsheetId: sheetId,
          range: targetRange,
          valueInputOption: 'RAW',
          requestBody: {
            values: [rowData],
          },
        });
        savedToGoogleSheets = true;
      } catch (primaryErr) {
        try {
          await sheets.spreadsheets.values.append({
            spreadsheetId: sheetId,
            range: 'A:J',
            valueInputOption: 'RAW',
            requestBody: {
              values: [rowData],
            },
          });
          savedToGoogleSheets = true;
        } catch (fallbackErr) {
          googleSheetError =
            fallbackErr instanceof Error
              ? fallbackErr.message
              : primaryErr instanceof Error
                ? primaryErr.message
                : 'Google Sheets append failed';
          console.error('Google Sheets Service Account error:', googleSheetError);
        }
      }
    }

    // Backup to Supabase `rsvp` table if configured
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { error } = await supabase.from('rsvp').insert([
          {
            name,
            phone: phone || null,
            attending,
            guests_count: Math.max(1, guestsCount),
            side,
            message: message || null,
            dietary_requirements: raw.dietaryRequirements || null,
          },
        ]);
        if (!error) {
          savedToSupabase = true;
        }
      }
    } catch {
      // Ignore Supabase backup errors
    }

    if (savedToGoogleSheets) {
      return NextResponse.json({
        success: true,
        mode: 'google_sheet',
        savedToBackend: true,
        message: 'Xác nhận tham dự đã được lưu vào Google Sheet thành công!',
        data: { name, phone, attending, guestsCount, side, message, timestamp },
      });
    }

    if (savedToSupabase) {
      return NextResponse.json({
        success: true,
        mode: 'supabase',
        savedToBackend: true,
        message: 'Xác nhận tham dự đã được lưu vào Supabase thành công!',
        data: { name, phone, attending, guestsCount, side, message, timestamp },
      });
    }

    return NextResponse.json({
      success: true,
      mode: 'local',
      savedToBackend: false,
      warning:
        googleSheetError ||
        'Chưa cấu hình Google Sheets Service Account hoặc Supabase.',
      data: { name, phone, attending, guestsCount, side, message, timestamp },
    });
  } catch (err) {
    console.error('RSVP API route error:', err);
    return NextResponse.json(
      {
        success: false,
        message: 'Có lỗi xảy ra khi xử lý yêu cầu. Vui lòng thử lại sau.',
      },
      { status: 500 }
    );
  }
}

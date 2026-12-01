export type Language = 'vi' | 'en';

export type LocalizedText = Record<Language, string>;

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
  };
  language: {
    label: string;
    viName: string;
    enName: string;
    switchAria: string;
  };
  hud: {
    invitationLabel: string;
    loveUnit: string;
    heartsTooltip: string;
    menu: string;
    menuAria: string;
    chapterMenuAria: string;
    musicOn: string;
    musicOff: string;
    sfxOn: string;
    sfxOff: string;
    levelShort: {
      0: string;
      1: string;
      2: string;
      3: string;
      4: string;
    };
    levelCodePrefix: string;
  };
  menu: {
    title: string;
    closeAria: string;
    heartsSummary: string;
    loveSummary: string;
    chapterSelect: string;
    play: string;
    musicLabel: string;
    sfxLabel: string;
    on: string;
    off: string;
    skipToInvitation: string;
    restartStory: string;
  };
  levels: {
    levelPrefix: string;
    titles: {
      0: string;
      1: string;
      2: string;
      3: string;
      4: string;
    };
  };
  startScreen: {
    title: string;
    subtitle: string;
    startSubtitle: string;
    startGame: string;
    continueStory: string;
    pressStart: string;
    skipToInvitation: string;
    backdropAlt: string;
  };
  dialogue: {
    narrator: string;
    memoryPrefix: string;
    tapToContinue: string;
    tapToReveal: string;
    tapToBeginLevel1: string;
    tapToContinueExploring: string;
    tapLandmarksOrContinue: string;
    skip: string;
    skipIntro: string;
    skipScene: string;
  };
  collectible: {
    tapLabel: string;
    lovePlus10: string;
    lovePlus999: string;
    defaultAria: string;
    titleTooltip: string;
    level1Aria: string;
    level2Aria: string;
    level3Aria: string;
    level4Aria: string;
  };
  levelComplete: {
    title: string;
    heartCollected: string;
    heartWaiting: string;
    nextLevel: string;
    unlockFinalLevel: string;
    stayHere: string;
    level1Subtitle: string;
    level2Subtitle: string;
    level3Subtitle: string;
    proposalBonusBadge: string;
  };
  story: {
    intro: [string, string, string];
    level1: {
      heading: string;
      bgAlt: string;
      meetAction: string;
      meetAria: string;
      interactBrideAria: string;
      interactGroomAria: string;
      lines: [string, string, string];
    };
    level2: {
      heading: string;
      bgAlt: string;
      memoriesCounter: string;
      hotspots: {
        cafe: { label: string; memory: string };
        flowers: { label: string; memory: string };
        lamp: { label: string; memory: string };
      };
      lines: [string, string];
    };
    level3: {
      heading: string;
      bgAlt: string;
      lines: [string, string, string, string];
    };
    level4: {
      heading: string;
      bgAlt: string;
      choseForever: string;
      areGettingMarried: string;
      openInvitation: string;
    };
  };
  invitation: {
    eyebrow: string;
    proseLine1: string;
    proseLine2: string;
    proseLine3: string;
    groomFamily: string;
    brideFamily: string;
    fatherLabel: string;
    motherLabel: string;
    groomRole: string;
    brideRole: string;
    rsvpNow: string;
    replayStory: string;
    viewMap: string;
    srDate: string;
    srTime: string;
    srAddress: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
  };
  countdown: {
    title: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    todayIsTheDay: string;
  };
  rsvp: {
    replyByPrefix: string;
    title: string;
    subtitle: string;
    guestNameLabel: string;
    guestNamePlaceholder: string;
    phoneLabel: string;
    optional: string;
    phonePlaceholder: string;
    attendanceLegend: string;
    attendYes: string;
    attendNo: string;
    sideLegend: string;
    sideGroom: string;
    sideBride: string;
    sideBoth: string;
    guestCountLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    sendingButton: string;
    questAccepted: string;
    wishesReceived: string;
    thankYouPrefix: string;
    summaryAttendance: string;
    summarySide: string;
    summaryAttendingCount: string;
    summaryGuestSingular: string;
    summaryGuestPlural: string;
    summaryUnable: string;
    summaryPhone: string;
    summaryNote: string;
    editResponse: string;
    genericError: string;
    validation: {
      nameRequired: string;
      nameTooShort: string;
      phoneInvalid: string;
      guestCountInvalid: string;
    };
    service: {
      savedMessage: string;
      previewMessage: string;
      httpErrorPrefix: string;
    };
  };
  guestbook: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    relationshipLabel: string;
    relationships: {
      friend: string;
      colleague: string;
      family: string;
      relative: string;
      other: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submittingButton: string;
    thankYouFooter: string;
    wishesCountSuffix: string;
    listTitle: string;
    refreshButton: string;
    loadingText: string;
    emptyTitle: string;
    emptySubtitle: string;
    likeTooltip: string;
    localModeNotice: string;
    supabaseModeNotice: string;
    justNow: string;
    minutesAgoSuffix: string;
    hoursAgoSuffix: string;
    yesterday: string;
    daysAgoSuffix: string;
    validation: {
      nameRequired: string;
      messageRequired: string;
    };
  };
  gift: {
    title: string;
    revealButton: string;
    hideButton: string;
    bankDetailsTitle: string;
    bankLabel: string;
    accountHolderLabel: string;
    accountNumberLabel: string;
    transferSyntaxLabel: string;
    copyButton: string;
    copiedButton: string;
    qrHelper: string;
    qrAriaPrefix: string;
  };
  finalScreen: {
    bgAlt: string;
    headline: string;
    thankYou: string;
    replayAdventure: string;
  };
  sprites: {
    brideAria: string;
    groomAria: string;
  };
}

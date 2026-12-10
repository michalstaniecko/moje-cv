import type { Dictionary } from './en'

export const de: Dictionary = {
  appName: 'CV Drawer',
  menu: {
    about: (appName) => `Über ${appName}`,
    services: 'Dienste',
    hide: (appName) => `${appName} ausblenden`,
    hideOthers: 'Andere ausblenden',
    showAll: 'Alle einblenden',
    quit: (appName) => `${appName} beenden`,
    file: 'Ablage',
    newCv: 'Neuer Lebenslauf',
    addSample: 'Beispiel-Lebenslauf hinzufügen',
    importCv: 'Importieren …',
    exportJson: 'JSON exportieren …',
    exportPdf: 'Als PDF exportieren …',
    exportDocx: 'Als DOCX exportieren …',
    edit: 'Bearbeiten',
    undo: 'Widerrufen',
    redo: 'Wiederholen',
    cut: 'Ausschneiden',
    copy: 'Kopieren',
    paste: 'Einsetzen',
    selectAll: 'Alles auswählen',
    view: 'Darstellung',
    toggleFullScreen: 'Vollbildmodus ein/aus',
    previewMode: 'Vorschau',
    window: 'Fenster',
    minimize: 'Im Dock ablegen',
    zoom: 'Zoomen',
    closeWindow: 'Fenster schließen',
    bringAllToFront: 'Alle nach vorne bringen',
    language: 'Sprache / Language',
    systemLanguage: 'System',
    appearance: 'Erscheinungsbild',
    lightAppearance: 'Hell',
    darkAppearance: 'Dunkel',
    systemAppearance: 'System',
    help: 'Hilfe',
    helpPage: (appName) => `${appName}-Hilfe`,
    privacyPolicy: 'Datenschutzerklärung',
    reportIssue: 'Problem melden …',
    supportApp: (appName) => `${appName} unterstützen …`,
    checkForUpdates: 'Nach Updates suchen …'
  },
  dialogs: {
    exportPdf: 'Als PDF exportieren',
    exportDocx: 'Als DOCX exportieren',
    pdfFilter: 'PDF',
    docxFilter: 'Word-Dokument (DOCX)',
    choosePhoto: 'Foto auswählen',
    imagesFilter: 'Bilder',
    exportCv: 'Lebenslauf in Datei exportieren',
    importCv: 'Lebenslauf aus Datei importieren',
    cvFilter: 'CV (JSON)',
    unsavedChanges: {
      message: 'Deine Änderungen am Lebenslauf wurden nicht gesichert.',
      quitDetail: (appName) =>
        `Wenn du ${appName} jetzt beendest, gehen deine letzten Änderungen verloren.`,
      quitAnyway: 'Trotzdem beenden',
      backToEditor: 'Zurück zum Editor'
    }
  },
  common: {
    back: '← Lebensläufe',
    save: 'Sichern',
    cancel: 'Abbrechen',
    delete: 'Löschen',
    confirmDelete: 'Löschen bestätigen',
    done: 'Fertig'
  },
  library: {
    clauses: 'Einwilligungen',
    importFile: 'Importieren',
    newCv: 'Neuer Lebenslauf',
    moreCreateOptions: 'Weitere Optionen zum Erstellen',
    addSample: 'Beispiel-Lebenslauf hinzufügen',
    empty: 'Du hast noch keinen Lebenslauf. Klicke auf „Neuer Lebenslauf“.',
    list: 'Liste der Lebensläufe',
    modified: (date) => `Geändert ${date}`,
    open: 'Öffnen',
    duplicate: 'Duplizieren',
    exportFile: 'Exportieren',
    rename: 'Umbenennen',
    name: 'Name des Lebenslaufs',
    tags: 'Tags',
    tagsOf: (name) => `Tags von „${name}“`,
    noTags: 'Noch keine Tags.',
    newTag: 'Neuer Tag',
    addTag: 'Hinzufügen',
    removeTag: (tag) => `Tag „${tag}“ entfernen`,
    tagFilter: 'Nach Tags filtern',
    clearTagFilter: 'Zurücksetzen',
    noFilterMatches: 'Kein Lebenslauf hat alle diese Tags.',
    suggestedTags: 'Vorgeschlagene Tags',
    addSuggestedTag: (tag) => `Tag „${tag}“ hinzufügen`,
    tagErrors: {
      'too-long': (maxTagLength) => `Ein Tag darf höchstens ${maxTagLength} Zeichen lang sein.`
    },
    untitled: 'Unbenannter Lebenslauf',
    confirmDelete: (name) => `„${name}“ löschen? Das kann nicht rückgängig gemacht werden.`,
    confirmDeleteDamaged: (fileName) =>
      `Beschädigte Datei „${fileName}“ löschen? Das kann nicht rückgängig gemacht werden.`,
    damaged: 'Beschädigte Datei – kann nicht geöffnet werden',
    newerVersion: (appName) => `Erfordert eine neuere Version von ${appName}`,
    confirmDeleteNewer: (fileName, appName) =>
      `Datei „${fileName}“ löschen? Es ist ein Lebenslauf aus einer neueren Version von ${appName} und geht verloren. Das kann nicht rückgängig gemacht werden.`,
    loading: 'Wird geladen …',
    imported: (name) => `„${name}“ importiert.`,
    savedFile: (fileName) => `Datei gesichert: ${fileName}`,
    importErrors: {
      'too-large': 'Die Datei ist zu groß für eine Lebenslauf-Datei.',
      'not-json': 'Die Datei ist keine gültige Lebenslauf-Datei (ungültiges JSON-Format).',
      'not-a-cv': 'Die Datei enthält keinen gültigen Lebenslauf.',
      'newer-version': 'Die Datei stammt aus einer neueren App-Version. Aktualisiere die App, um sie zu importieren.',
      'tag-too-long': (maxTagLength) => `Der Lebenslauf in der Datei hat einen Tag mit mehr als ${maxTagLength} Zeichen.`
    },
    errors: {
      load: 'Die Liste der Lebensläufe konnte nicht geladen werden.',
      open: 'Der Lebenslauf konnte nicht geöffnet werden.',
      create: 'Der Lebenslauf konnte nicht erstellt werden.',
      duplicate: 'Der Lebenslauf konnte nicht dupliziert werden.',
      rename: 'Der Lebenslauf konnte nicht umbenannt werden.',
      tags: 'Die Tags konnten nicht geändert werden.',
      delete: 'Der Lebenslauf konnte nicht gelöscht werden.',
      export: 'Der Lebenslauf konnte nicht exportiert werden.',
      import: 'Der Lebenslauf konnte nicht importiert werden.'
    }
  },
  clauses: {
    title: 'Einwilligungserklärungen',
    add: 'Erklärung hinzufügen',
    hint: 'Die Standarderklärung wird jedem neuen Lebenslauf hinzugefügt. Änderungen in der Bibliothek ändern bestehende Lebensläufe nicht.',
    empty: 'Die Bibliothek ist leer. Klicke auf „Erklärung hinzufügen“.',
    list: 'Liste der Erklärungen',
    isDefault: '(Standard)',
    edit: 'Bearbeiten',
    setDefault: 'Als Standard festlegen',
    unsetDefault: 'Nicht mehr Standard',
    confirmDelete: (name) =>
      `Erklärung „${name}“ löschen? Lebensläufe, die sie verwenden, behalten ihre eigene Kopie des Textes.`,
    form: 'Erklärung',
    name: 'Name',
    namePlaceholder: 'z. B. Talent Partners',
    text: 'Text',
    untitled: 'Ohne Namen',
    errors: {
      load: 'Die Bibliothek der Erklärungen konnte nicht geladen werden.',
      add: 'Die Erklärung konnte nicht hinzugefügt werden.',
      save: 'Die Erklärung konnte nicht gesichert werden.',
      delete: 'Die Erklärung konnte nicht gelöscht werden.',
      setDefault: 'Die Standarderklärung konnte nicht geändert werden.'
    }
  },
  editor: {
    saveStatus: {
      idle: '',
      pending: 'Wird gesichert …',
      saved: 'Änderungen gesichert',
      failed: 'Änderungen konnten nicht gesichert werden'
    },
    exportPdf: 'PDF exportieren',
    exportDocx: 'DOCX exportieren',
    exporting: 'Exportieren …',
    savedPdf: (fileName) => `PDF gesichert: ${fileName}`,
    savedDocx: (fileName) => `DOCX gesichert: ${fileName}`,
    openFile: 'Öffnen',
    showInFolder: 'Im Finder zeigen',
    exportPdfFailed: 'Das PDF konnte nicht gesichert werden. Versuche es erneut.',
    exportDocxFailed: 'Das DOCX konnte nicht gesichert werden. Versuche es erneut.',
    docxNote: 'Vereinfachtes Layout zum Bearbeiten in Word, Pages, LibreOffice oder Google Docs. Das PDF entspricht der Vorschau.',
    exportCutOff: 'Ein Teil des Inhalts passt nicht auf eine Seite und wird abgeschnitten. Trotzdem exportieren?',
    exportCutOffHint: 'Die zu langen Abschnitte sind im Bearbeitungsmodus hervorgehoben.',
    mode: { label: 'Modus', edit: 'Bearbeiten', preview: 'Vorschau' },
    history: 'Änderungsverlauf',
    canvas: {
      addToCv: 'Zum Lebenslauf hinzufügen:',
      startHint: 'Beginne mit deinem vollständigen Namen',
      add: { position: 'Position', education: 'Ausbildung', item: 'Eintrag' },
      announce: {
        newBullet: (number) => `Neuer Punkt ${number}.`,
        newListItem: (number) => `Neuer Eintrag ${number}.`,
        newContact: (number) => `Neuer Kontakt ${number}.`,
        joinedBullet: (number) => `Mit Punkt ${number} verbunden.`,
        joinedListItem: (number) => `Mit Eintrag ${number} verbunden.`,
        removedBullet: (number) => `Punkt ${number} entfernt.`,
        removedListItem: (number) => `Eintrag ${number} entfernt.`,
        removedContact: (number) => `Kontakt ${number} entfernt.`
      }
    },
    part: {
      position: (name) => `Position „${name}“`,
      education: (name) => `Ausbildung „${name}“`,
      list: (name) => `Liste „${name}“`
    },
    exportAnyway: 'Trotzdem exportieren',
    preparingPdf: 'PDF wird vorbereitet…',
    exportTimedOut: 'Die Vorbereitung des PDFs hat zu lange gedauert und wurde abgebrochen. Versuche es erneut.',
    dismissNotice: 'Meldung schließen',
    saveFailed: 'Die Änderungen konnten nicht gesichert werden. Deine letzten Änderungen gibt es vorerst nur in diesem Fenster.',
    retrySave: 'Erneut versuchen',
    leaveUnsaved: 'Deine Änderungen wurden nicht gesichert. Trotzdem verlassen?',
    leaveAnyway: 'Trotzdem verlassen',
    stayInEditor: 'Im Editor bleiben',
    renameCv: (name) => `Lebenslauf umbenennen: ${name}`,
    removed: 'Entfernt.',
    undoRemoval: 'Widerrufen',
    accentColor: 'Akzentfarbe',
    font: 'Schrift',
    cvLanguage: 'Sprache des Lebenslaufs',
    template: 'Vorlage',
    templateNames: { classic: 'Klassisch', modern: 'Modern', bold: 'Markant' },
    inspector: {
      label: 'Inspektor',
      document: 'Dokument',
      groups: { template: 'Vorlage', style: 'Stil', elements: 'Lebenslauf-Elemente', language: 'Sprache' },
      colors: { teal: 'Petrol', blue: 'Blau', graphite: 'Graphit', violet: 'Violett', crimson: 'Karmesin', orange: 'Orange', green: 'Grün', black: 'Schwarz' },
      customColor: 'Eigene Farbe',
      languageNote: 'Ändert festen Text im Lebenslauf, etwa „heute“. Deine Inhalte werden nicht übersetzt.',
      elements: {
        hidden: 'ausgeblendet',
        empty: 'leer',
        showSection: (name) => `„${name}“ im Lebenslauf zeigen`,
        showPhoto: 'Foto im Lebenslauf zeigen',
        showConsent: 'Einwilligungserklärung im Lebenslauf zeigen',
        items: { one: (count) => `${count} Eintrag`, other: (count) => `${count} Einträge` }
      },
      section: {
        name: 'Name',
        newPage: 'Auf neuer Seite beginnen',
        order: 'Reihenfolge',
        position: (position, total) => `${position} von ${total}`,
        items: 'Einträge',
        empty: 'Dieser Abschnitt ist leer'
      },
      header: {
        goTo: 'Gehe zu',
        contacts: 'Kontakte',
        contactCount: {
          one: (count) => `${count} Kontakt`,
          other: (count) => `${count} Kontakte`
        },
        photoOptions: 'Foto ändern, zuschneiden oder entfernen'
      },
      photo: { add: 'Foto hinzufügen' },
      consent: { editOnPage: 'Auf der Seite bearbeiten' }
    },
    header: 'Kopfbereich',
    fullName: 'Vollständiger Name',
    contact: 'Kontakt',
    contactLabel: (number) => `Kontaktbezeichnung ${number}`,
    contactLabelPlaceholder: 'Bezeichnung',
    contactValue: (number) => `Kontaktangabe ${number}`,
    contactValuePlaceholder: 'Angabe',
    removeContact: (number) => `Kontakt ${number} entfernen`,
    removeContactNamed: (name) => `Kontakt entfernen: ${name}`,
    addContact: 'Kontakt hinzufügen',
    summary: 'Kurzprofil',
    sectionTypes: { experience: 'Berufserfahrung', education: 'Ausbildung', list: 'Liste' },
    sectionTitle: (name) => `Abschnittstitel „${name}“`,
    hideSection: 'Abschnitt ausblenden',
    pageBreakBeforeSection: 'Neue Seite vor diesem Abschnitt',
    pageBreakBeforeEntry: 'Neue Seite vor diesem Eintrag',
    newPosition: 'Neue Position',
    addPosition: 'Position hinzufügen',
    removePosition: 'Position entfernen',
    role: 'Position',
    company: 'Unternehmen',
    location: 'Ort',
    from: 'Von',
    to: 'Bis',
    currentlyWorkHere: 'Ich arbeite noch hier',
    bullet: (number) => `Punkt ${number}`,
    newEducation: 'Neue Ausbildung',
    addEducation: 'Ausbildung hinzufügen',
    removeEducation: 'Ausbildung entfernen',
    level: 'Abschluss',
    field: 'Fachrichtung',
    institution: 'Hochschule',
    startOptional: 'Von (optional)',
    graduation: 'Abschlussdatum',
    endBeforeStart: 'Das Enddatum liegt vor dem Startdatum.',
    clearDate: 'Löschen',
    listItem: (number) => `Eintrag ${number}`,
    addListItem: 'Eintrag hinzufügen',
    order: {
      handle: {
        section: (name) => `Aktionen für Abschnitt „${name}“`,
        position: (name) => `Aktionen für Position „${name}“`,
        education: (name) => `Aktionen für Eintrag „${name}“`,
        bullet: (number) => `Aktionen für Punkt ${number}`,
        listItem: (number) => `Aktionen für Eintrag ${number}`,
        contact: (number) => `Aktionen für Kontakt ${number}`,
        contacts: 'Aktionen für Kontakte'
      },
      moveUp: 'Nach oben verschieben',
      moveDown: 'Nach unten verschieben',
      moveItemUp: (item) => `${item} nach oben verschieben`,
      moveItemDown: (item) => `${item} nach unten verschieben`,
      removeItem: (item) => `${item} entfernen`,
      section: (name) => `Abschnitt „${name}“`,
      position: (name) => `Position „${name}“`,
      education: (name) => `Eintrag „${name}“`,
      bullet: (number) => `Punkt ${number}`,
      listItem: (number) => `Eintrag ${number}`,
      contact: (number) => `Kontakt ${number}`,
      pickedUp: (item) => `${item} aufgenommen.`,
      movedOver: (item, position, total) => `${item} wird verschoben: Position ${position} von ${total}.`,
      dropped: (item, position, total) => `${item} an Position ${position} von ${total} abgelegt.`,
      moved: (item, position, total) => `${item} an Position ${position} von ${total} verschoben.`,
      cancelled: (item) => `${item} an den ursprünglichen Platz zurückgelegt.`,
      instructions: 'Zum Ändern der Reihenfolge mit der Maus ziehen oder mit der Leertaste oder der Eingabetaste das Menü öffnen.'
    },
    consent: {
      title: 'Einwilligungserklärung',
      fromLibrary: 'Erklärung aus der Bibliothek',
      deleted: 'Erklärung aus der Bibliothek gelöscht',
      choose: 'Erklärung auswählen …',
      emptyLibrary: 'Die Bibliothek ist leer',
      modified: 'Der Text weicht von der Version in der Bibliothek ab.',
      restore: 'Aus Bibliothek wiederherstellen',
      saveAsNew: 'Als neue Erklärung sichern',
      newName: 'Name der neuen Erklärung',
      newNamePlaceholder: 'Name, z. B. Talent Partners',
      saveFailed: 'Die Erklärung konnte nicht gesichert werden.',
      hide: 'Erklärung ausblenden'
    },
    photo: {
      legend: 'Foto',
      thumbnail: 'Foto im Lebenslauf',
      change: 'Foto ändern',
      choose: 'Foto auswählen',
      remove: 'Foto entfernen',
      hide: 'Foto ausblenden',
      errors: {
        unsupported: 'Das Foto konnte nicht geladen werden – wähle eine JPEG-, PNG- oder WebP-Datei.',
        'too-large': 'Das Foto konnte nicht geladen werden – die Datei ist zu groß (max. 30 MB).',
        undecodable:
          'Das Foto konnte nicht geladen werden – die Datei ist beschädigt, nicht verfügbar oder hat ein nicht unterstütztes Format.'
      },
      crop: 'Foto zuschneiden',
      cropHint: 'Ziehe das Foto oder nutze die Pfeiltasten, um den Ausschnitt festzulegen.',
      cropPreview: 'Vorschau des Ausschnitts',
      zoom: 'Zoom',
      apply: 'Anwenden'
    }
  },
  preview: {
    pages: {
      one: (count) => `${count} Seite`,
      other: (count) => `${count} Seiten`
    },
    lengthNotice: (pages) => `Der Lebenslauf ist länger als ${pages} – kürze ihn am besten.`,
    oversized: 'Dieser Teil ist zu lang für eine Seite – kürze ihn',
    oversizedInPreview: 'Ein Teil des Inhalts passt nicht auf die Seite',
    showInEditMode: 'Anzeigen',
    zoomOut: 'Verkleinern',
    zoomIn: 'Vergrößern',
    fit: 'Einpassen',
    pagesPanel: 'Seiten des Lebenslaufs'
  },
  sponsor: {
    bar: (appName) => `${appName} unterstützen`,
    message: (appName) =>
      `${appName} ist kostenlos. Wenn dir die App geholfen hat, kannst du dem Autor mit einem Kaffee danken.`,
    link: 'Kaffee spendieren',
    more: 'Mehr',
    dialogTitle: (appName) => `Warum ${appName} kostenlos ist`,
    paragraphs: (appName) => [
      `${appName} ist kostenlos und bleibt es: keine Werbung, kein Konto, keine kostenpflichtigen Funktionen.`,
      'Die App wird von einer Person in ihrer Freizeit entwickelt.',
      'Wenn dir ein hier erstellter Lebenslauf zu einem Job verholfen hat oder du die App einfach nützlich findest, kannst du dich mit einem Kaffee über GitHub Sponsors bedanken.',
      'Das ist nur ein Dankeschön. Es schaltet nichts frei: Die App funktioniert so oder so genau gleich.'
    ],
    close: 'Schließen'
  },
  updates: {
    noticeLabel: 'Neue Version',
    available: (appName, version) => `Eine neue Version von ${appName} ist verfügbar: ${version}.`,
    availableDetail: (current) => `Du hast Version ${current}. Lade die neue Version herunter und ersetze damit die App im Ordner „Programme“.`,
    download: 'Laden',
    dismiss: 'Schließen',
    later: 'Später',
    upToDate: (appName, version) => `Du hast die neueste Version von ${appName} (${version}).`,
    failed: 'Die Suche nach Updates ist fehlgeschlagen.',
    failedDetail: 'Prüfe deine Internetverbindung oder sieh dir die neueste Version auf der Seite mit den Releases an.',
    openReleases: 'Release-Seite öffnen',
    ok: 'OK'
  },
  crash: {
    title: 'Etwas ist schiefgelaufen',
    message: 'Deine Lebensläufe sind sicher – Änderungen werden automatisch gespeichert. Lade die App neu, um fortzufahren.',
    reload: 'Neu laden',
    repeated: {
      message: (appName) => `Das Fenster von ${appName} hat mehrmals hintereinander nicht mehr funktioniert.`,
      detail: 'Deine gespeicherten Lebensläufe sind sicher. Du kannst das Fenster neu laden oder die App beenden.'
    },
    unexpected: {
      title: 'Ein unerwarteter Fehler ist aufgetreten',
      message: (appName) =>
        `${appName} ist auf ein Problem gestoßen. Deine gespeicherten Lebensläufe sind sicher. Wenn etwas nicht wie erwartet funktioniert, beende die App und öffne sie erneut.`
    }
  },
  defaultContent: {
    cvName: 'Neuer Lebenslauf',
    copyName: (name) => `${name} (Kopie)`,
    contactLabels: ['Telefon', 'E-Mail', 'LinkedIn', 'Wohnort'],
    sectionTitles: { experience: 'Berufserfahrung', education: 'Ausbildung', skills: 'Kenntnisse', languages: 'Sprachen' }
  },
  cvText: {
    present: 'heute'
  }
}

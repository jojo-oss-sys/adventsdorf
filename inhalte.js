/*
  ================================================================
  INHALTE DES ADVENTSKALENDERS
  ================================================================
  Hier trägst du ein, was hinter den Türchen steckt.
  Diese Datei kannst du mit jedem Texteditor bearbeiten (z. B. Notepad).

  Pro Türchen gibt es diese Felder (alle optional):
    titel: "Überschrift"
    text:  "Dein Text. Zeilenumbrüche mit \n"
    bild:  "fotos/tag01.jpg"      (Bild in den Ordner "fotos" legen)
    link:  "https://…"            (z. B. ein Lied oder Video)
    linkText: "Anhören"           (Beschriftung für den Link)
    zitat: "…"                    (steht kursiv über dem Text, z. B. ein Bibelvers)
    bild2: "fotos/…", bild2Knopf: "Vorspulen"   (Knopf unter dem Bild wechselt zu einem zweiten Foto)

  Wichtig: Texte stehen in "Anführungszeichen", nach jedem Feld
  kommt ein Komma. Ein Anführungszeichen im Text schreibst du als \"
  ================================================================
*/

window.ADVENT = {
  jahr: 2026,

  // Steht oben über dem Dorf
  widmung: "Für dich",

  tueren: {
    1:  { titel: "Schokolade", text: "Du hast jetzt über einen Monat auf Schokolade verzichtet und dich damit deiner Versuchung gestellt. Den nächsten Monat darfst du dich jeden Tag über eine kleine Schokolade freuen." },
    // Tag 2 erscheint als Zettel aus dem Brief (ohne Überschrift); optional: quelle: "…" als kleine Zeile darunter
    2:  { titel: "Türchen 2",  text: "Denn ich weiß, was für Gedanken ich über euch habe, spricht der HERR, Gedanken des Friedens und nicht des Unheils, um euch eine Zukunft und eine Hoffnung zu geben." },
    // bildKnopf: das Bild erscheint erst, wenn der Knopf angetippt wird
    3:  { titel: "Sommer", text: "Natürlich ist es Anfang Dezember nicht so warm, aber vielleicht wird dir wärmer, wenn du dir das Bild anschaust. Wo war das?", bild: "fotos/tag03.webp", bildKnopf: "Zeig mir den Sommer" },
    4:  { titel: "Ich liebe Dich!", text: "Du bist ein kostbarer Edelstein für mich!", link: "https://music.youtube.com/watch?v=8tdZUWY7Jhc", linkText: "Edelstein" },
    5:  { titel: "Wandertag",  text: "Ich freu mich heute auf einen schönen Spaziergang mit dir." },
    6:  { titel: "Alles Gute zum Nikolaus!", text: "" },
    7:  { titel: "Alles Neu",
          zitat: "Darum werden wir nicht müde; sondern wenn auch unser äußerer Mensch verfällt, so wird doch der innere von Tag zu Tag erneuert.",
          text: "Jetzt erlebst du hautnah, wie die Frau Knüppel äußerlich verfällt, aber innerlich noch ziemlich fit ist. Wir Gläubige werden sogar jeden Tag erneuert und ich freue mich zu sehen, wie Gott deinen inneren Menschen erneuert und du mit jugendlicher Frische diese alte Frau umsorgst.\nIch wünsche dir einen schönen Tag." },
    8:  { titel: "Bäckerei", text: "Heute gibt es ein bekanntes Lied", link: "https://www.youtube.com/watch?v=IFZqDcFU4Ow", linkText: "Lied" },
    // Tag 9: Der Pinguin fragt in einer Sprechblase (sprechblase, Knopf: sprechKnopf) und zeigt dann im Haus
    // seinen Miniatur-Bauernhof. Steht hier zusätzlich text, bild oder link, kommt danach noch eine Karte.
    9:  { titel: "Bauernhof",
          sprechblase: "Ich weiß ja, dass du Bauernhöfe magst. Ich auch! Komm, ich zeig dir, was ich noch mit meinem Hof alles vorhabe.",
          sprechKnopf: "Ja, zeig mal!" },
    // bild2 + bild2Knopf: ein Knopf unter dem Bild wechselt zum zweiten Foto (bild2Zurueck: Knopf für den Rückweg)
    10: { titel: "Vorgespult",
          text: "Es ist immer wieder schön, ZEIT mit dir zu verbringen. Würdest du die Zeit gerne vorspulen können, auf eine ZEIT, wo wir mehr ZEIT hätten?",
          bild: "fotos/tag10.webp", bild2: "fotos/tag10-spaeter.webp", bild2Knopf: "⏩ Vorspulen", bild2Zurueck: "⏪ Zurückspulen" },
    11: { titel: "Türchen 11", text: "Platzhalter für den 11. Dezember." },
    12: { titel: "Türchen 12", text: "Platzhalter für den 12. Dezember." },
    13: { titel: "Türchen 13", text: "Platzhalter für den 13. Dezember." },
    14: { titel: "Türchen 14", text: "Platzhalter für den 14. Dezember." },
    15: { titel: "Türchen 15", text: "Platzhalter für den 15. Dezember." },
    16: { titel: "Türchen 16", text: "Platzhalter für den 16. Dezember." },
    17: { titel: "Türchen 17", text: "Platzhalter für den 17. Dezember." },
    18: { titel: "Türchen 18", text: "Platzhalter für den 18. Dezember." },
    19: { titel: "Türchen 19", text: "Platzhalter für den 19. Dezember." },
    20: { titel: "Türchen 20", text: "Platzhalter für den 20. Dezember." },
    21: { titel: "Türchen 21", text: "Platzhalter für den 21. Dezember." },
    22: { titel: "Türchen 22", text: "Platzhalter für den 22. Dezember." },
    23: { titel: "Türchen 23", text: "Platzhalter für den 23. Dezember." },
    // Tag 24: Der Pinguin liegt in der Hängematte. zauberKnopf verwandelt die Insel – aber erst ab zauberAb.
    // Danach fragt der Pinguin beim Antippen "frage" (mit Knopf "Tipp anzeigen" für "tipp"); bei richtiger Antwort erscheint der Text aus richtigGeheim.
    // richtigGeheim ist verschlüsselt, damit niemand den Satz vorher im Quelltext liest.
    //   Nachsehen:  node geheim.mjs --lesen "…"      Neu erzeugen:  node geheim.mjs "Neuer Text"      (im Ordner quellcode)
    24: {
      titel: "Heiligabend", text: "Freu dich auf heute Abend.",
      zauberKnopf: "Mach mal den ganzen Schnee weg", zauberAb: "16:00",
      frage: "Welche Insel ist das?",
      tipp: "Du warst schon mal da.",
      falsch: "Hmm, das ist es nicht. Rate nochmal!",
      richtigGeheim: "LnNvaWRBLi4ucmVnZWlsRiByZWQgdGhlZyByaFUgMTIgZ2F0bm5vUyAuZ2l0aGNpUg=="
    }
  }
};

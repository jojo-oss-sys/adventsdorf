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
    11: { titel: "Pilze",
          text: "Es wäre mal wieder Zeit für unser gemeinsames kleines Hobby. Ich war immer ein bisschen neidisch, wenn du die Pilze schneller als ich gefunden hast. 🙂 (kleiner Spaß)\nHoffentlich haben wir im nächsten Jahr wieder mehr Zeit dafür." },
    12: { titel: "Pause",
          text: "Schön, wenn man nach einer anstrengenden Wanderung eine \"Pause\" machen kann. In dieser Woche war wieder viel los. Gönn dir heute eine Pause. Es ist jetzt die Hälfte vorbei und eine gute Gelegenheit zurückzuschauen, was du in den letzten 11 Tagen für schöne Erlebnisse hattest, wofür du dankbar sein willst.",
          bild: "fotos/tag12.webp" },
    13: { titel: "Wow",
          zitat: "Wenn ich deinen Himmel betrachte, das Werk deiner Finger, den Mond und die Sterne, die du bereitet hast: Was ist der Mensch, dass du an ihn gedenkst, und der Sohn des Menschen, dass du auf ihn achtest?",
          text: "Es ist ein Wunder, dass der Gott, der die ganze Welt gemacht hat, dich und mich sieht!" },
    // Tag 14: Der Pinguin fragt (frage) mit einem Textfeld. Bei der antwort zeigt er die Inselkarte, danach kommt die Karte
    // mit dem Text. Bei anderen Antworten sagt er "falsch". tipp: optionaler Knopf "Tipp anzeigen" (löschen, wenn nicht gewünscht).
    14: { titel: "Bora Bora",
          frage: "Wenn du dir eine Insel aussuchen könntest, auf die wir verreisen sollten, welche sollte es sein?",
          antwort: "Bora Bora",
          falsch: "Ich denke an noch eine andere Insel.",
          tipp: "Sie liegt in der Südsee, und ihr Name klingt doppelt so schön.",
          text: "Vielleicht können wir uns eines Tages leisten, dort unsere Luftmatratze aufzublasen." },
    15: { titel: "Liebe", zitat: "Gleichwie mich der Vater liebt, so liebe ich euch; bleibt in meiner Liebe!", text: "Ich wünsche dir heute einen schönen Tag!" },
    16: { titel: "Licht",
          zitat: "Ihr seid das Licht der Welt.",
          text: "Das Licht Christi scheint durch dich in diese Welt. Die Welt kann es sehen und sie wird deinetwegen den Vater im Himmel preisen." },
    17: { titel: "Gottes Geschenk", text: "Du bist Gottes Geschenk für mich", link: "https://www.youtube.com/watch?v=Snqei9_jZVU", linkText: "Lied für dich" },
    18: { titel: "Zeitreise", text: "Heute ist mal wieder eine kleine Zeitreise. Wo ist dieses Foto entstanden?", bild: "fotos/tag18.webp" },
    19: { titel: "Tee", text: "Heute freue ich mich schon auf eine Tasse Tee (oder Kakao) und ein gutes Gespräch mit dir." },
    20: { titel: "Zirkus",
          text: "Das Leben mit dir ist oft wie ein guter Zirkus. Sehr abwechslungsreich. Wie oft freue ich mich, dass Gott mein Leben durch dich so reich gemacht hat. Ich bin Gott so dankbar für dich.\nIch wünsche mir, noch viele weitere Jahre mit dir." },
    21: { titel: "Im Bienenstock", sprechblase: "Weißt du eigentlich, wie es in einem Bienenstock aussieht? Komm mit, ich zeig es dir!", sprechKnopf: "Ja, gern!" },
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

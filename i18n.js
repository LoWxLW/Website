// LoWx site languages: English (default), Turkish, Swedish, French, Finnish.
// Adds a language dropdown to the navigation bar and translates the site's own wording.
// Posts, announcements and names written by members are never changed.
(function () {
  const LANGS = { en: 'English', tr: 'Türkçe', sv: 'Svenska', fr: 'Français', fi: 'Suomi' };
  const ORDER = ['tr', 'sv', 'fr', 'fi'];

  // [English, Turkish, Swedish, French, Finnish]
  const WORDS = [
    // Navigation
    ["Home", "Ana Sayfa", "Hem", "Accueil", "Etusivu"],
    ["Train", "Tren", "Tåg", "Train", "Juna"],
    ["Message Board", "Mesaj Panosu", "Meddelandetavla", "Panneau de messages", "Viestitaulu"],
    ["Power", "Güç", "Kraft", "Puissance", "Voima"],
    ["Manage", "Yönet", "Hantera", "Gérer", "Hallinta"],
    ["Storm Attendance", "Fırtına Katılımı", "Stormnärvaro", "Présence aux tempêtes", "Myrskyosallistuminen"],
    ["SVS Scores", "SVS Puanları", "SVS-poäng", "Scores SVS", "SVS-pisteet"],
    ["Action Log", "İşlem Günlüğü", "Åtgärdslogg", "Journal des actions", "Toimintaloki"],
    ["Admin Login", "Yönetici Girişi", "Admininloggning", "Connexion admin", "Ylläpitäjän kirjautuminen"],

    // Login and access messages
    ["Enter the alliance password to continue.", "Devam etmek için ittifak şifresini girin.", "Ange alliansens lösenord för att fortsätta.", "Saisissez le mot de passe de l'alliance pour continuer.", "Anna allianssin salasana jatkaaksesi."],
    ["Password", "Şifre", "Lösenord", "Mot de passe", "Salasana"],
    ["Enter", "Giriş", "Gå in", "Entrer", "Sisään"],
    ["Wrong password.", "Yanlış şifre.", "Fel lösenord.", "Mot de passe incorrect.", "Väärä salasana."],
    ["Please log in", "Lütfen giriş yapın", "Vänligen logga in", "Veuillez vous connecter", "Kirjaudu sisään"],
    ["You must log in to view this page.", "Bu sayfayı görüntülemek için giriş yapmalısınız.", "Du måste logga in för att se den här sidan.", "Vous devez vous connecter pour voir cette page.", "Sinun on kirjauduttava sisään nähdäksesi tämän sivun."],
    ["Leaders only", "Yalnızca liderler", "Endast ledare", "Réservé aux dirigeants", "Vain johtajille"],
    ["This page is for R4 and R5 leaders. Sign in through Admin Login with your in-game name.", "Bu sayfa R4 ve R5 liderleri içindir. Oyun içi adınızla Yönetici Girişi üzerinden giriş yapın.", "Den här sidan är för R4- och R5-ledare. Logga in via Admininloggning med ditt spelnamn.", "Cette page est réservée aux dirigeants R4 et R5. Connectez-vous via Connexion admin avec votre pseudo en jeu.", "Tämä sivu on R4- ja R5-johtajille. Kirjaudu ylläpitäjän kirjautumisen kautta pelinimelläsi."],
    ["Go to login", "Girişe git", "Gå till inloggning", "Aller à la connexion", "Siirry kirjautumiseen"],
    ["R4 or R5 leader?", "R4 veya R5 lideri misiniz?", "R4- eller R5-ledare?", "Dirigeant R4 ou R5 ?", "R4- tai R5-johtaja?"],
    ["Use Admin Login", "Yönetici Girişi'ni kullanın", "Använd Admininloggning", "Utilisez Connexion admin", "Käytä ylläpitäjän kirjautumista"],
    ["For R4 and R5 leaders. Sign in with your in-game name and your own password.", "R4 ve R5 liderleri içindir. Oyun içi adınız ve kendi şifrenizle giriş yapın.", "För R4- och R5-ledare. Logga in med ditt spelnamn och ditt eget lösenord.", "Pour les dirigeants R4 et R5. Connectez-vous avec votre pseudo en jeu et votre propre mot de passe.", "R4- ja R5-johtajille. Kirjaudu pelinimelläsi ja omalla salasanallasi."],
    ["In-game name", "Oyun içi ad", "Spelnamn", "Pseudo en jeu", "Pelinimi"],
    ["Sign in", "Giriş yap", "Logga in", "Se connecter", "Kirjaudu"],
    ["Sign out", "Çıkış yap", "Logga ut", "Se déconnecter", "Kirjaudu ulos"],
    ["Wrong username or password.", "Yanlış kullanıcı adı veya şifre.", "Fel användarnamn eller lösenord.", "Nom d'utilisateur ou mot de passe incorrect.", "Väärä käyttäjänimi tai salasana."],
    ["Not allowed, or something went wrong.", "İzin verilmedi veya bir şeyler ters gitti.", "Inte tillåtet, eller så gick något fel.", "Non autorisé, ou une erreur s'est produite.", "Ei sallittu tai jokin meni pieleen."],

    // Home
    ["Announcements", "Duyurular", "Meddelanden", "Annonces", "Tiedotteet"],
    ["Show older announcements", "Eski duyuruları göster", "Visa äldre meddelanden", "Afficher les anciennes annonces", "Näytä vanhemmat tiedotteet"],
    ["Today's Train", "Bugünün Treni", "Dagens tåg", "Train du jour", "Päivän juna"],
    ["Frozen out next week (R4 and R5 only)", "Gelecek hafta dışlananlar (yalnızca R4 ve R5)", "Utfrysta nästa vecka (endast R4 och R5)", "Exclus la semaine prochaine (R4 et R5 uniquement)", "Ensi viikolla ulkona (vain R4 ja R5)"],
    ["Upcoming Events", "Yaklaşan Etkinlikler", "Kommande evenemang", "Événements à venir", "Tulevat tapahtumat"],
    ["No announcements.", "Duyuru yok.", "Inga meddelanden.", "Aucune annonce.", "Ei tiedotteita."],
    ["No events.", "Etkinlik yok.", "Inga evenemang.", "Aucun événement.", "Ei tapahtumia."],
    ["Train 1 conductor:", "Tren 1 kondüktörü:", "Tåg 1 konduktör:", "Chef du train 1 :", "Junan 1 konduktööri:"],
    ["Train 2 conductor:", "Tren 2 kondüktörü:", "Tåg 2 konduktör:", "Chef du train 2 :", "Junan 2 konduktööri:"],
    ["No train lineup set for today yet.", "Bugün için tren kadrosu henüz belirlenmedi.", "Ingen tåguppställning är satt för idag än.", "Aucune composition de train n'est définie pour aujourd'hui.", "Tämän päivän junalle ei ole vielä asetettu kokoonpanoa."],
    ["Nobody is frozen out.", "Kimse dışlanmadı.", "Ingen är utfryst.", "Personne n'est exclu.", "Kukaan ei ole ulkona."],

    // Train page
    ["Train lineup", "Tren kadrosu", "Tåguppställning", "Composition du train", "Junan kokoonpano"],
    ["Set the lineup for this date", "Bu tarih için kadroyu belirle", "Ställ in uppställningen för det här datumet", "Définir la composition pour cette date", "Aseta kokoonpano tälle päivälle"],
    ["Train 1 conductor", "Tren 1 kondüktörü", "Tåg 1 konduktör", "Chef du train 1", "Junan 1 konduktööri"],
    ["Train 2 conductor", "Tren 2 kondüktörü", "Tåg 2 konduktör", "Chef du train 2", "Junan 2 konduktööri"],
    ["Save lineup", "Kadroyu kaydet", "Spara uppställning", "Enregistrer la composition", "Tallenna kokoonpano"],
    ["Member list", "Üye listesi", "Medlemslista", "Liste des membres", "Jäsenluettelo"],
    ["New member name", "Yeni üye adı", "Nytt medlemsnamn", "Nom du nouveau membre", "Uuden jäsenen nimi"],
    ["Add", "Ekle", "Lägg till", "Ajouter", "Lisää"],
    ["Remove selected", "Seçileni kaldır", "Ta bort vald", "Supprimer la sélection", "Poista valittu"],
    ["No lineup set for this date.", "Bu tarih için kadro belirlenmedi.", "Ingen uppställning är satt för det här datumet.", "Aucune composition définie pour cette date.", "Tälle päivälle ei ole asetettu kokoonpanoa."],
    ["Choose a date and all four names.", "Bir tarih ve dört ismi de seçin.", "Välj ett datum och alla fyra namn.", "Choisissez une date et les quatre noms.", "Valitse päivämäärä ja kaikki neljä nimeä."],
    ["Lineup saved.", "Kadro kaydedildi.", "Uppställningen sparad.", "Composition enregistrée.", "Kokoonpano tallennettu."],
    ["Choose a name", "Bir isim seçin", "Välj ett namn", "Choisissez un nom", "Valitse nimi"],

    // Power page
    ["Submit your power", "Gücünüzü gönderin", "Skicka in din kraft", "Envoyez votre puissance", "Lähetä voimasi"],
    ["Alliance power", "İttifak gücü", "Alliansens kraft", "Puissance de l'alliance", "Allianssin voima"],
    ["T1 power, e.g. 65.65", "T1 gücü, örn. 65.65", "T1-kraft, t.ex. 65.65", "Puissance T1, ex. 65.65", "T1-voima, esim. 65.65"],
    ["T2 power", "T2 gücü", "T2-kraft", "Puissance T2", "T2-voima"],
    ["T3 power", "T3 gücü", "T3-kraft", "Puissance T3", "T3-voima"],
    ["T4 power (optional)", "T4 gücü (isteğe bağlı)", "T4-kraft (valfritt)", "Puissance T4 (facultatif)", "T4-voima (valinnainen)"],
    ["T4 (optional)", "T4 (isteğe bağlı)", "T4 (valfritt)", "T4 (facultatif)", "T4 (valinnainen)"],
    ["Total Hero Power, e.g. 203.2", "Toplam Kahraman Gücü, örn. 203.2", "Total hjältekraft, t.ex. 203.2", "Puissance totale des héros, ex. 203.2", "Sankarien kokonaisvoima, esim. 203.2"],
    ["Submit", "Gönder", "Skicka in", "Envoyer", "Lähetä"],
    ["Member", "Üye", "Medlem", "Membre", "Jäsen"],
    ["Please fill in the name, T1 to T3 and Total Hero Power.", "Lütfen adı, T1–T3'ü ve Toplam Kahraman Gücünü doldurun.", "Fyll i namn, T1 till T3 och total hjältekraft.", "Veuillez renseigner le nom, T1 à T3 et la puissance totale des héros.", "Täytä nimi, T1–T3 ja sankarien kokonaisvoima."],
    ["Power must be a number, like 65.65.", "Güç bir sayı olmalıdır, örn. 65.65.", "Kraften måste vara ett tal, till exempel 65.65.", "La puissance doit être un nombre, comme 65.65.", "Voiman on oltava numero, esimerkiksi 65.65."],
    ["Power submitted.", "Güç gönderildi.", "Kraften inskickad.", "Puissance envoyée.", "Voima lähetetty."],

    // Message board
    ["Write a message", "Bir mesaj yazın", "Skriv ett meddelande", "Écrivez un message", "Kirjoita viesti"],
    ["Post", "Paylaş", "Publicera", "Publier", "Julkaise"],
    ["No messages yet.", "Henüz mesaj yok.", "Inga meddelanden än.", "Aucun message pour le moment.", "Ei vielä viestejä."],
    ["Choose your name and write a message.", "İsminizi seçin ve bir mesaj yazın.", "Välj ditt namn och skriv ett meddelande.", "Choisissez votre nom et écrivez un message.", "Valitse nimesi ja kirjoita viesti."],

    // Manage page
    ["Post an announcement", "Duyuru yayınla", "Publicera ett meddelande", "Publier une annonce", "Julkaise tiedote"],
    ["Title", "Başlık", "Rubrik", "Titre", "Otsikko"],
    ["Announcement text", "Duyuru metni", "Meddelandetext", "Texte de l'annonce", "Tiedotteen teksti"],
    ["End date (optional)", "Bitiş tarihi (isteğe bağlı)", "Slutdatum (valfritt)", "Date de fin (facultatif)", "Päättymispäivä (valinnainen)"],
    ["Post announcement", "Duyuruyu yayınla", "Publicera meddelande", "Publier l'annonce", "Julkaise tiedote"],
    ["Add an event", "Etkinlik ekle", "Lägg till ett evenemang", "Ajouter un événement", "Lisää tapahtuma"],
    ["Event title", "Etkinlik başlığı", "Evenemangets rubrik", "Titre de l'événement", "Tapahtuman otsikko"],
    ["Details", "Ayrıntılar", "Detaljer", "Détails", "Tiedot"],
    ["Add event", "Etkinliği ekle", "Lägg till evenemang", "Ajouter l'événement", "Lisää tapahtuma"],
    ["Change my password", "Şifremi değiştir", "Ändra mitt lösenord", "Changer mon mot de passe", "Vaihda salasanani"],
    ["New password", "Yeni şifre", "Nytt lösenord", "Nouveau mot de passe", "Uusi salasana"],
    ["Owner tools (R5 only)", "Sahip araçları (yalnızca R5)", "Ägarverktyg (endast R5)", "Outils du propriétaire (R5 uniquement)", "Omistajan työkalut (vain R5)"],
    ["Change the member password", "Üye şifresini değiştir", "Ändra medlemslösenordet", "Changer le mot de passe des membres", "Vaihda jäsenten salasana"],
    ["New member password", "Yeni üye şifresi", "Nytt medlemslösenord", "Nouveau mot de passe des membres", "Uusi jäsensalasana"],
    ["Change member password", "Üye şifresini değiştir", "Ändra medlemslösenord", "Changer le mot de passe des membres", "Vaihda jäsensalasana"],
    ["Delete an entry", "Bir kaydı sil", "Ta bort en post", "Supprimer une entrée", "Poista merkintä"],
    ["Announcement", "Duyuru", "Meddelande", "Annonce", "Tiedote"],
    ["Event", "Etkinlik", "Evenemang", "Événement", "Tapahtuma"],
    ["Message", "Mesaj", "Meddelande", "Message", "Viesti"],
    ["Power entry", "Güç kaydı", "Kraftpost", "Entrée de puissance", "Voimamerkintä"],
    ["Entry number", "Kayıt numarası", "Postnummer", "Numéro d'entrée", "Merkinnän numero"],
    ["Delete", "Sil", "Ta bort", "Supprimer", "Poista"],
    ["Entry numbers can be seen in the Supabase table editor.", "Kayıt numaraları Supabase tablo düzenleyicisinde görülebilir.", "Postnummer syns i Supabases tabellredigerare.", "Les numéros d'entrée sont visibles dans l'éditeur de tables Supabase.", "Merkintänumerot näkyvät Supabasen taulueditorissa."],
    ["Add a title and some text.", "Bir başlık ve metin ekleyin.", "Lägg till en rubrik och lite text.", "Ajoutez un titre et du texte.", "Lisää otsikko ja tekstiä."],
    ["Announcement posted.", "Duyuru yayınlandı.", "Meddelandet publicerat.", "Annonce publiée.", "Tiedote julkaistu."],
    ["Add a title and a start time.", "Bir başlık ve başlangıç zamanı ekleyin.", "Lägg till en rubrik och en starttid.", "Ajoutez un titre et une heure de début.", "Lisää otsikko ja alkamisaika."],
    ["Event added.", "Etkinlik eklendi.", "Evenemanget tillagt.", "Événement ajouté.", "Tapahtuma lisätty."],
    ["Use at least 6 characters.", "En az 6 karakter kullanın.", "Använd minst 6 tecken.", "Utilisez au moins 6 caractères.", "Käytä vähintään 6 merkkiä."],
    ["Password changed.", "Şifre değiştirildi.", "Lösenordet ändrat.", "Mot de passe modifié.", "Salasana vaihdettu."],
    ["Use at least 8 characters.", "En az 8 karakter kullanın.", "Använd minst 8 tecken.", "Utilisez au moins 8 caractères.", "Käytä vähintään 8 merkkiä."],
    ["Could not change the password. Try signing in again first.", "Şifre değiştirilemedi. Önce tekrar giriş yapmayı deneyin.", "Kunde inte ändra lösenordet. Försök logga in igen först.", "Impossible de changer le mot de passe. Essayez d'abord de vous reconnecter.", "Salasanaa ei voitu vaihtaa. Yritä ensin kirjautua uudelleen."],
    ["Your password has been changed.", "Şifreniz değiştirildi.", "Ditt lösenord har ändrats.", "Votre mot de passe a été modifié.", "Salasanasi on vaihdettu."],
    ["Delete this entry for good?", "Bu kayıt kalıcı olarak silinsin mi?", "Ta bort den här posten permanent?", "Supprimer définitivement cette entrée ?", "Poistetaanko tämä merkintä pysyvästi?"],
    ["Deleted.", "Silindi.", "Borttagen.", "Supprimé.", "Poistettu."],

    // Storm attendance
    ["Storm attendance", "Fırtına katılımı", "Stormnärvaro", "Présence aux tempêtes", "Myrskyosallistuminen"],
    ["Reason (optional)", "Neden (isteğe bağlı)", "Orsak (valfritt)", "Raison (facultatif)", "Syy (valinnainen)"],
    ["Log absence", "Yokluğu kaydet", "Logga frånvaro", "Enregistrer l'absence", "Kirjaa poissaolo"],
    ["Current streaks of consecutive missed weeks", "Ardışık kaçırılan haftaların güncel serileri", "Aktuella serier av missade veckor i rad", "Séries actuelles de semaines manquées consécutives", "Peräkkäisten väliin jääneiden viikkojen nykyiset putket"],
    ["Storm", "Fırtına", "Storm", "Tempête", "Myrsky"],
    ["Weeks missed in a row", "Üst üste kaçırılan hafta", "Missade veckor i rad", "Semaines manquées d'affilée", "Peräkkäiset väliin jääneet viikot"],
    ["Last missed", "Son kaçırılan", "Senast missad", "Dernière absence", "Viimeksi poissa"],
    ["All logged absences", "Tüm kayıtlı devamsızlıklar", "Alla loggade frånvaron", "Toutes les absences enregistrées", "Kaikki kirjatut poissaolot"],
    ["Date", "Tarih", "Datum", "Date", "Päivämäärä"],
    ["Reason", "Neden", "Orsak", "Raison", "Syy"],
    ["Remove", "Kaldır", "Ta bort", "Supprimer", "Poista"],
    ["No current streaks.", "Güncel seri yok.", "Inga aktuella serier.", "Aucune série en cours.", "Ei nykyisiä putkia."],
    ["Nothing logged yet.", "Henüz kayıt yok.", "Inget loggat än.", "Rien d'enregistré pour le moment.", "Ei vielä kirjauksia."],
    ["Choose a date and a member.", "Bir tarih ve üye seçin.", "Välj ett datum och en medlem.", "Choisissez une date et un membre.", "Valitse päivämäärä ja jäsen."],
    ["Remove this entry?", "Bu kayıt kaldırılsın mı?", "Ta bort den här posten?", "Supprimer cette entrée ?", "Poistetaanko tämä merkintä?"],

    // SVS scores
    ["SVS daily scores", "SVS günlük puanları", "SVS dagliga poäng", "Scores quotidiens SVS", "SVS:n päivittäiset pisteet"],
    ["« Previous week", "« Önceki hafta", "« Föregående vecka", "« Semaine précédente", "« Edellinen viikko"],
    ["Next week »", "Sonraki hafta »", "Nästa vecka »", "Semaine suivante »", "Seuraava viikko »"],
    ["Enter scores", "Puan girin", "Ange poäng", "Saisir les scores", "Syötä pisteet"],
    ["Fill in any days you have. Blank days are left as they are, and saving a day again replaces its score.", "Elinizdeki günleri doldurun. Boş günler olduğu gibi kalır ve bir günü tekrar kaydetmek puanını değiştirir.", "Fyll i de dagar du har. Tomma dagar lämnas som de är, och om du sparar en dag igen ersätts dess poäng.", "Renseignez les jours dont vous disposez. Les jours vides restent inchangés, et enregistrer à nouveau un jour remplace son score.", "Täytä ne päivät, jotka sinulla on. Tyhjät päivät jätetään ennalleen, ja päivän tallentaminen uudelleen korvaa sen pisteet."],
    ["Save scores", "Puanları kaydet", "Spara poäng", "Enregistrer les scores", "Tallenna pisteet"],
    ["This week", "Bu hafta", "Den här veckan", "Cette semaine", "Tämä viikko"],
    ["Name", "Ad", "Namn", "Nom", "Nimi"],
    ["Mon", "Pzt", "Mån", "Lun", "Ma"],
    ["Tue", "Sal", "Tis", "Mar", "Ti"],
    ["Wed", "Çar", "Ons", "Mer", "Ke"],
    ["Thu", "Per", "Tors", "Jeu", "To"],
    ["Fri", "Cum", "Fre", "Ven", "Pe"],
    ["Sat", "Cmt", "Lör", "Sam", "La"],
    ["Sun", "Paz", "Sön", "Dim", "Su"],
    ["N/A", "Yok", "Saknas", "N/D", "Ei tietoa"],
    ["No scores entered for this week yet.", "Bu hafta için henüz puan girilmedi.", "Inga poäng har angetts för den här veckan än.", "Aucun score saisi pour cette semaine.", "Tälle viikolle ei ole vielä syötetty pisteitä."],
    ["Choose a name.", "Bir isim seçin.", "Välj ett namn.", "Choisissez un nom.", "Valitse nimi."],
    ["Scores must be numbers, like 1250000.", "Puanlar sayı olmalıdır, örn. 1250000.", "Poängen måste vara siffror, till exempel 1250000.", "Les scores doivent être des nombres, comme 1250000.", "Pisteiden on oltava numeroita, esimerkiksi 1250000."],
    ["Enter at least one score.", "En az bir puan girin.", "Ange minst en poäng.", "Saisissez au moins un score.", "Syötä vähintään yksi piste."],

    // Action log
    ["Action log", "İşlem günlüğü", "Åtgärdslogg", "Journal des actions", "Toimintaloki"],
    ["The latest 300 updates made by R4 and R5 leaders, newest first.", "R4 ve R5 liderlerinin yaptığı son 300 güncelleme, en yeniler önce.", "De senaste 300 uppdateringarna av R4- och R5-ledare, nyaste först.", "Les 300 dernières mises à jour des dirigeants R4 et R5, les plus récentes en premier.", "R4- ja R5-johtajien 300 viimeisintä päivitystä, uusimmat ensin."],
    ["When", "Zaman", "När", "Quand", "Milloin"],
    ["Who", "Kim", "Vem", "Qui", "Kuka"],
    ["Rank", "Rütbe", "Rang", "Rang", "Arvo"],
    ["Action", "İşlem", "Åtgärd", "Action", "Toiminto"],
    ["Posted announcement", "Duyuru yayınladı", "Publicerade meddelande", "A publié une annonce", "Julkaisi tiedotteen"],
    ["Added event", "Etkinlik ekledi", "Lade till evenemang", "A ajouté un événement", "Lisäsi tapahtuman"],
    ["Added member to list", "Listeye üye ekledi", "Lade till medlem i listan", "A ajouté un membre à la liste", "Lisäsi jäsenen luetteloon"],
    ["Removed member from list", "Listeden üye kaldırdı", "Tog bort medlem från listan", "A retiré un membre de la liste", "Poisti jäsenen luettelosta"],
    ["Logged storm absence", "Fırtına devamsızlığı kaydetti", "Loggade stormfrånvaro", "A enregistré une absence de tempête", "Kirjasi myrskypoissaolon"],
    ["Removed storm absence", "Fırtına devamsızlığını kaldırdı", "Tog bort stormfrånvaro", "A supprimé une absence de tempête", "Poisti myrskypoissaolon"],
    ["Entered SVS scores", "SVS puanları girdi", "Angav SVS-poäng", "A saisi des scores SVS", "Syötti SVS-pisteet"],
    ["Removed SVS scores", "SVS puanlarını kaldırdı", "Tog bort SVS-poäng", "A supprimé des scores SVS", "Poisti SVS-pisteet"],
    ["Changed the member password", "Üye şifresini değiştirdi", "Ändrade medlemslösenordet", "A changé le mot de passe des membres", "Vaihtoi jäsensalasanan"],
    ["Changed own password", "Kendi şifresini değiştirdi", "Ändrade sitt eget lösenord", "A changé son propre mot de passe", "Vaihtoi oman salasanansa"]
  ];

  // Sentences with names, dates or numbers inside: [pattern, Turkish, Swedish, French, Finnish]
  const PATTERNS = [
    [/^(.*) · ends (.*)$/, "$1 · bitiş: $2", "$1 · slutar $2", "$1 · se termine le $2", "$1 · päättyy $2"],
    [/^(.*) \((Desert Storm|Canyon Storm), (\d+) weeks missed\)$/, "$1 ($2, $3 hafta kaçırıldı)", "$1 ($2, $3 veckor missade)", "$1 ($2, $3 semaines manquées)", "$1 ($2, $3 viikkoa poissa)"],
    [/^(\d+) \(frozen out next week\)$/, "$1 (gelecek hafta dışlanacak)", "$1 (utfryst nästa vecka)", "$1 (exclu la semaine prochaine)", "$1 (ulkona ensi viikolla)"],
    [/^Week starting Monday (.*)$/, "Pazartesi ile başlayan hafta: $1", "Vecka som börjar måndag $1", "Semaine commençant le lundi $1", "Viikko alkaa maanantaina $1"],
    [/^(.*) growth$/, "$1 gelişimi", "$1 utveckling", "Progression de $1", "$1 kehitys"],
    [/^Remove (.*) from the member list\?$/, "$1 üye listesinden kaldırılsın mı?", "Ta bort $1 från medlemslistan?", "Supprimer $1 de la liste des membres ?", "Poistetaanko $1 jäsenluettelosta?"],
    [/^Remove all of (.*)'s scores for this week\?$/, "$1 adlı üyenin bu haftaki tüm puanları kaldırılsın mı?", "Ta bort alla poäng för $1 den här veckan?", "Supprimer tous les scores de $1 pour cette semaine ?", "Poistetaanko kaikki jäsenen $1 pisteet tältä viikolta?"],
    [/^Set train lineup for (.*)$/, "$1 için tren kadrosunu belirledi", "Ställde in tåguppställning för $1", "A défini la composition du train pour $1", "Asetti junan kokoonpanon päivälle $1"],
    [/^Deleted (.*) entry (\d+)$/, "$1 kaydı $2 silindi", "Tog bort $1-post $2", "A supprimé l'entrée $1 $2", "Poisti merkinnän $1 $2"]
  ];

  const dict = new Map();
  WORDS.forEach(w => dict.set(w[0], w.slice(1)));

  let lang = 'en';
  try { lang = localStorage.getItem('lowx_lang') || 'en'; } catch (e) {}
  if (!LANGS[lang]) lang = 'en';

  function translate(en) {
    if (lang === 'en') return en;
    const i = ORDER.indexOf(lang);
    const hit = dict.get(en);
    if (hit) return hit[i];
    for (const p of PATTERNS) {
      if (p[0].test(en)) return en.replace(p[0], p[1 + i]);
    }
    return en;
  }

  // Stop the language bar from being squashed: logo and links left, dropdown and Admin Login right.
  const css = document.createElement('style');
  css.textContent = 'nav#nav{justify-content:flex-start!important}nav#nav .navleft{margin-right:auto}nav#nav #lang{margin:0 14px;padding:4px 6px}';
  document.head.appendChild(css);

  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE']);

  // Each text node remembers its original English wording, so switching language always starts from English.
  function apply(node, en) {
    const m = en.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const core = m[2];
    if (!core) { node.__tr = node.nodeValue; return; }
    const out = m[1] + translate(core) + m[3];
    if (out !== node.nodeValue) {
      const p = node.parentNode;
      // Option values must stay in English (they are saved to the database).
      if (p && p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', core);
      node.nodeValue = out;
    }
    node.__tr = out;
  }

  function handleText(node) {
    const p = node.parentNode;
    if (!p || SKIP.has(p.nodeName)) return;
    if (node.__tr !== undefined && node.nodeValue === node.__tr) { apply(node, node.__en); return; }
    node.__en = node.nodeValue;
    apply(node, node.__en);
  }

  function walk(root) {
    if (root.nodeType === 3) { handleText(root); return; }
    if (root.nodeType !== 1 || SKIP.has(root.nodeName)) return;
    if (root.hasAttribute('placeholder')) {
      if (root.__enph === undefined) root.__enph = root.getAttribute('placeholder');
      root.setAttribute('placeholder', translate(root.__enph));
    }
    root.childNodes.forEach(walk);
  }

  function ensureSelect() {
    const nav = document.getElementById('nav');
    if (!nav || nav.querySelector('#lang')) return;
    const sel = document.createElement('select');
    sel.id = 'lang';
    sel.setAttribute('aria-label', 'Language');
    Object.keys(LANGS).forEach(k => {
      const o = document.createElement('option');
      o.value = k;
      o.textContent = LANGS[k];
      if (k === lang) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = () => setLang(sel.value);
    const admin = nav.querySelector('a.adminlink');
    if (admin) nav.insertBefore(sel, admin); else nav.appendChild(sel);
  }

  function setLang(l) {
    lang = LANGS[l] ? l : 'en';
    try { localStorage.setItem('lowx_lang', lang); } catch (e) {}
    document.documentElement.lang = lang;
    walk(document.body);
  }

  // Translate pop-up messages too.
  const nativeAlert = window.alert.bind(window);
  const nativeConfirm = window.confirm.bind(window);
  window.alert = m => nativeAlert(translate(String(m)));
  window.confirm = m => nativeConfirm(translate(String(m)));

  function start() {
    document.documentElement.lang = lang;
    ensureSelect();
    walk(document.body);
    new MutationObserver(muts => {
      muts.forEach(m => {
        if (m.type === 'childList') m.addedNodes.forEach(walk);
        else if (m.type === 'characterData') handleText(m.target);
      });
      ensureSelect();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

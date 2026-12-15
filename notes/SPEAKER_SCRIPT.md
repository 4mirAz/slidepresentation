# Speaker Script (Bahasa Melayu)

Slot 15 minit untuk 12 slaid. Nota yang sama dipaparkan dalam deck: tekan **S**. Masa di bawah ialah sasaran untuk setiap slaid, dan julat jam ialah masa kumulatif.

Fail ini dijana daripada `cinematic/index.html`. Jika nota diubah di sana, jana semula fail ini.

## Slide 1: Title

Masa: **0:30** (jam 0:00 → 0:30) · 82 patah perkataan

Assalamualaikum dan selamat sejahtera. Saya Muhammad Amir Azib bin Masri, pelajar Sarjana Muda Sistem Maklumat (Kepujian) Kejuruteraan Sistem Maklumat, UiTM. Penyelia saya Dr. Nor Shahida binti Mohamad Yusop.

Projek saya bertajuk Development of a Shared Resource Reservation System for RAC. Ringkasnya, ia sistem web untuk staf RAC menempah bilik mesyuarat dan peralatan IT di satu tempat. Ada dua peranan, Staff dan Admin. Ia dibina dengan Next.js dan Supabase, dan sistemnya sudah live.

> **Peralihan: Saya mulakan dengan masalah yang saya jumpa di RAC.**

## Slide 2: Background and problem statement

Masa: **1:30** (jam 0:30 → 2:00) · 111 patah perkataan

Semasa latihan industri di Unit IT ibu pejabat RAC, yang tamat Februari 2026, saya perhatikan tempahan bilik dan peralatan IT dibuat secara manual: melalui WhatsApp, borang kertas atau cakap mulut. Rajah 1.1 tunjuk aliran semasa. Bilik diurus oleh Admin, peralatan oleh Unit IT, dan kedua-duanya semak kekosongan secara manual.

Ada tiga masalah utama. Pertama, tempahan bertindih: bilik atau peralatan yang sama ditempah oleh lebih daripada seorang. Kedua, aliran kerja terpecah antara dua jabatan, dan rekod Unit IT atas kertas yang mudah hilang. Ketiga, tiada data yang teratur, jadi laporan penggunaan hampir mustahil dijana. Wang dan Bie 2019, Murin 2021 dan Zakarija 2025 menyokong masalah ini.

> **Peralihan: Jadi, apakah matlamat projek ini?**

## Slide 3: Aim, objectives and scope

Masa: **1:00** (jam 2:00 → 3:00) · 99 patah perkataan

Matlamat projek ini ialah membangunkan sistem tempahan berpusat berasaskan web untuk RAC. Ada tiga objektif: mengenal pasti keperluan, mereka bentuk sistem, dan membangunkan sistem. Setiap objektif dipetakan kepada satu fasa RAD: objektif satu di Fasa 2, objektif dua di Fasa 3, dan objektif tiga di Fasa 4.

Skopnya staf ibu pejabat RAC di Kuala Lumpur, sepuluh bilik mesyuarat dan peralatan IT kongsi, dengan dua peranan. Chapter 1 asalnya ada tiga peranan, tetapi selepas analisis keperluan ia menjadi Staff dan Admin. Bayaran, aplikasi mudah alih native, dan notifikasi emel atau SMS berada di luar skop.

> **Peralihan: Seterusnya, apa kata literatur?**

## Slide 4: Literature review

Masa: **1:00** (jam 3:00 → 4:00) · 90 patah perkataan

Dalam Chapter 2, saya mengkaji tiga sistem sedia ada: Scheduling and Room Mapping Application oleh Muttaqien et al. 2024, WORQ dan FlySpaces. Jadual ini meringkaskan perbandingan ciri. Aplikasi Muttaqien fokus pada bilik praktikal universiti dan tiada kalendar atau laporan. WORQ untuk ruang coworking, manakala FlySpaces ialah pasaran awam.

Jadi jurangnya jelas: tiada satu pun yang menguruskan bilik dan peralatan IT dalam satu platform dalaman, dengan semakan masa nyata dan laporan. Ini selari dengan sasaran MyDIGITAL, iaitu 80 peratus perkhidmatan kerajaan dalam talian menjelang 2025.

> **Peralihan: Bagaimana saya membangunkannya? Melalui RAD.**

## Slide 5: Methodology

Masa: **1:00** (jam 4:00 → 5:00) · 100 patah perkataan

Saya memilih Rapid Application Development, atau RAD, yang diubah suai kepada empat fasa. Fasa 1, Initial Planning: temu bual tidak formal, kajian literatur dan pemilihan metodologi. Hasilnya, proposal. Fasa 2: temu bual dengan IT Executive RAC dan semakan borang pinjaman IT. Hasilnya, rajah aktiviti, use case, domain class dan SRS.

Fasa 3, User Design, ialah fasa berulang: bina prototaip, uji dengan stakeholder, kumpul maklum balas dan baiki. Fasa 4 menghasilkan sistem lengkap dan manual pengguna. Fasa Cutover tidak termasuk. RAD dipilih kerana menurut Fauzi et al. 2023, ia boleh menjimatkan 21 hingga 120 hari.

> **Peralihan: Mari lihat hasil Fasa 2.**

## Slide 6: Requirements

Masa: **1:30** (jam 5:00 → 6:30) · 97 patah perkataan

Untuk Fasa 2, saya menjalankan temu bual separa berstruktur secara bersemuka dengan IT Executive RAC: 25 soalan dalam sembilan tema. Saya juga menyemak Borang Pinjaman Barangan IT untuk mengenal pasti data yang perlu disimpan.

Hasilnya, 16 keperluan fungsian, empat keperluan bukan fungsian dan sepuluh business rule. Antara yang penting: tempahan antara 30 minit hingga 8 jam, bilik tidak boleh bertindih, pembatalan terus hanya jika lebih dua jam sebelum mula, dan senarai menunggu ikut giliran dengan dua jam untuk menuntut slot. Tarikh temu bual masih perlu diisi dalam Chapter 4.

> **Peralihan: Keperluan ini kemudian dimodelkan sebagai use case.**

## Slide 7: Use cases

Masa: **1:30** (jam 6:30 → 8:00) · 99 patah perkataan

Ini rajah use case daripada Chapter 4: dua aktor, Staff dan Admin, dan sepuluh use case. Selepas Chapter 4, saya menambah UC11 Manage Users untuk Admin menyahaktifkan staf yang berhenti, serta halaman pendaftaran untuk staf. Kedua-duanya ditanda sebagai tambahan.

Use case paling kritikal ialah UC03, Manage Reservation, kerana semua fungsi lain bergantung padanya. Staf memilih slot, sehingga sepuluh tarikh, masa dan tajuk, dan menambah peralatan jika perlu. Kemudian sistem menyemak kekosongan melalui UC04. Jika lulus, tempahan menjadi Pending dengan nombor rujukan dan Admin dimaklumkan. Jika bertindih, tiada tempahan dicipta dan staf boleh masuk senarai menunggu.

> **Peralihan: Seterusnya, reka bentuk.**

## Slide 8: Design

Masa: **1:30** (jam 8:00 → 9:30) · 87 patah perkataan

Dalam Fasa 3, pangkalan data direka pada tiga aras: konseptual, logikal dan fizikal di Supabase PostgreSQL. Domain class diagram ada lapan kelas utama, dan sistem akhir ada sembilan jadual, termasuk activity_logs untuk audit.

Yang penting, peraturan perniagaan dikuatkuasakan dalam database sendiri, bukan hanya di skrin. Contohnya, check_room_conflict mengesan pertindihan, create_reservations mencipta semua tempahan dalam satu transaksi, dan recalculate_reservation_status mengira status keseluruhan. Ini memastikan peraturan tetap dipatuhi walaupun seseorang cuba memintas skrin. Design class diagram pula memetakan setiap kaedah kepada server action atau fungsi database.

> **Peralihan: Seterusnya, prototaip.**

## Slide 9: Prototype and feedback

Masa: **1:00** (jam 9:30 → 10:30) · 82 patah perkataan

Iterasi 1 prototaip meliputi semua keperluan dalam SRS, dengan sebelas antara muka, dari log masuk hingga laporan. Ini antara skrin Iterasi 1 daripada Chapter 4: kalendar, halaman tempahan bilik, mesej konflik dan halaman kelulusan Admin.

Untuk maklum balas, kaedahnya demonstrasi langsung dengan stakeholder di pejabat RAC, diikuti borang Google untuk setiap use case. Saya jujur di sini: maklum balas Iterasi 1 dan perubahan Iterasi 2 belum direkodkan dalam laporan, jadi ia ditanda pending dan sedang dalam proses.

> **Peralihan: Seterusnya, Fasa 4, pembinaan.**

## Slide 10: Construction

Masa: **1:30** (jam 10:30 → 12:00) · 105 patah perkataan

Ini seni bina sistem. Pengguna menggunakan pelayar; Next.js di Vercel mengurus halaman dan server action dengan semakan Zod; Supabase menyediakan Auth, PostgreSQL, fungsi database dan Row Level Security.

Tiga fungsi utama menyelesaikan masalah dalam Chapter 1. Satu, pengesanan konflik: dua julat bertindih jika masa mula sedia ada sebelum masa tamat yang diminta, dan masa tamat sedia ada selepas masa mula yang diminta. Sumber dikunci dan semua tempahan dicipta dalam satu transaksi. Dua, kelulusan ikut bahagian, dengan sebab penolakan wajib. Tiga, pembatalan dua jam dan senarai menunggu FIFO. Untuk keselamatan, domain rac.gov.my disemak di tiga tempat, dan RLS aktif pada semua jadual.

> **Peralihan: Sekarang, demo langsung.**

## Slide 11: Live system

Masa: **2:00** (jam 12:00 → 14:00) · 88 patah perkataan

Sekarang saya tunjukkan sistem sebenar di racsystem.vercel.app. Akaun demo tersedia di halaman log masuk.

Pertama, saya log masuk sebagai Staff dan buka kalendar minggu; tempahan orang lain hanya kelihatan sebagai Reserved. Kedua, saya pilih slot kosong dan tempah bilik bersama projektor, dan sistem memberi nombor rujukan. Ketiga, saya tukar ke Admin, luluskan bahagian bilik dan tolak bahagian peralatan dengan sebab. Keempat, saya buka Dashboard dan eksport CSV atau PDF.

Jika internet bermasalah, saya gunakan tangkapan skrin di slaid ini dan lampiran B5.

> **Peralihan: Akhir sekali, keputusan dan kesimpulan.**

## Slide 12: Results, conclusion and next steps

Masa: **1:00** (jam 14:00 → 15:00) · 91 patah perkataan

Kesimpulannya, objektif pertama tercapai: 16 keperluan fungsian, empat bukan fungsian dan sepuluh use case. Objektif kedua tercapai dari segi reka bentuk, tetapi rekod maklum balas stakeholder masih dalam proses. Objektif ketiga: sistem sudah dibangunkan dan live, tetapi semakan akhir bersama stakeholder masih pending.

Had yang direkodkan dalam PRD termasuk tiada pengesahan emel semasa pendaftaran, dan notifikasi hanya dalam sistem. Untuk kerja akan datang, saya mencadangkan ujian pengguna seperti skor SUS dan masa tempahan, serta tempahan berulang automatik.

Kod QR ini membawa ke sistem live. Terima kasih, dan saya sedia menjawab soalan.

---

## Persediaan Soal Jawab

Jawapan berdasarkan Chapter 1 hingga 4 dan PRD sahaja. Jika jawapannya "belum siap", katakan dengan jujur dan nyatakan rancangannya.

**1. Kenapa Supabase?**
Supabase menyediakan PostgreSQL, Auth, Row Level Security, fungsi database dan trigger dalam satu perkhidmatan (Chapter 4, Jadual 4.8). Peraturan seperti semakan pertindihan boleh dikuatkuasakan dalam database sendiri, bukan hanya di skrin. Ia juga sesuai dengan had percuma Supabase dan Vercel (PRD NFR3).

**2. Bagaimana tempahan berganda dihalang?**
Fungsi check_room_conflict() menyemak pertindihan: mula sedia ada sebelum tamat yang diminta, dan tamat sedia ada selepas mula yang diminta. create_reservations() mengunci sumber dahulu, kemudian mencipta semua tempahan dalam satu transaksi. Jadi dua pengguna yang menghantar serentak tidak boleh mendapat slot yang sama (Chapter 4 §4.4.2, NFR4).

**3. Kenapa kelulusan ikut bahagian?**
Temu bual menunjukkan bilik dan peralatan diluluskan secara berasingan (Jadual 4.2), dan aliran asal memang terpecah antara dua jabatan (Chapter 1). Bahagian yang ditolak tidak menolak bahagian lain (BR7), dan sebab penolakan wajib (BR8).

**4. Apa yang belum siap?**
Maklum balas Iterasi 1 dan 2, semakan akhir bersama stakeholder (Jadual 4.13), tarikh temu bual dalam Chapter 4, manual pengguna, dan Chapter 5. Chapter 4 juga perlu dikemas kini untuk /register, UC11 Manage Users, serta Dashboard dengan PDF. Rancangan: lengkapkan sesi maklum balas dan semakan akhir, kemudian kemas kini Chapter 4 dan 5.

**5. Chapter 4 kata tiada pendaftaran. Kenapa sistem ada /register?**
Pendaftaran sendiri ditambah selepas draf Chapter 4, melalui keputusan pemilik projek pada 14 Disember 2026 (PRD v2.19). Hanya emel @rac.gov.my diterima, peranan sentiasa Staff, dan tiada kelulusan akaun. Sebab sebenar perubahan: [[TO CONFIRM: nyatakan sebab anda]]. Risikonya, tiada pengesahan emel, direkodkan dalam PRD §14.

**6. Bagaimana keselamatan dikendalikan?**
Ada lima lapisan (Chapter 4 §4.4.3):
- Log masuk melalui Supabase Auth, dan kata laluan di-hash oleh Supabase.
- Domain @rac.gov.my disemak dalam aplikasi, dalam constraint database, dan dalam auth hook.
- Profil baharu sentiasa Staff; Admin ditetapkan dalam database.
- RLS aktif pada semua jadual.
- Peranan disemak di server untuk setiap halaman dan tindakan.

**7. Apakah had sistem?**
- Tiada pengesahan emel semasa pendaftaran.
- Notifikasi hanya dalam sistem, jadi pengguna perlu membuka sistem untuk melihatnya.
- Had percuma Supabase dan Vercel (PRD §14).
- Tempahan berulang automatik di luar skop (PRD §3).

**8. Kenapa RAD dan bukan Agile atau Waterfall?**
RAD mengutamakan prototaip dan maklum balas pengguna secara langsung, dan sesuai dengan tempoh projek yang pendek. Fauzi et al. (2023) melaporkan penjimatan 21 hingga 120 hari dan kitaran 60 hingga 90 hari. RAD juga menggalakkan penggunaan semula komponen (Chapter 2 §2.8.5).

**9. Bagaimana senarai menunggu berfungsi?**
Ikut giliran (FIFO). Bila slot dibuka kerana pembatalan atau penolakan, process_waiting_list() memaklumkan orang pertama, yang ada 2 jam untuk menuntut. Selepas itu, orang seterusnya dimaklumkan (BR10).

**10. Kenapa dua peranan sedangkan Chapter 1 sebut tiga?**
Analisis keperluan dalam Chapter 4 (Jadual 4.2) menetapkan dua jenis pengguna: Staff dan Admin. Admin menguruskan kedua-dua bahagian bilik dan peralatan, jadi peranan Meeting Room Admin dan IT Personnel digabungkan. Chapter 1 §1.5 perlu diselaraskan.

**11. Bagaimana laporan dikira?**
Dashboard Admin mengira jumlah tempahan, kadar konflik, purata masa kelulusan, kadar pembatalan, sumber paling kerap digunakan, dan trend bulanan untuk 1 bulan, 6 bulan atau setahun. Data datang daripada tempahan dan activity_logs, dan boleh dieksport ke CSV atau PDF (Chapter 4 §4.4.2, PRD v2.21).

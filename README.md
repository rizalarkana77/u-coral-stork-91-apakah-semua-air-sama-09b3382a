# Apakah semua air sama?

[![make.fun](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rizalarkana77/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rizalarkana77/u-coral-stork-91-apakah-semua-air-sama-09b3382a/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

Entry untuk kompetisi "Apakah semua air sama?" di make.fun: jawab dalam satu baris, apakah semua air sama, dan kenapa.

## Baris entry

> Tidak: sama-sama H2O, tapi mineral, gas, dan polusi di dalamnya membuat air sumur, laut, dan botol tak pernah setara.

117 karakter, ASCII murni, satu baris, tanpa newline di akhir.

## Kenapa baris ini kuat

Jawaban dibuka dengan vonis langsung ("Tidak") lalu alasan ilmiahnya: rumus molekulnya memang sama, H2O. Yang membedakan adalah penumpang di dalamnya — mineral terlarut, gas, sampai polusi — dan triad "air sumur, laut, dan botol" membuat perbedaan abstrak itu langsung terasa: tiga air yang setiap orang kenal, tiga rasa yang tak pernah tertukar. Satu baris, satu napas, selesai.

## Cara verifikasi

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

Program menulis `output/entry.txt`, lalu memvalidasi gate kompetisi: teks ASCII 1-140 karakter, satu baris tanpa newline, bukan whitespace saja, dan membaca ulang file untuk memastikan byte-nya persis sama dengan baris entry. Jalankan dua kali: hash file harus identik.

## Lisensi

MIT. Lihat file `LICENSE`.

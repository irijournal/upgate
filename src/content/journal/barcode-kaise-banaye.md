---
title: 'Chhoti dukaan ke liye barcode kaise banaye'
seoTitle: 'Barcode Kaise Banaye? Apni Dukaan Ke Liye Aasaan'
description: 'Apni dukaan ka barcode free mein ban sakta hai, par bade store ya marketplace ke liye GS1 number chahiye. Dono ka farak aur setup ke step.'
lang: 'hi-Latn'
date: 2026-12-24
topic: 'software'
tags: ['barcode', 'billing', 'hinglish']
service: 'web-apps-saas'
faqs:
  - q: 'Kya barcode banane ke liye registration zaroori hai?'
    a: 'Sirf apni dukaan mein scan karne ke liye nahi. Bade store ya online marketplace mein bechna ho to aam taur par GS1 ka number maanga jata hai.'
  - q: 'Kya phone se barcode scan ho sakta hai?'
    a: 'Haan, zyadatar billing apps camera se scan kar leti hain. Bheed wale counter par USB scanner kaafi tez rehta hai.'
---

Barcode mein rate nahi hota. Naam bhi nahi. Usmein bas ek number hota hai. Scan karte hi software us number ko dhoondhkar naam aur rate dikhata hai.

Ye samajh aa gaya, to baaki aasaan hai.

## Do tarah ke number

| | Apna number | GS1 number |
|---|---|---|
| Kahan chalega | Sirf aapki dukaan mein | Har store mein |
| Kharcha | Kuch nahi | Fees, saal ke hisaab se |
| Kab | Khula maal, apna banaya, chhoti dukaan | Supermarket, marketplace, export |
| Kahan se | Khud banaiye | GS1 India |

Company ke packet par jo barcode pehle se hai, wahi use kijiye. Naya mat chipkaiye.

## Apna barcode, paanch step

1. **Number tay kijiye.** Chhota aur seedha: `100001`, `100002`. Number mein matlab mat chhupaiye ("K-BLU-XL-24"). Baad mein uljhan hoti hai.
2. **Billing software mein cheez jodiye:** number, naam, rate, GST, stock.
3. **Label banaiye.** Zyadatar billing software khud chhaap dete hain. Type **Code 128** chuniye, wo number aur akshar dono leta hai.
4. **Label printer.** Thermal label printer sabse saaf chhapta hai. Shuru mein normal printer aur sticker sheet bhi chalti hai.
5. **Test.** Dus label chipkaiye, das scan kijiye, bill dekhiye.

## Label par kya likhein

```text
Meera Boutique
Kurti neeli, L
||||||||||||||  100214
₹850
```

Naam aur rate insaan ke liye, line machine ke liye. Dono chahiye. Scanner kharab ho to number haath se daal sakte hain.

## Aam galtiyan

- **Line ke dono taraf jagah nahi.** Scanner ko khaali kinara chahiye.
- **Chamakdaar tape upar se.** Roshni palat jati hai, scan nahi hota.
- **Bahut chhota.** 3 cm se kam chauda mat kijiye.
- **Gol cheez par lamba barcode.** Khada chipkaiye.
- **Ek number do cheezon par.** Phir stock kabhi nahi milta.

## Pehle din sab nahi

Sabse zyada bikne wali 30 cheezein. Ek hafta chalaiye. Staff ko haath baith jaye, phir agli 50. Poori dukaan ek raat mein karne wale log do din baad label aur cheez ka milaan karte rehte hain.

## QR ya barcode?

Counter par: barcode, scanner sasta aur tez hai. Customer ke phone ke liye, jaise dhone ka tareeka ya review: QR. Dono ek label par bhi aa sakte hain.

Label lag gaye? Ab [stock ginna](/journal/stock-count-kaise-kare/) bhi aadha ho gaya: scan, scan, scan.

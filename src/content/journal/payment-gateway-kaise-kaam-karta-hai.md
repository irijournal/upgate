---
title: 'Payment gateway kya hota hai? Paisa aap tak kaise pahunchta hai'
seoTitle: 'Payment Gateway Kya Hota Hai aur Kaise Kaam Karta Hai?'
description: 'Grahak ne Pay dabaya, phir kya hota hai? Payment gateway ka poora raasta, settlement, refund, zaroori documents aur chunne se pehle poochhne wale sawaal.'
date: 2026-12-23
topic: 'online-store'
tags: ['payment gateway', 'upi', 'hinglish']
service: 'ecommerce-online-stores'
lang: 'hi-Latn'
faqs:
  - q: 'Kya bina GST ke payment gateway mil sakta hai?'
    a: 'Kai company individual ya proprietor ko PAN, bank account aur address proof par account deti hain. Aapke kaam ke hisaab se aur kagaz maange ja sakte hain, isliye pehle unse poochhiye.'
  - q: 'Payment gateway aur UPI QR mein kya farak hai?'
    a: 'QR par paisa seedha account mein aata hai, par kaun sa paisa kis order ka hai, ye aapko dekhna padta hai. Gateway order ke saath payment ko khud jod deta hai.'
---

Grahak ne "Pay" dabaya aur do second mein tick aa gaya. In do second mein paanch log kaam karte hain.

## Paise ka raasta

1. **Aapki website** gateway se kehti hai: order 1042, itne rupaye.
2. **Gateway** UPI, card ya net banking ka page dikhata hai. Card number aapki website ke paas aata hi nahi, aur ye achhi baat hai.
3. **Grahak ka bank** poochhta hai: sach mein aap hi hain? OTP ya UPI PIN.
4. **Gateway** aapke server ko chupke se khabar deta hai: "1042 ka paisa aa gaya." Isi khabar ko [webhook](/journal/webhooks-explained/) kehte hain.
5. **Settlement:** paisa turant aapke khaate mein nahi aata. Aam taur par kuch working din baad, fees kaat kar, ek saath aata hai.

Isliye website par "paid" dikhna aur bank mein paisa aana, do alag cheezein hain.

## Chunne se pehle ye poochhiye

| Sawaal | Kyu zaroori hai |
|---|---|
| UPI, debit, credit, EMI: har ek par kitni fees? | Sab par ek jaisi nahi hoti |
| Fees par GST alag hai? | Aksar haan |
| Settlement kitne din mein? | Aapka cash flow isi par chalta hai |
| Refund par fees wapas milti hai? | Kai jagah nahi milti |
| RBI se payment aggregator ka authorisation hai? | Aapka paisa beech mein unke paas rehta hai |
| Dispute ho to kitne din mein jawab dena hai? | Der hui to paisa grahak ko |

Jawab likhit mein lijiye. Phone par sab muft lagta hai.

## Kagaz jo aam taur par lagte hain

PAN, bank account ka cancelled cheque, address proof, business ka proof, aur GST agar hai. Website par ye page hone chahiye: contact, terms, privacy, [shipping aur return](/journal/shipping-returns-page/). Inke bina application aksar wahin atak jaati hai.

## Teen galtiyan

- **Success page ko sach maan lena.** Grahak ne tab band kar diya to order "pending" reh jaata hai, jabki paisa kat chuka hai. Sach sirf server par aayi khabar hai.
- **Test mode bhool jaana.** Launch ke din live key lagaiye, aur ek rupaye ka asli order karke dekhiye. Refund bhi karke dekhiye.
- **Secret key website ke code mein likhna.** Wo sirf server par rehti hai.

## Chhoti dukaan ke liye

Shuru mein din ke do-teen order hain to WhatsApp par order aur [UPI QR](/tools/upi-qr-code-generator/) kaafi hai. Jab haath se milaan karne mein roz aadha ghanta lagne lage, tab gateway lagaiye. Wahi sahi waqt hai, usse pehle nahi.

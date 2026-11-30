// Per ogni giorno: frase, link YouTube (video) e, se il video non c'è ancora, un testo di ricerca (cerca).
// video: incolla il link normale di YouTube (anche con il tempo di inizio, es. ...watch?v=XXXXXXXXXXX&t=90)
// cerca: finché "video" è vuoto, nella casella compare il link "Cerca su YouTube" con questo testo. Quando metti il video sparisce da solo.
// Grassetto: **testo**. A capo: \n dentro la frase (oppure usa le virgolette inverse ` ` e vai a capo davvero).
window.GIORNI = {
  1: { frase: "Have you ever seen the rain, Creedence Clearwater Revival.", video: "https://www.youtube.com/watch?v=u1V8YRJnr4Q&list=RDu1V8YRJnr4Q&start_radio=1" },
  2: { frase: "Golpe, Giorgia.", video: "https://www.youtube.com/watch?v=OFgDOjWWjQs&list=RDOFgDOjWWjQs&start_radio=1" },
  3: { frase: "Le donne lo sanno, Ligabue e Angelina Mango", video: "https://www.youtube.com/watch?v=RAvLZm0VDQo&list=RDRAvLZm0VDQo&start_radio=1" },
  4: { frase: "People help the people, Birdy", video: "https://www.youtube.com/watch?v=OmLNs6zQIHo" },
  5: { frase: "Somebody to love, Queen", video: "https://www.youtube.com/watch?v=kijpcUv-b8M&list=RDkijpcUv-b8M&start_radio=1" },
  6: { frase: "Tu si' na cosa grande, Domenico Modugno interpretata da Patrizia", video: "https://www.youtube.com/watch?v=5akp6NCWvhk&list=RD5akp6NCWvhk&start_radio=1" },
  7: { frase: "Diavolo in me, Zucchero", video: "", cerca: "Zucchero Diavolo in me official video" },
  8: { frase: "Stay, Rihanna (feat. Mikky Ekko)", video: "https://www.youtube.com/watch?v=C-dW7z0QBNg&list=RDC-dW7z0QBNg&start_radio=1", cerca: "Rihanna Stay official video" },
  9: { frase: "Hotel California, Eagles", video: "https://www.youtube.com/watch?v=09839DpTctU&list=RDu1V8YRJnr4Q&index=2" },
  10: { frase: "Almeno tu nell'universo, Mia Martini, versione di Tosca e Serena Rossi", video: "https://www.youtube.com/watch?v=zYmNa4ll4Sk&list=RDzYmNa4ll4Sk&start_radio=1", cerca: "Serena Rossi Io mammeta e tu" },
  11: { frase: "Material Lover, Sienna Spiro", video: "", cerca: "Sienna Spiro Material Lover official video" },
  12: { frase: "Lontano, Sfera Ebbasta", video: "", cerca: "Sfera Ebbasta Lontano official video" },
  13: { frase: "Nessuno, Mina", video: "", cerca: "Mina Nessuno video ufficiale" },
  14: { frase: "Viceversa, Francesco Gabbani", video: "", cerca: "Francesco Gabbani Viceversa video ufficiale" },
  15: { frase: "It Don’t Mean a Thing, Tony Bennett e Lady Gaga", video: "", cerca: "Tony Bennett Lady Gaga It Don't Mean a Thing" },
  16: { frase: "Disfruto, Carla Morrison", video: "", cerca: "Carla Morrison Disfruto video oficial" },
  17: { frase: "The Way You Make Me Feel, Michael Jackson", video: "", cerca: "Michael Jackson The Way You Make Me Feel official video" },
  18: { frase: "Stare bene a metà, Pino Daniele", video: "", cerca: "Pino Daniele Stare bene a metà" },
  19: { frase: "Telefonami tra cent’anni, Lucio Dalla", video: "", cerca: "Lucio Dalla Telefonami tra cent'anni" },
  20: { frase: "Scars to Your Beautiful, Alessia Cara", video: "", cerca: "Alessia Cara Scars to Your Beautiful official video" },
  21: { frase: "Rocket Man, Elton John", video: "", cerca: "Elton John Rocket Man official video" },
  22: { frase: "Don’t Stop ’Til You Get Enough, Michael Jackson", video: "", cerca: "Michael Jackson Don't Stop Til You Get Enough official video" },
  23: { frase: "Ho chiesto aiuto, Margherita Vicario", video: "", cerca: "Margherita Vicario Ho chiesto aiuto video ufficiale" },
  24: { frase: "Ci vorrebbe il mare, versione di Laura Pausini", video: "", cerca: "Laura Pausini Ci vorrebbe il mare" },
};

// Canzoni in più (non mostrate: il calendario arriva al 24):
// 25: Dettagli, Ornella Vanoni
// 26: Figures, Jessie Reyez (versione di Mimì, X Factor)

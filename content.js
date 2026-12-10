/* ============================================================
   Artwork lists. Photos go in img/ (available pieces) and img/gallery/ (past commissions).
   File names match the photos on the old website, so the old photos can be dropped straight in.
   ============================================================ */

// Pieces for sale: shown on the home page, each with its own page (artwork.html?id=...).
window.AVAILABLE = [
  {
    id: "bruni-angora", file: "img/Angora_Bruni.jpg",
    title: "\"Bruni\" style Angora Ram", price: "R3,185.00",
    intro: "Angora skull painted in acrylics by Johannesburg skull artist Ané Remmers in her \"Bruni\" style.",
    body: "This Angora skull art piece serves as a table top piece that is guaranteed to start a conversation in an eclectic home. Bring home the African bush with art inspired by nature, created from nature."
  },
  {
    id: "roesbok-merino", file: "img/Roesbok Merino.jpg",
    title: "Merino Ram in \"Roesbok\" style", price: "R3,899.00",
    intro: "Rusty red Merino Ram skull painted in acrylics by Johannesburg skull artist Ané Remmers in her \"Roesbok\" style.",
    body: "This Merino Ram skull art piece serves as a table top display that is guaranteed to start a conversation in an eclectic home. Bring home the African bush with art inspired by nature, created from nature."
  },
  {
    id: "teacup-warthog", file: "img/Teacup Style Warthog Skull.jpg",
    title: "\"Teacup\" Warthog Sow", price: "R3,799.00",
    intro: "Female warthog skull painted with pink Cosmos flowers in acrylics by Johannesburg skull artist Ané Remmers in her \"Teacup\" style.",
    body: "This Warthog skull art piece serves as a table top display that is guaranteed to start a conversation in an eclectic home. Bring home the African bush with art inspired by nature, created from nature."
  }
];

// Text shown on every artwork page, under the piece's own text.
window.ARTWORK_NOTES = [
  "All skulls sold by Ané Remmers Skulls have been cleaned by only the best taxidermists to ensure longevity. They are sealed with high quality sealant to protect against the elements, but should still not be hanged outside as paint is susceptible to sun and rain and will fade in time. Treat your AR Skull like a painting to enjoy their beauty for years to come.",
  "International shipping will be quoted for on request but do note that, due to the nature of the artwork, shipping is not possible to all countries. Please use the enquire form to find out if your country is eligible."
];

// Past commissions on the About page. filter = the button it appears under.
window.GALLERY = [
  ["IMG_26971 - Copy.JPG", "Warthog", "Warthog"],
  ["1(1).jpg", "Springbok", "Springbok"],
  ["IMG_2118.JPG", "Sable", "Sable"],
  ["IMG_1294 - Copy.JPG", "Nyala", "Nyala"],
  ["IMG_6372 - Copy.JPG", "Merino", "Merino"],
  ["IMG_9997.JPG", "Kudu", "Kudu"],
  ["IMG_8177 - Copy.JPG", "Kudu", "Kudu"],
  ["1.jpg", "Kudu", "Kudu"],
  ["IMG_2158.JPG", "Kudu", "Kudu"],
  ["IMG_8349 - Copy.JPG", "Jackal", "Jackal"],
  ["IMG_0695 - Copy.JPG", "Impala", "Impala"],
  ["2 - Copy.JPG", "Eland", "Eland"],
  ["IMG_9477 - Copy.JPG", "Nile Crocodile", "Crocodile"],
  ["IMG_2631_1 - Copy.JPG", "Domestic cat", "Cats"],
  ["IMG_0359_1 - Copy.JPG", "Buffalo", "Buffalo"],
  ["IMG_7734_1.JPG", "Buffalo", "Buffalo"],
  ["IMG_8459.JPG", "Bushbuck", "Bushbuck"],
  ["IMG_1116_1.JPG", "Blesbuck", "Blesbuck"],
  ["2.JPG", "Blesbuck", "Blesbuck"],
  ["IMG_9567_1.JPG", "Baboon", "Baboon"],
  ["IMG_2485.JPG", "Waterbuck", "Waterbuck"],
  ["IMG_2487.JPG", "Waterbuck", "Waterbuck"],
  ["IMG_2737.JPG", "Impala", "Impala"],
  ["IMG_5855_1 - Copy.JPG", "Warthog", "Warthog"],
  ["IMG_5854.JPG", "Warthog", "Warthog"],
  ["IMG_2553.JPG", "Nyala", "Nyala"],
  ["IMG_0988 - Copy.JPG", "Red hartebeest", "Red hartebeest"],
  ["IMG_8395 - Copy.JPG", "Jackal", "Jackal"],
  ["6.jpg", "Impala", "Impala"],
  ["IMG_8054 - Copy.JPG", "Nile Crocodile", "Crocodile"],
  ["IMG_5853.JPG", "Warthog", "Warthog"],
  ["IMG_6902.JPG", "Kudu", "Kudu"]
].map(function (g) { return { file: "img/gallery/" + g[0], caption: g[1], filter: g[2] }; });

// Testimonials on the Services page, exactly as the clients wrote them.
window.TESTIMONIALS = [
  ["Marinus Smit", "Thank you! Thank you! Thank you!\nI recommend anyone to take their trophies to AR Skulls to get the treatment they deserve. I have received only complements from all that have seen them.\nThank you Ané for turning my skulls in Trophies! I will definitely bring the next set soon."],
  ["Daniella Pereira", "Super duper extremely happy with the services I receive from AR skulls. Her work is nothing short of art and craftsmanship. I love all the pieces she has made for me and especially appreciate how she creates each piece to suit my personality"],
  ["Samantha Lei Daniels", "I am ecstatic with my artwork. I love how Ane listened and incorporated all my wishes. The color scheme are just perfect! Her understanding of what goes and what doesn't impressed me. I love that it is affordable and delivered so promptly. I am a smiling customer who will definitely make a collection of these pieces."],
  ["Herman Froneman", "Awesome service and really great art! Thank you Ané for going the extra mile! Keep up the good art looking forward to my next purchase."],
  ["Chris Cook", "Amazing talent, outstanding customer service, and very responsive to messages. I now have multiple skulls from her for these reasons. Do not hesitate to purchase from Ane she's great."],
  ["Dominique Malan", "Our impala skull was done in such a beautiful way and Ané definitely surpassed our expectations! Would 100% recommend her to anyone and everyone!"],
  ["Astrid Cunningham", "I have been looking for these forever, so delighted that I'm now a proud owner of these two beauties."]
];

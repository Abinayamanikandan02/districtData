// District details object
const districtData = {
  "Chennai": { foods: "Filter Kaapi, Vada Curry, Idli-Sambar", places: "Marina Beach, Kapaleeshwarar Temple, Fort St. George", products: "Film, IT Services, Urban Handicrafts", culture: "Urban Tamil arts, Carnatic Music, Colonial heritage", festivals: "Pongal, Puthandu, Natyanjali Dance Festival" },
  "Coimbatore": { foods: "Idly, Paniyaram, Arisi Paruppu Sadam", places: "Siruvani Waterfalls, Marudamalai Temple, Coffee plantations", products: "Textiles, Engineering Goods, Handloom fabrics", culture: "Kongu Nadu traditions, Street food culture, Banana-leaf dining", festivals: "Pongal, Local temple festivals, Farm Fairs" },
  "Madurai": { foods: "Jigarthanda, Kari Dosa, Kothu Parotta", places: "Meenakshi Temple, Thirumalai Nayakkar Palace, Alagar Hills", products: "Malli Jasmine, Handloom sarees, Street snacks", culture: "Temple heritage, Devotional arts, Sangam link", festivals: "Chithirai Festival, Float Festival, Vinayagar Chaturthi" },
  "Salem": { foods: "Salem Mangoes, Milagu Rasam, Sweets", places: "Yercaud Hills, Salem Fort, Temples", products: "Steel, Handloom sarees, Mangoes", culture: "Kongu Nadu traditions, Temple arts, Rural cuisine", festivals: "Pongal, Mariamman Festival, Harvest fairs" },
  "Dindigul": { foods: "Dindigul Biryani, Mutton Curry, Idli-Dosa", places: "Dindigul Fort, Rock Cliffs, Temple Towns", products: "Locks, Leather goods, Handloom", culture: "Folk heritage, Spicy cuisine, Rural arts", festivals: "Pongal, Mariamman Festival, Local fairs" },
  "Erode": { foods: "Erode Onion Pakoda, Idli, Rasam", places: "Bhavani Temple, River Sangamam, Textile markets", products: "Turmeric, Bhavani Jamakkalam, Banana", culture: "Weaving traditions, Rural textile culture, Festivals", festivals: "Pongal, Mango Festival, Temple festivals" },
  "Tiruppur": { foods: "Kongu Nadu snacks, Idli, Dosa", places: "Textile Markets, Noyyal River temples, Urban centers", products: "Knitwear, Garments, Textile exports", culture: "Industrial textile heritage, Urban-rural blend, Festivals", festivals: "Pongal, Deepavali, Temple festivals" },
  "Karur": { foods: "Karur Kaadai Karimass, Biryani, Dosai", places: "Pasupatheeswarar Temple, Cauvery River banks, Local forts", products: "Home textiles, Coir products, Ceramics", culture: "Kongu Nadu folk traditions, Rural arts, Temple rituals", festivals: "Pongal, Temple chariot festivals, Local fairs" },
  "Namakkal": { foods: "Seeku Idli, Rasam, Mutton Curry", places: "Namakkal Fort, Anjaneya Temple, Rock Sculptures", products: "Poultry, Lorry parts, Handloom", culture: "Kongu rural traditions, Temple heritage, Folk arts", festivals: "Pongal, Mariamman Festival, Temple festivals" },
  "Krishnagiri": { foods: "Ragi Mudde, Biryani, Idli-Sambar", places: "Krishnagiri Fort, Hanumanthagiri Hills, Mango farms", products: "Mangoes, Granite, Horticulture", culture: "Hill-tribe traditions, Rural arts, Temple rituals", festivals: "Pongal, Mango festivals, Harvest fairs" },
  "Dharmapuri": { foods: "Idli, Murukku, Local snacks", places: "Hogenakkal Falls, Scenic hills, Forest edges", products: "Mangoes, Agriculture, Cinnamon", culture: "Folk traditions, Tribal arts, Rural festivals", festivals: "Pongal, Mariamman Festival, River festivals" },
  "Tiruchirappalli": { foods: "Sambar, Halwa, Pakoda", places: "Rockfort Temple, Srirangam Temple, Ancient Bridges", products: "Steel, Gems, Rice", culture: "Bhakti heritage, Temple arts, Classical music", festivals: "Pongal, Chithirai Festival, Local events" },
  "Thanjavur": { foods: "Thanjavur Pachadi, Idli, Dosa", places: "Brihadeeswarar Temple, Art galleries, Royal palaces", products: "Tanjore Paintings, Rice, Handicrafts", culture: "Chola classical heritage, Bharatanatyam, Music", festivals: "Natyanjali Dance Festival, Pongal, Temple processions" },
  "Mayiladuthurai": { foods: "Karuvadu Meals, Idli, Rasam", places: "Poompuhar Beach, Mayuranathaswami Temple, Cauvery banks", products: "Pathiri Mango, Koorainadu Sarees, Dry fish", culture: "Navagraha temple culture, Weaving arts, Folk rituals", festivals: "Chariot Festival, Muzhukku, Rekla Race" },
  "Nagapattinam": { foods: "Fish Curry, Kozhukattai, Prawn fry", places: "Tharangambadi, Velankanni Church, Poompuhar", products: "Salt, Fishing, Coconut products", culture: "Maritime trading heritage, Temple rituals, Coastal arts", festivals: "Velankanni Festival, Chitra Pournami, Pongal" },
  "Tiruvarur": { foods: "Tiruvarur Kara Kozhambu, Idli, Sambar", places: "Thyagaraja Temple, Temple chariot, Musical heritage", products: "Temple arts, Rice, Music instruments", culture: "Bhakti music, Temple rituals, Folk arts", festivals: "Panguni Uthiram, Chariot Festival, Pongal" },
  "Tirunelveli": { foods: "Iruttu Kadai Halwa, Appalam, Idli", places: "Nellaiappar Temple, Papanasam, Western Ghats", products: "Tuticorin Salt, Halwa sweets, Agriculture", culture: "Nadar traditions, Temple art, Folk dances", festivals: "Thai Poosam, Chithirai Festival, Halwa fairs" },
  "Thoothukudi": { foods: "Fish Curry, Parotta, Halwa", places: "Port, Basilica of Our Lady of Snows, Coastal views", products: "Salt, Fisheries, Pearl", culture: "Maritime Tamil culture, Christian heritage, Folk arts", festivals: "Aadi Festival, Christmas, Pongal" },
  "Vellore": { foods: "Biryani, Roti, Samosa", places: "Vellore Fort, Jalakandeswarar Temple, Christian Medical College", products: "Leather, Plywood, Handicrafts", culture: "Military and religious blend, Folk arts", festivals: "Pongal, Vinayaka Chaturthi, Fort festivals" },
  "Kanchipuram": { foods: "Kanchipuram Idli, Sambar, Sundal", places: "Kailasanathar Temple, Ekambareswarar Temple, Silk weavers district", products: "Kanchipuram Silk Sarees, Temple jewels, Handicrafts", culture: "Temple town, Religious heritage, Folk arts", festivals: "Brahmotsavam, Shivaratri, Pongal" },
  "Tiruvannamalai": { foods: "Pongal, Murukku, Sundal", places: "Arunachaleswarar Temple, Girivalam path, Annamalai hill", products: "Town handicrafts, Hill products, Souvenirs", culture: "Saiva Siddhanta, Spiritual gatherings, Folk arts", festivals: "Karthigai Deepam, Pongal, Girivalam" },
  "Pudukkottai": { foods: "Idli-Sambar, Murukku, Local sweets", places: "Pudukkottai Palace, Archaeological sites, Temples", products: "Stone crafts, Agrarian products, Handicrafts", culture: "Heritage kingdom legacy, Folk art, Temple rituals", festivals: "Pongal, Local temple festivals, Heritage fairs" },
  "Ramanathapuram": { foods: "Mutton Curry, Fish Curry, Idli", places: "Rameswaram, Dhanushkodi, Temple town", products: "Salt, Fishing, Cashew", culture: "Maritime heritage, Spiritual travel, Coastal arts", festivals: "Ramzan, Pongal, Temple festivals" },
  "Cuddalore": { foods: "Crab Curry, Sambar, Idli", places: "Silver Beach, Fort St. David, Pataleeswarar Temple", products: "Salt, Cashews, Fishing", culture: "Coastal Tamil mix, Folk arts, Rural festivals", festivals: "Pongal, Mariamman Festival, Beach fairs" },
  "Villupuram": { foods: "Rasam, Parotta, Local snacks", places: "Gingee Fort, Auroville, Punch Mahals", products: "Handloom, Agriculture, Crafts", culture: "Folk traditions, Rural heritage, Temple arts", festivals: "Pongal, Mariamman Festival, Fort festivals" },
  "Kallakurichi": { foods: "Idli, Murukku, Local sweets", places: "Gingee Fort area, Sand hills, Rural temples", products: "Agriculture, Handicrafts, Pottery", culture: "Rural folk arts, Temple rituals, Village festivals", festivals: "Pongal, Mariamman Festival, Rural fairs" },
  "Ranipet": { foods: "Biryani, Idiyappam, Ragi", places: "Temple clusters, Industrial zones, Urban markets", products: "Leather, Engineering goods, Handicrafts", culture: "Kongu Tamil culture, Industrial heritage, Folk arts", festivals: "Pongal, Deepavali, Temple festivals" },
  "Tirupattur": { foods: "Murukku, Idli, Local dishes", places: "Hills, Temple areas, Small towns", products: "Agriculture, Handicrafts, Textiles", culture: "Kongu rural traditions, Folk arts, Temple rituals", festivals: "Pongal, Temple festivals, Local fairs" },
  "Nilgiris": { foods: "Tea snacks, Toda delicacies, Appam", places: "Ooty, Coonoor, Kotagiri", products: "Tea, Eucalyptus, Hill handicrafts", culture: "Tribal Toda culture, Colonial hill-station heritage, Festivals", festivals: "Summer tourism season, Flower shows, Local fairs" },
  "Kanyakumari": { foods: "Fish Curry, Meen Kuzhambu, Tapioca", places: "Vivekananda Rock, Kanyakumari Beach, Sunrise point", products: "Pearl, Handicrafts, Fisheries", culture: "Coastal Tamil-Kerala mix, Maritime arts, Temple rituals", festivals: "Pongal, Onam overlap, Temple celebrations" },
  "Theni": { foods: "Milagai Podi, Idli, Banana", places: "Kumbakkarai Falls, Suruli Hills, Meadows", products: "Cardamom, Tea, Vegetables", culture: "Rural traditions, Hill culture, Folk arts", festivals: "Pongal, Mariamman Festival, Local fairs" },
  "Sivaganga": { foods: "Sivaganga Mutton Curry, Idli, Rasam", places: "Raghunatha Palace, Temple towns, Lakes", products: "Handloom, Agriculture, Rice", culture: "Maruthu Pandiyar heritage, Temple arts, Folk dances", festivals: "Pongal, Temple festivals, Local fairs" },
  "Perambalur": { foods: "Idli, Dosai, Milagai Podi", places: "Ariyalur hills, Temples, Lakes", products: "Cement, Agriculture, Handicrafts", culture: "Rural traditions, Temple heritage, Folk arts", festivals: "Pongal, Temple festivals, Harvest fairs" },
  "Ariyalur": { foods: "Idli, Dosai, Sweet Pongal", places: "Chola temples, Fossil sites, River banks", products: "Limestone, Cement, Handicrafts", culture: "Chola heritage, Folk arts, Temple rituals", festivals: "Pongal, Temple festivals, Local fairs" },
  "Chengalpattu": { foods: "Idli, Sambar, Vada", places: "Mahabalipuram nearby, Temples, Coastal areas", products: "Salt, Fisheries, Handicrafts", culture: "Coastal Tamil culture, Temple arts, Folk dances", festivals: "Pongal, Temple festivals, Local fairs" },
  "Tenkasi": { foods: "Dosai, Idli, Local snacks", places: "Courtallam Falls, Western Ghats, Temples", products: "Agriculture, Handicrafts, Forest products", culture: "Western Ghats tribal culture, Folk arts, Temple rituals", festivals: "Pongal, Temple festivals, Local fairs" },
  "Tiruvallur": { foods: "Idli, Sambar, Vada", places: "Pulicat Lake, Temples, Forts", products: "Agriculture, Salt, Handicrafts", culture: "Coastal folk traditions, Temple arts, Rural culture", festivals: "Pongal, Temple festivals, Local fairs" }
};

// All district elements select panrathu
const districtElements = document.querySelectorAll('.district');

// Click event
districtElements.forEach(district => {
  district.addEventListener('click', () => {
    const name = district.dataset.name;
    const data = districtData[name];

    if (data) {
      document.getElementById('district-name').textContent = name;
      document.getElementById('foods').textContent = "Famous Foods: " + data.foods;
      document.getElementById('places').textContent = "Famous Places: " + data.places;
      document.getElementById('products').textContent = "Products: " + data.products;
      document.getElementById('culture').textContent = "Culture: " + data.culture;
      document.getElementById('festivals').textContent = "Festivals: " + data.festivals;
    }
  });
});

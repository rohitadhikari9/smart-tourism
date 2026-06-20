/**
 * Static GeoJSON Fallback Data
 * Provides local javascript objects for all layers to guarantee functionality
 * even when run under file:// protocol (double-clicking index.html) or under subfolder server roots.
 */

window.StaticGeoJSONData = {
  province_boundary: {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "name": "Gandaki Province",
          "capital": "Pokhara",
          "country": "Nepal",
          "description": "Province No. 4 of Nepal, renowned for its tourism, lakes, and the Annapurna range."
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [83.40, 28.70],
              [83.80, 28.85],
              [84.40, 28.75],
              [84.70, 28.40],
              [84.55, 27.90],
              [84.10, 27.75],
              [83.50, 27.85],
              [83.30, 28.20],
              [83.40, 28.70]
            ]
          ]
        }
      }
    ]
  },
  district_boundary: {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "name": "Kaski District",
          "headquarters": "Pokhara",
          "province": "Gandaki Province",
          "description": "District in Gandaki Province, key hub for mountain trekking and tourism in central Nepal."
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [83.75, 28.45],
              [84.10, 28.50],
              [84.20, 28.25],
              [84.15, 28.05],
              [83.80, 28.00],
              [83.70, 28.15],
              [83.75, 28.45]
            ]
          ]
        }
      }
    ]
  },
  local_boundary: {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "name": "Pokhara Metropolitan City",
          "district": "Kaski",
          "province": "Gandaki",
          "type": "Metropolitan City",
          "description": "Nepal's tourism capital, situated on the banks of Phewa Lake with stunning vistas of the Annapurna range."
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [83.88, 28.26],
              [84.05, 28.27],
              [84.14, 28.20],
              [84.12, 28.12],
              [83.98, 28.14],
              [83.91, 28.16],
              [83.87, 28.22],
              [83.88, 28.26]
            ]
          ]
        }
      }
    ]
  },
  tourist_places: {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_1",
          "name": "Phewa Lake",
          "category": "Tourist Places",
          "description": "A beautiful freshwater lake in Pokhara, famous for boating and stunning reflections of Mount Machhapuchhre.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Boating, Cafes, Lakeside hotels, Currency exchanges"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9450, 28.2130]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_2",
          "name": "Begnas Lake",
          "category": "Tourist Places",
          "description": "A serene and quiet freshwater lake, ideal for boating, fishing, and peaceful nature walks away from the crowds.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1578593139888-39622e2077ef?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Boating, Local fish restaurants, Resorts, Hiking trails"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [84.0950, 28.1750]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_3",
          "name": "Rupa Lake",
          "category": "Tourist Places",
          "description": "A tranquil lake separated from Begnas Lake by a forested ridge, famous for traditional cage aquaculture.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Fishery tours, Boating, Scenic viewpoints"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [84.1130, 28.1480]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_4",
          "name": "Devi's Fall",
          "category": "Tourist Places",
          "description": "An extraordinary waterfall that cascades into a deep, narrow canal and tunnels into Gupteshwor Cave underground.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Souvenir markets, Parking, Restrooms, Garden"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9572, 28.1895]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_5",
          "name": "Gupteshwor Cave",
          "category": "Tourist Places",
          "description": "A sacred and geological cave opposite Devi's Fall, housing a natural stone shrine dedicated to Lord Shiva.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1618083707368-b3823daa2726?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Locker rooms, Ticket counters, Souvenir shops"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9560, 28.1888]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_6",
          "name": "Mahendra Cave",
          "category": "Tourist Places",
          "description": "A large limestone cave famous for its natural stalactites and stalagmites, named after King Mahendra Bir Bikram Shah.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Visitor center, Gardens, Restrooms, Parking"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9822, 28.2713]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_7",
          "name": "World Peace Pagoda",
          "category": "Tourist Places",
          "description": "A massive white Buddhist stupa built by Nipponzan Myohoji on Anadu Hill, offering panoramic views of Pokhara and the Himalayas.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Cafes, Viewing platforms, Souvenir stalls, Toilets"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9463, 28.2005]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_8",
          "name": "Sarangkot",
          "category": "Tourist Places",
          "description": "The premier hilltop viewpoint for sunrise, sunset, and world-class paragliding adventures over the lake valley.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1582298538104-fe2e74c27f59?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Paragliding launches, Tea shops, Guest houses, Cable car station"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9506, 28.2439]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_9",
          "name": "Bindhyabasini Temple",
          "category": "Tourist Places",
          "description": "One of the oldest temples in Pokhara, dedicated to Goddess Bindhyabasini, a guardian deity of the valley.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Old Bazaar, Puja item vendors, Restrooms, Parking"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9782, 28.2307]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_10",
          "name": "Seti Gorge",
          "category": "Tourist Places",
          "description": "A deep and narrow river canyon where the turbulent, white Seti River runs carved through the city center.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Viewing bridge, Seti River Park, Cafeteria"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9880, 28.2250]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_11",
          "name": "International Mountain Museum",
          "category": "Tourist Places",
          "description": "A world-class museum documenting mountaineering history, geological exhibits, and the rich culture of Himalayan tribes.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Research library, Gift shop, Cafe, Climbing wall, Parking"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9818, 28.1893]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_12",
          "name": "Tal Barahi Temple",
          "category": "Tourist Places",
          "description": "A unique double-roofed Hindu pagoda temple dedicated to Goddess Durga, situated on a small island in Phewa Lake.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Boat pier, Lifejacket stands, Surrounding cafes"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9498, 28.2091]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "tourist_13",
          "name": "Pumdikot Shiva Statue",
          "category": "Tourist Places",
          "description": "A colossal 51-foot tall Shiva statue perched on Pumdikot Hill, featuring 108 shivalingas and sweeping mountain views.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Hilltop cafes, Parking, Viewpoints, Puja stalls"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9262, 28.1770]
        }
      }
    ]
  },
  heritage_sites: {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "id": "heritage_1",
          "name": "Tal Barahi Temple",
          "category": "Heritage Sites",
          "description": "An iconic two-tiered Hindu pagoda-style temple dedicated to Goddess Durga, located on an island in Phewa Lake.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Boat services, Restrooms, Lakeside cafes"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9498, 28.2091]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "heritage_2",
          "name": "Bindhyabasini Temple",
          "category": "Heritage Sites",
          "description": "Perched on a hilltop in the old bazaar, it is one of the oldest Hindu temples in Pokhara, dedicated to Goddess Bhagwati.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Flower stalls, Restrooms, Handicraft shops, Parking"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9782, 28.2307]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "heritage_3",
          "name": "World Peace Pagoda",
          "category": "Heritage Sites",
          "description": "A magnificent Buddhist peace monument built by Japanese monks to promote harmony and global peace, offering breathtaking vistas.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Scenic viewpoints, Cafes, Parking, Restrooms"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9463, 28.2005]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "heritage_4",
          "name": "Gupteshwor Mahadev Cave",
          "category": "Heritage Sites",
          "description": "A holy cave containing a natural stalagmite Shiva Lingam, with a dramatic passage leading behind the waterfall of Devi's Fall.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1618083707368-b3823daa2726?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Ticket sales, Guide services, Restrooms, Parking"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9560, 28.1888]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "heritage_5",
          "name": "Matepani Gumba (Monastery)",
          "category": "Heritage Sites",
          "description": "A beautiful Tibetan Buddhist monastery situated on a hill in eastern Pokhara, adorned with magnificent paintings and a giant Buddha statue.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Gardens, Meditation hall, Restrooms, Parking"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [84.0090, 28.2255]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "heritage_6",
          "name": "Jangchub Choeling Monastery",
          "category": "Heritage Sites",
          "description": "Located in the Tashi Palkhel Tibetan settlement in Hemja, this monastery is a key center for Buddhist philosophy and spiritual life.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Tibetan handicraft market, Cafe, Parking, Restrooms"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9580, 28.2325]
        }
      }
    ]
  },
  hotels: {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "id": "hotel_1",
          "name": "Temple Tree Resort & Spa",
          "category": "Hotels",
          "description": "Boutique resort with traditional Nepalese architecture, offering luxury rooms, spa, and pool.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Lakeside shopping, ATMs, Restaurants"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9575, 28.2115]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "hotel_2",
          "name": "Hotel Barahi",
          "category": "Hotels",
          "description": "Premium hotel located in Lakeside Pokhara, featuring a large pool, cultural dance performances, and multiple dining options.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Lakeside Walking Street, Boat dock, Coffee shops"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9560, 28.2098]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "hotel_3",
          "name": "Waterfront Resort by KGH",
          "category": "Hotels",
          "description": "A beautiful resort right on the edges of Phewa Lake, offering stunning sunrise and sunset views.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Paragliding landing site, Boating, Lakefront walk"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9455, 28.2195]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "hotel_4",
          "name": "Hotel Pokhara Grande",
          "category": "Hotels",
          "description": "5-star luxury hotel in Pardi, featuring state-of-the-art facilities, fine dining, spa, and fitness center.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Airport, Shopping complexes, Banks"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9715, 28.1965]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "hotel_5",
          "name": "Fishtail Lodge",
          "category": "Hotels",
          "description": "A unique lodge accessible only by a shuttle pontoon boat across Phewa Lake, offering absolute tranquility and mountain views.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Tal Barahi boat station, Lakeside central bazaar"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9525, 28.2085]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "hotel_6",
          "name": "Rupakot Resort",
          "category": "Hotels",
          "description": "A luxury resort perched on a hill above Rupa and Begnas lakes, offering panoramic views of both lakes and the Annapurnas.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Begnas Lake trail, Mountain viewpoints, Organic farm"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [84.1250, 28.1560]
        }
      }
    ]
  },
  restaurants: {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "id": "restaurant_1",
          "name": "Moondance Restaurant",
          "category": "Restaurants",
          "description": "One of Lakeside's oldest and most famous dining spots, renowned for its woodfired pizzas, steaks, and cozy fireplace.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Bars, Shops, ATM"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9570, 28.2105]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "restaurant_2",
          "name": "Fresh Elements Restaurant",
          "category": "Restaurants",
          "description": "Modern European restaurant serving fresh organic salads, gourmet pizzas, and fresh pasta in a stylish garden courtyard.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Shopping, Bookstores, Hotels"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9582, 28.2120]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "restaurant_3",
          "name": "Busy Bee Cafe",
          "category": "Restaurants",
          "description": "A lively restaurant and bar with live band performances every night, serving international pub food and drinks.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Live music venues, Clubbing, Taxis"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9565, 28.2100]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "restaurant_4",
          "name": "By The Way",
          "category": "Restaurants",
          "description": "Modern fusion lakefront restaurant serving cocktails, mocktails, continental dishes, and local Nepalese platters.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Boat station, Lake Walk, Souvenirs"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9555, 28.2090]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "restaurant_5",
          "name": "Olive Cafe",
          "category": "Restaurants",
          "description": "Cozy cafe serving excellent breakfast, freshly brewed organic coffee, sandwiches, and bakery items.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=400&q=80",
          "nearby_facilities": "Hotels, Bookshops, ATM"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [83.9578, 28.2110]
        }
      }
    ]
  },
  trekking_sites: {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "id": "trek_1",
          "name": "Sarangkot-Naudanda Trek",
          "category": "Trekking Sites",
          "description": "An easy, scenic ridge trail starting from Sarangkot viewpoint and winding through Kaskikot village to Naudanda. Offers breathtaking views of the Annapurnas and Phewa Lake.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=400&q=80",
          "difficulty": "Easy to Moderate",
          "distance_km": 9.5,
          "duration": "3-4 hours"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [83.9506, 28.2439],
            [83.9410, 28.2460],
            [83.9280, 28.2485],
            [83.9150, 28.2520],
            [83.9010, 28.2540],
            [83.8820, 28.2580]
          ]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "trek_2",
          "name": "Kahun Danda Trail",
          "category": "Trekking Sites",
          "description": "A short, rewarding climb to the top of Kahun Danda (1,444m), featuring a historic watchtower and stunning panoramic vistas of the Pokhara Valley and mountains.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=400&q=80",
          "difficulty": "Moderate",
          "distance_km": 5.2,
          "duration": "2-3 hours"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [83.9980, 28.2320],
            [84.0040, 28.2350],
            [84.0110, 28.2380],
            [84.0160, 28.2410],
            [84.0200, 28.2430]
          ]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "trek_3",
          "name": "Peace Pagoda Forest Loop",
          "category": "Trekking Sites",
          "description": "A beautiful forested hiking trail that climbs from Damside up Anadu Hill to the World Peace Pagoda, then descends through lush woodland to the Phewa lake shore.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=400&q=80",
          "difficulty": "Easy to Moderate",
          "distance_km": 4.8,
          "duration": "2 hours"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [83.9600, 28.2000],
            [83.9550, 28.1990],
            [83.9490, 28.1995],
            [83.9463, 28.2005],
            [83.9445, 28.2030],
            [83.9440, 28.2050]
          ]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "id": "trek_4",
          "name": "Begnas Rupa Ridge Trail",
          "category": "Trekking Sites",
          "description": "A delightful ridge-top hiking trail that runs between Begnas Lake and Rupa Lake. Passing through Sundaridanda and Pachabhaiya, this is a segment of the legendary Royal Trek.",
          "district": "Kaski",
          "province": "Gandaki",
          "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80",
          "difficulty": "Easy",
          "distance_km": 6.0,
          "duration": "2 hours"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [84.0880, 28.1760],
            [84.0950, 28.1710],
            [84.1030, 28.1630],
            [84.1120, 28.1570]
          ]
        }
      }
    ]
  }
};

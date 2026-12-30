import { travelMap } from './travelMap';
import type { TopicContent } from './topics';

/** English content for the Plaza Sotomayor topic pages. Mirrors topics.es.ts 1:1. */
export const topicsEn: Record<string, TopicContent> = {
  'travel-map': travelMap('en', {
    "h1": "Valparaíso route map from Plaza Sotomayor",
    "title": "Valparaíso travel map | 5 routes from Plaza Sotomayor",
    "description": "Choose a hill walk, forest trail, coastal train, family harbour stroll or vineyard tour. Compare travel times and bookings from Plaza Sotomayor.",
    "lead": "An hour before lunch or a whole morning free? Follow a family treasure hunt to the pier, head uphill for Chilean paintings or take the train along the bay. Save the woodland and vineyards for separate outings.",
    "answer": "Pick one line. Estimates include waiting time and the return to the square. Follow posted diversions around works. The garden and winery dots show visit order. The sketch is not to scale.",
    "themes": [
      "Heritage",
      "Forest",
      "Coast",
      "Family",
      "Vineyard"
    ],
    "routes": [
      [
        "1 · Art on Cerro Alegre · 2–3 h",
        "For a harbour view you can look for again in a painting. Check museum hours before going up. If the funicular stops running, take a taxi to the promenade.",
        "Morning · Walk 5–10 min from the square via Plaza Justicia. Allow 10–20 min to queue and ride up. Bring small change for the fare.",
        "Midmorning · Walk 2 min from the upper station. Spend 15–25 min tracing the piers from the free public lookout.",
        "Before lunch · Walk 1–3 min along the promenade. Give the ticketed galleries 45–60 min. Check opening times and prices or admire the façade and ride El Peral down."
      ],
      [
        "2 · Viña del Mar botanical garden trail · 4–5 h",
        "For a shaded walk. Check garden access and admission before booking a car. One garden ticket covers the walk. Arrange pickup at the gate.",
        "Early morning · Allow 35–60 min by car to Camino El Olivar 305 and 10–15 min to enter and find F on the garden map.",
        "Morning · Follow the woodland footpath markers for 25–40 min. Pause under the palms for 10 min.",
        "Before noon · Walk another 5–10 min. Spend 20–30 min watching reflections on the water. The gate is 1.19 km away. Retrace the path in 30–45 min and allow an hour for the drive back."
      ],
      [
        "3 · From pier to fishing cove · 2–3 h",
        "For a look at two sides of a working waterfront. Stay on land and skip the boat booking. Check rail service and payment options before leaving.",
        "Morning · Walk 5–10 min from the square. Watch launches for 15–20 min from the free public area.",
        "Midmorning · Walk 5–10 min to the station. Allow 10–20 min to find the Limache platform and pay your fare.",
        "Before lunch · Budget 20–35 min to wait, ride to Portales and walk to the cove. Spend 35–50 min on the free public waterfront clear of unloading crews. Allow 45 min back by rail and on foot."
      ],
      [
        "4 · Three things for children to spot · 60–90 min",
        "For little legs, with no hillside stairs. All three outdoor stops are free without booking. Play from the pavement if barriers are up.",
        "Early morning · Walk 2–5 min across the square towards the building. Spend 10 min matching pairs of windows from outside.",
        "Morning · Take the marked crossing in 3–8 min. Spend 10–15 min looking for Prat from the perimeter.",
        "Before lunch · Walk 5–10 min towards the sea. Count boat colours from behind the barrier for 15–20 min. Walk 5–10 min back to the square."
      ],
      [
        "5 · Casablanca countryside at Casas del Bosque · 3–4 h",
        "For adults curious about farming in the valley. Book the Mirador Premium tour and bring a vehicle with a sober driver. The guide sets the pace for all three stops on this paid tour of about 60 min.",
        "Morning · Allow 45–65 min by car via Route 68 and arrive 15 min early. Expect about 15 min walking between vine rows with your guide.",
        "During the same slot · Walk about 5 min with the group and spend around 10 min looking at the barrels.",
        "End of tour · Allow 5–10 min in your vehicle on a dirt road and about 20 min for the view and tasting. Drive back to the square in 45–65 min."
      ]
    ],
    "tips": [
      "Before you go",
      "In summer walk early and bring water. On wet winter days try the galleries and avoid slick steps. Secure the winery time slot before paying for transport.",
      "Check passport and visa rules for your nationality. Save insurance details, tickets and maps offline. Bring a card, small Chilean peso notes, a C/L adapter and mobile data. Ask whether the bill includes a suggested tip.",
      "Pocket your phone at crossings and respect port restrictions. Police 133 · Maritime emergencies 137."
    ],
    "faq": [
      {
        "q": "Is an hour enough at the square?",
        "a": "Yes. Spend ten minutes on each family game and skip the pier if detours slow you down."
      },
      {
        "q": "Can I go without a car?",
        "a": "Yes for routes 1, 3 and 4. Arrange a return transfer for the garden. The Mirador tour requires a vehicle on the estate."
      },
      {
        "q": "What if boats stop sailing?",
        "a": "Follow the coast by train. Start at Estación Puerto if the pier closes."
      },
      {
        "q": "Can I combine the garden and vineyard?",
        "a": "Give each its own morning. Walking back from the lagoon could cost you your Casablanca booking."
      }
    ],
    "labels": [
      "Schematic map",
      "Public transport",
      "With children",
      "Safety"
    ]
  }),
  // ── A · Location & getting there ─────────────────────────────────────────
  ubicacion: {
    key: 'ubicacion',
    kicker: 'Location',
    h1: 'Where Plaza Sotomayor is',
    title: 'Plaza Sotomayor location, Valparaíso: address, map and coordinates',
    description:
      'Where Plaza Sotomayor is in Valparaíso: address, coordinates, map and how to place it on the city map, opposite Muelle Prat and the Barrio Puerto.',
    lead: 'The square occupies the coastal flatland of the bay, opposite Muelle Prat, in the heart of the Barrio Puerto of Valparaíso.',
    answer:
      'Plaza Sotomayor is in Sotomayor, Valparaíso, Región de Valparaíso, Chile, opposite Muelle Prat. Approximate coordinates: −33.0385622, −71.6287555.',
    sections: [
      {
        h2: 'Address and coordinates',
        paragraphs: [
          'The published address for the square is <strong>Sotomayor, Valparaíso, Chile</strong>. It is in the so-called "plan" of the city, the low, flat strip between the foot of the hills and the port edge.',
          'The reference coordinates are <strong>−33.0385622, −71.6287555</strong> (latitude, longitude). The Google Maps Plus code for the place is X96C+HF.',
          'The Plus code <strong>X96C+HF</strong> lets you pinpoint the exact spot in Google Maps and in other apps that support it. Because the postal address of the square is generic, relying on the coordinates or on the central monument helps you avoid confusing it with other squares in the city. In practice, it is enough to search for \'Plaza Sotomayor, Valparaíso\' in the map app and check that the point falls opposite the pier. When addresses are generic, verifying the location before setting off saves detours.'
        ]
      },
      {
        h2: 'How to place it on the plan',
        paragraphs: [
          'The square faces the sea on the Muelle Prat side and closes its opposite side with the old Intendencia, today the headquarters of the Armada de Chile. Around it spread the Barrio Puerto, the Estación Puerto and the access to the lifts that climb to the Cerros Alegre and Concepción.',
          'Within a few metres the square, the station and the pier are linked, so it is easy to orient yourself: the bay marks the north of your route and the hills are at the back of the port front.',
          'Another way to orient yourself is to treat the <strong>central monument</strong> as a reference: the square is laid out around it, with the sea towards Muelle Prat and the façade of the old Intendencia on the opposite side. The signs in the port sector help you find your bearings if you arrive along the axis of the Barrio Puerto. The square also serves as a reference for the rest of the neighbourhood: to the north lie the pier and the bay, and to the south the streets leading up to the hills. Getting your bearings here first makes it easier to move around the plan afterwards.'
        ]
      }
    ],
    faq: [
      {
        q: 'What is the address of Plaza Sotomayor?',
        a: 'Sotomayor, Valparaíso, Región de Valparaíso, Chile. It is on the plan of the city, opposite Muelle Prat.'
      },
      {
        q: 'What are the coordinates of Plaza Sotomayor?',
        a: 'Approximately −33.0385622 latitude and −71.6287555 longitude. You can open the place listing in Google Maps to see them in detail.'
      },
      {
        q: 'Is the square in the centre of Valparaíso?',
        a: 'It is on the plan of the Barrio Puerto, the historic civic and port core of the city, not in the hills. It is a common starting point for exploring Valparaíso.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Getting there' },
      { key: 'transporte-publico', label: 'Public transport' },
      { key: 'muelle-prat', label: 'Muelle Prat' }
    ],
    heroPhoto: 0,
    showMap: true
  },

  'desde-terminal-buses': {
    key: 'desde-terminal-buses',
    kicker: 'Arrival',
    h1: 'How to get there from the bus terminal',
    title: 'From the Valparaíso bus terminal to Plaza Sotomayor',
    description:
      'How to go from the Valparaíso bus terminal to Plaza Sotomayor: estimated times by taxi, urban transport options and tips for the journey.',
    lead: 'If you arrive by intercity bus, the square is a short trip from the terminal. These are the usual options.',
    answer:
      'From the Valparaíso bus terminal, Chile Travel estimates about 10 to 15 minutes by taxi or car to the square, depending on traffic. You can also combine urban transport or walk through the plan.',
    sections: [
      {
        h2: 'By taxi or car',
        paragraphs: [
          'The journey between the bus terminal and Plaza Sotomayor is short within the plan of the city. Chile Travel estimates approximately <strong>10 to 15 minutes</strong> by taxi or private car, an indicative range that depends on traffic and ongoing works.',
          'No specific fare has been verified: it is worth asking the price before getting in or using an app.',
          'Depending on the time of day, the journey between the terminal and the plan may cross avenues with heavier traffic. If you are travelling with luggage, asking the driver to drop you on the side of the square you prefer — by the monument or by the pier — shortens the distance you cover on foot. The ten to fifteen minute range corresponds to a journey with light traffic; at peak times it can run longer. If your luggage is heavy or the group is large, it is worth allowing extra margin before fixing an arrival time.'
        ]
      },
      {
        h2: 'By urban transport',
        paragraphs: [
          'Urban buses and trolleybuses run through the plan of Valparaíso and connect the terminal area with the axis of the Barrio Puerto. The <strong>Estación Puerto</strong>, next to the square, is part of the Valparaíso–Limache commuter train.',
          'If you travel with luggage, check the distance between the stop and the square before deciding; the pavements and slopes of the plan are not always comfortable with suitcases.',
          'The network of the plan links the terminal area with the axis of the port, so it is enough to identify the stop closest to the square before getting on. As routes can change, it is worth confirming the destination at the stop or with the driver. It is worth checking whether the stop closest to the square lies in the same direction of travel, so as not to cross the port axis with suitcases. If in doubt, the train to Estación Puerto is usually a more direct alternative.'
        ]
      }
    ],
    faq: [
      {
        q: 'How long does it take from the bus terminal to Plaza Sotomayor?',
        a: 'Chile Travel estimates about 10 to 15 minutes by taxi or private car, depending on traffic. By urban transport the time depends on the route and the stops.'
      },
      {
        q: 'Can you walk from the terminal?',
        a: 'It is possible to cover the plan on foot, but the distance and luggage matter. If you carry suitcases or the day is rainy, a taxi or urban transport is usually more comfortable.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Getting there' },
      { key: 'transporte-publico', label: 'Public transport' },
      { key: 'ubicacion', label: 'Location' }
    ],
    heroPhoto: 3
  },

  'desde-santiago': {
    key: 'desde-santiago',
    kicker: 'Arrival',
    h1: 'How to get there from Santiago',
    title: 'From Santiago to Plaza Sotomayor, Valparaíso: route and options',
    description:
      'How to get from Santiago to Plaza Sotomayor in Valparaíso: distance via Ruta 68, intercity bus, transfer and private car, with tips for the final stretch.',
    lead: 'Valparaíso is about 120 km from Santiago via Ruta 68. The square is on the plan, opposite the port.',
    answer:
      'Valparaíso is about 120 km from Santiago via Ruta 68. You can get there by intercity bus, transfer or private car; from the bus station, the port plan is a few minutes away.',
    sections: [
      {
        h2: 'Distance and route',
        paragraphs: [
          'The Santiago–Valparaíso journey is usually made via <strong>Ruta 68</strong>, with a distance close to <strong>120 km</strong> plus the final stretch to the plan of the city.',
          'Times vary with traffic and departure time. At weekends and during holiday periods the route can become congested, especially on the way out of Santiago.',
          'The final stretch through the plan is usually the slowest part of the journey, because of urban traffic. Setting off outside the peak hours brings the trip closer to the estimated time and makes arrival in the city easier. The distance of about 120 km is measured only as far as the entrance to the city; the urban stretch to the plan adds further time. That is why it is worth allowing some slack if you need to arrive at a particular hour.'
        ]
      },
      {
        h2: 'Intercity bus, transfer or car',
        paragraphs: [
          'The <strong>intercity bus</strong> arrives at the Valparaíso bus terminal; from there the trip to the square is short. <strong>Transfer services</strong> and the <strong>private car</strong> let you drop off your luggage and reach the port area directly.',
          'If you drive, bear in mind that the plan has narrow streets and limited parking, and check the accesses for works before setting off.',
          'The intercity bus is usually the cheapest option and means you do not have to drive, although it depends on the frequency and on the terminal of arrival. A private car offers flexibility, as long as you sort out parking on a plan of narrow streets. Whichever means you choose, the last stretch always ends on the plan, where speed drops because of traffic and narrow streets. Bearing that in mind helps you choose your departure time from Santiago.'
        ]
      }
    ],
    faq: [
      {
        q: 'How many kilometres is Valparaíso from Santiago?',
        a: 'Approximately 120 km via Ruta 68, plus the final stretch to the plan of the city.'
      },
      {
        q: 'How do you get from Santiago to Plaza Sotomayor without a car?',
        a: 'By intercity bus to the Valparaíso terminal and, from there, taxi or urban transport to the square. There are also transfer services.'
      }
    ],
    related: [
      { key: 'desde-terminal-buses', label: 'From the bus terminal' },
      { key: 'como-llegar', label: 'Getting there' },
      { key: 'estacionamiento', label: 'Parking' }
    ],
    heroPhoto: 0
  },

  'transporte-publico': {
    key: 'transporte-publico',
    kicker: 'Getting around',
    h1: 'How to get there by public transport',
    title: 'Public transport to Plaza Sotomayor: metro, buses and trolleybus',
    description:
      'How to get to Plaza Sotomayor by public transport: Estación Puerto (Valparaíso–Limache train), urban buses and trolleybus, and how to come down from the hills.',
    lead: 'The square has a train station a few steps away and urban bus and trolleybus connections throughout the plan.',
    answer:
      'The most direct way is the Estación Puerto, which is in the immediate area of the square and is part of the Valparaíso–Limache commuter train (Merval). Urban buses and the trolleybus also arrive through the plan.',
    sections: [
      {
        h2: 'Commuter train and Estación Puerto',
        paragraphs: [
          'The <strong>Estación Puerto</strong> is in the immediate surroundings of the square, within the Valparaíso–Limache commuter train system, known locally as Metro Valparaíso or Merval. It is one of the most direct arrivals for getting around the plan.',
          'Check the current timetables and service conditions before relying on this mode, especially on public holidays.',
          'The Estación Puerto serves as the urban head of the commuter train that climbs into the interior of the region. When you get off, the monument and the port front are just a few metres away, which simplifies your first contact with the plan. It is worth treating the station as a reference point: from it, the square, the pier and the neighbourhood are all a short distance away. If the service is interrupted, the urban buses of the plan are the immediate alternative.'
        ]
      },
      {
        h2: 'Urban buses and trolleybus',
        paragraphs: [
          'Various <strong>urban buses</strong> run through the plan and the axis of the Barrio Puerto. The <strong>trolleybus</strong> of Valparaíso is part of the city\'s historic transport landscape and also runs through the area.',
          'Routes and stops can change; confirm the route at the time of travelling.',
          'The trolleybus, because of its age and its route, is also a recognisable feature of transport in the port city. To move between the square and other points of the plan, it is enough to find the stops on the port axis and confirm the direction of travel. Travelling through the plan by public transport lets you watch the urban landscape itself, with the port and the hills as a backdrop. For short journeys, however, walking is often just as quick.'
        ]
      },
      {
        h2: 'Coming down from the hills',
        paragraphs: [
          'From the Cerros Alegre and Concepción you can use lifts such as the <strong>Ascensor El Peral</strong> or the Ascensor Concepción and continue on foot through the Barrio Puerto to the square.',
          'The operation of each lift and a step-free route are not guaranteed: check the service status before going up.',
          'Coming down from the hills on foot is possible along several streets and stairways of the Barrio Puerto, but it calls for care because of the gradients and the uneven ground. Alternating the lift and walking, depending on the state of the service, helps you adjust the route. If you come down on foot, it is worth choosing streets with a gentler slope and avoiding stairways when carrying bags or walking with children. In every case, the final stretch leads down to the plan, next to the square.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is there a metro or train near Plaza Sotomayor?',
        a: 'Yes. The Estación Puerto is next to the square and belongs to the Valparaíso–Limache commuter train, known as Merval or Metro Valparaíso.'
      },
      {
        q: 'Can you get there by trolleybus?',
        a: 'The trolleybus runs through the plan of Valparaíso and is part of the city\'s historic transport landscape. Confirm the current route at the time of travelling.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Getting there' },
      { key: 'ascensor-el-peral', label: 'Ascensor El Peral' },
      { key: 'ubicacion', label: 'Location' }
    ],
    heroPhoto: 3
  },

  estacionamiento: {
    key: 'estacionamiento',
    kicker: 'By car',
    h1: 'Parking and arriving by car',
    title: 'Parking at Plaza Sotomayor, Valparaíso: what to consider',
    description:
      'What to consider when arriving by car at Plaza Sotomayor in Valparaíso: parking in the port area, narrow streets and recommendations during the works.',
    lead: 'The plan of Valparaíso has narrow streets and limited parking. If your plan includes the hills, leaving the car and continuing on foot usually simplifies the route.',
    answer:
      'No specific car park, its rates or spaces have been verified in the Plaza Sotomayor area. Ask directly before driving and check the accesses for works.',
    sections: [
      {
        h2: 'Parking in the area',
        paragraphs: [
          'No specific parking operator, nor its prices or space availability, has been verified in the immediate surroundings of the square. It is worth asking on arrival and planning alternatives.',
          'Municipal works announcements describe limited closures of central medians and changes to pedestrian crossings, so the accesses may vary from the usual.',
          'With no confirmed information available, a prudent alternative is to leave the vehicle on the plan and complete the route on foot or by urban transport. Checking the signs and the local restrictions avoids fines and surprises. If you do find a space to park in the area, it is worth checking the conditions of the place before leaving the car. For short visits, the public transport of the plan can prove more practical than hunting for a spot.'
        ]
      },
      {
        h2: 'Driving through the plan',
        paragraphs: [
          'The plan combines narrow streets, bus traffic and slopes towards the hills. If your route includes lifts, viewpoints and hills, leaving the car and continuing on foot is usually simpler.',
          'Comfortable footwear makes a real difference in Valparaíso: there are steep gradients and irregular pavements.',
          'The plan is not designed for cars: there are one-way streets, bus traffic and frequent crossings. Driving slowly and anticipating pedestrian crossings helps both the visitor and the people who live in the area. Walking the plan after leaving the car is usually the most comfortable way to visit the square and the pier. The distances between them are short, so you lose little by not driving within the area.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is there parking next to Plaza Sotomayor?',
        a: 'No specific car park with confirmed rates or spaces has been verified. Ask on arrival and check the restrictions due to works.'
      },
      {
        q: 'Is it worth going by car to the square?',
        a: 'If your plan includes the hills and the lifts, leaving the car and continuing on foot usually simplifies the route, given how narrow the plan is and the slopes.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Getting there' },
      { key: 'desde-santiago', label: 'From Santiago' },
      { key: 'transporte-publico', label: 'Public transport' }
    ],
    heroPhoto: 2
  },

  'horarios-y-entrada': {
    key: 'horarios-y-entrada',
    kicker: 'Before you go',
    h1: 'Opening hours and entry',
    title: 'Opening hours and entry to Plaza Sotomayor: what to know',
    description:
      'Opening hours and entry to Plaza Sotomayor in Valparaíso: the square as a public space, the "24 hours" detail from Maps and the conditions that can limit access.',
    lead: 'The square is an open public space. Access can be limited by works, events or the operation of indoor premises.',
    answer:
      'The square is a public space; no general entry has been found for visiting its exterior. Google Maps showed "24 hours" and 4.5/5 with 19,359 reviews on 29 October 2026, but that does not guarantee access during works or events.',
    sections: [
      {
        h2: 'The square as a public space',
        paragraphs: [
          'Visiting the exterior of Plaza Sotomayor does not require buying a general entry. The prices of advertised tours correspond to separate services, not to an admission fee for the square.',
          'The <strong>crypt</strong> of the monument, the museums and the <strong>boat rides</strong> from Muelle Prat have their own conditions: timetables, fares and availability that are worth confirming separately.',
          'As a public space, the square is shared with the everyday life of the neighbourhood: residents crossing towards the pier, workers of the sector and visitors. That coexistence explains why there is no ticket-office timetable, but rather conditions tied to the activity of the place. Being an open space, it has no turnstiles and no access control in the square itself. A visit is therefore shaped by what is going on there rather than by fixed opening times.'
        ]
      },
      {
        h2: 'What can limit access',
        paragraphs: [
          'Google Maps showed <strong>"24 hours"</strong> as third-party data on 29 October 2026. That detail does not guarantee access during <strong>works</strong>, civic events or naval ceremonies, nor the opening of indoor premises.',
          'The municipality announced a first stage of renovation from 1 November 2026, planned for 150 days, with limited closures of central medians. Check the pedestrian crossings before going.',
          'Before travelling, it is worth checking the official channels of the municipality and of the Armada de Chile, which usually announce works and events in advance. That way you avoid arriving in the middle of a closure or a ceremony that limits access. If your visit depends on a particular venue — the crypt, a museum or a boat ride — it is worth confirming its conditions separately, as they do not follow the same regime as the square.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is entry to Plaza Sotomayor free?',
        a: 'The square is a public space and no general entry has been found for visiting its exterior. Advertised tours are separate services, and the crypt, the museums and the rides have their own conditions.'
      },
      {
        q: 'Is the square open 24 hours?',
        a: 'Google Maps showed "24 hours" as third-party data on 29 October 2026. It does not guarantee access during works, events or ceremonies, nor the opening of indoor premises.'
      }
    ],
    related: [
      { key: 'vale-la-pena', label: 'Is it worth it?' },
      { key: 'consejos-visita', label: 'Visit tips' },
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' }
    ],
    heroPhoto: 1,
    showVisitNotice: true
  },

  accesibilidad: {
    key: 'accesibilidad',
    kicker: 'Accessibility',
    h1: 'Accessibility during your visit',
    title: 'Accessibility at Plaza Sotomayor: what you should know',
    description:
      'Accessibility at Plaza Sotomayor and its surroundings: terrain of the plan, pavements, heritage lifts and practical recommendations for people with reduced mobility.',
    lead: 'The plan of the square is relatively flat, but the surroundings combine irregular pavements, traffic and slopes towards the hills.',
    answer:
      'The square is on the flat plan of Valparaíso, next to the Estación Puerto, which makes general access easy. Bear in mind the irregular pavements, the traffic in the area and the fact that the heritage lifts do not guarantee a step-free route.',
    sections: [
      {
        h2: 'Terrain and surroundings',
        paragraphs: [
          'The square occupies the coastal flatland and its main surface is flat, which helps to move around. However, the streets of the Barrio Puerto combine <strong>irregular pavements</strong>, crossings with traffic and some uneven ground.',
          'The renovation works announced by the municipality may temporarily alter the pedestrian crossings. It is worth checking the state of the accesses before the visit.',
          'For anyone using a wheelchair or a pushchair, the flat ground of the plan allows you to move around with relative comfort, provided you avoid the stretches under works. Checking the state of the accesses on the day helps you choose an itinerary without surprises. The flat stretches also let you use the surroundings of the square as a meeting point and a place to rest. It is worth planning your crossings at the marked points, where the traffic is interrupted.'
        ]
      },
      {
        h2: 'Lifts and hills',
        paragraphs: [
          'The <strong>heritage lifts</strong> that climb to the hills are part of the appeal of Valparaíso, but their operation is not guaranteed and they do not necessarily offer a step-free route up to the viewpoint.',
          'If the visit focuses on the square, the pier and the plan, the route can remain on flat ground; going up to the hills involves slopes and stairs.',
          'If accessibility is the priority, a visit limited to the plan, the monument and the port front gathers the essentials without facing the slopes of the hills. The viewpoints remain an option for those who can take on the gradient. Anyone visiting the area with reduced mobility will find in the square-to-pier axis the easiest stretch, with fewer changes of level. The hills, by contrast, fall outside a route that involves no effort.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is the square accessible for wheelchairs?',
        a: 'The plan of the square is flat and the Estación Puerto is close by, which makes general access easy. The surrounding pavements are irregular and the lifts towards the hills do not guarantee a step-free route.'
      },
      {
        q: 'Can you visit without going up to the hills?',
        a: 'Yes. The square, Muelle Prat and the plan of the Barrio Puerto can be covered on mostly flat ground, with no need to use lifts or climb slopes.'
      }
    ],
    related: [
      { key: 'adultos-mayores', label: 'Older visitors' },
      { key: 'cuanto-tiempo', label: 'How long' },
      { key: 'como-llegar', label: 'Getting there' }
    ],
    heroPhoto: 0
  },

  // ── B · History & heritage ───────────────────────────────────────────────
  'monumento-heroes-iquique': {
    key: 'monumento-heroes-iquique',
    kicker: 'Central landmark',
    h1: 'Monumento a los Héroes de Iquique',
    title: 'Monumento a los Héroes de Iquique in Plaza Sotomayor',
    description:
      'The Monumento a los Héroes de Iquique in Plaza Sotomayor: what it commemorates, its inauguration in 1886, the crypt and its role in the ceremonies of Valparaíso.',
    lead: 'The monument occupies the centre of the square and is the most recognisable urban landmark of Valparaíso.',
    answer:
      'The Monumento a los Héroes de Iquique was inaugurated in 1886 to honour the sailors who fell in the naval battles of Iquique and Punta Gruesa, during the War of the Pacific. Beneath the ensemble there is a commemorative crypt.',
    sections: [
      {
        h2: 'What it commemorates',
        paragraphs: [
          'The monument remembers the sailors who fell in the <strong>naval battles of Iquique and Punta Gruesa</strong>, episodes of the <strong>War of the Pacific</strong>. It was inaugurated in <strong>1886</strong> in the centre of the square.',
          'Chile Travel includes the parenthesis "1879" next to the name of the monument; the Consejo de Monumentos Nacionales dates its erection to 1886. This guide uses 1886 and does not take the tourist parenthesis as the inauguration date.',
          'Beyond its commemorative value, the monument orders the urban space: the square is arranged around its axis and the façades that enclose it dialogue with it. In practice, it is the visual reference point of the whole port front. Stopping to read the ensemble and look at the crypt helps you understand what is commemorated before continuing your walk. The monument thus works as a starting point for interpreting the rest of the square.'
        ]
      },
      {
        h2: 'The crypt and the ceremonies',
        paragraphs: [
          'Beneath the ensemble there is a <strong>commemorative crypt</strong> linked to that naval memory. The monument is a usual setting for civic events and institutional ceremonies of the Armada de Chile.',
          'As it is an active ceremonial space, there may be occasional access restrictions during official events.',
          'The presence of the Armada de Chile in the adjoining building reinforces the institutional character of the ensemble. On notable dates of the naval calendar, the area may draw crowds and temporary access restrictions. Outside the ceremonial dates, the area around the monument returns to the everyday use of the square. That lets you approach calmly and study the ensemble without the restrictions of an official event.'
        ]
      }
    ],
    faq: [
      {
        q: 'When was the Monumento a los Héroes de Iquique inaugurated?',
        a: 'In 1886, according to the Consejo de Monumentos Nacionales. Chile Travel mentions "1879" in a tourist parenthesis, but this guide uses the erection date of 1886.'
      },
      {
        q: 'What is beneath the monument?',
        a: 'A commemorative crypt linked to the sailors of the battles of Iquique and Punta Gruesa. The ensemble is used for civic and naval ceremonies.'
      }
    ],
    related: [
      { key: 'historia', label: 'History of the place' },
      { key: 'arturo-prat', label: 'Arturo Prat' },
      { key: 'glorias-navales', label: 'Navy Day' }
    ],
    heroPhoto: 1
  },

  'arturo-prat': {
    key: 'arturo-prat',
    kicker: 'People',
    h1: 'Arturo Prat and naval memory',
    title: 'Arturo Prat and naval memory in Plaza Sotomayor',
    description:
      'Arturo Prat, the War of the Pacific and the naval memory that surrounds Plaza Sotomayor and its Monumento a los Héroes de Iquique in Valparaíso.',
    lead: 'The figure of Arturo Prat and the naval battles of 1879 explain why this space is a reference point for Chilean maritime memory.',
    answer:
      'Arturo Prat is one of the central figures of Chilean naval memory for his role in the naval battle of Iquique, in 1879, during the War of the Pacific. That memory is what gives meaning to the Monumento a los Héroes de Iquique, in the centre of the square.',
    sections: [
      {
        h2: 'Naval memory and the square',
        paragraphs: [
          'The naval battle of <strong>Iquique</strong>, in <strong>1879</strong>, and the figure of <strong>Arturo Prat</strong> form part of the founding account of the Armada de Chile. The Monumento a los Héroes de Iquique, in the centre of the square, turns that memory into an urban landmark.',
          'The square also took the name of <strong>Rafael Sotomayor Baeza</strong>, minister of War and Navy during the War of the Pacific, reinforcing its link with the country\'s naval history.',
          'The figure of Prat is associated with values of service and sacrifice that the Chilean naval tradition has passed on as part of its identity. That symbolic weight explains his recurring presence in streets, monuments and ceremonies across the country. The square, then, remembers not only a military episode: it also gathers names and symbols from Chile\'s institutional history. That mixture explains why the place still carries weight in the country\'s civic life.'
        ]
      },
      {
        h2: 'What to see in the surroundings',
        paragraphs: [
          'Around the square, the port front and the Barrio Puerto preserve names, buildings and ceremonies linked to that maritime memory. The <strong>Armada de Chile</strong> occupies the old Intendencia, which closes the side opposite the sea.',
          'The name "Prat" reappears on the neighbouring pier and at various points of the city, a sign of how deeply this memory runs through Valparaíso.',
          'The name of Rafael Sotomayor, which gives the square its name, belongs to a minister of War and Navy of the period, so the space combines the memory of the battle with that of the political leadership of the conflict. Tracing those names through the neighbourhood reveals how naval memory is woven into the daily life of Valparaíso. The square is, in that sense, an entry point to that historical reading.'
        ]
      }
    ],
    faq: [
      {
        q: 'Who was Arturo Prat?',
        a: 'One of the central figures of Chilean naval memory, associated with the naval battle of Iquique of 1879, during the War of the Pacific.'
      },
      {
        q: 'Why is naval memory so present in the square?',
        a: 'Because the square houses the Monumento a los Héroes de Iquique and bears the name of Rafael Sotomayor Baeza, minister of War and Navy during the War of the Pacific.'
      }
    ],
    related: [
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' },
      { key: 'glorias-navales', label: 'Navy Day' },
      { key: 'historia', label: 'History of the place' }
    ],
    heroPhoto: 1
  },

  'edificio-armada': {
    key: 'edificio-armada',
    kicker: 'Heritage',
    h1: 'The Armada building',
    title: 'Armada building in Valparaíso: the old Intendencia',
    description:
      'The old Intendencia of Valparaíso, today the headquarters of the Armada de Chile: its architecture, its authorship and its role as the monumental close of Plaza Sotomayor.',
    lead: 'The Armada building, the old Intendencia, closes the hills side of the square with a monumental façade.',
    answer:
      'The building that closes Plaza Sotomayor is the old Intendencia of Valparaíso, today the headquarters of the Armada de Chile. It was designed by Ernesto Urquieta and completed in 1910; it is a protected historic monument.',
    sections: [
      {
        h2: 'Architecture and authorship',
        paragraphs: [
          'The old <strong>Intendencia of Valparaíso</strong> presides over the end of the square opposite the sea. The building, designed by <strong>Ernesto Urquieta</strong>, was completed in <strong>1910</strong>, within the framework of the centenary of the Republic.',
          'Its monumental façade and its colour define one of the most recognisable images of the city, in dialogue with the monument and the port front.',
          'Its position, facing the sea and closing the axis of the square, responds to an urban idea of strong institutional presence. The building reads together with the monument and the port front as part of a single composition. Seeing it from different points of the square shows how the façade changes with the light and the distance. The composition with the monument and the pier becomes clearer as you move back towards the port edge.'
        ]
      },
      {
        h2: 'Heritage and current use',
        paragraphs: [
          'The building figures as a <strong>historic monument</strong> in the Consejo de Monumentos Nacionales and forms part of the protected ensemble of the square. Today it houses offices of the <strong>Armada de Chile</strong>.',
          'This is an institutional complex: it is not a freely visited space and access depends on official activity.',
          'As an institutional seat in use, the building is maintained and preserved, but it is not offered as a tourist attraction. Its value for the visitor lies above all in the façade and in the role it plays in the image of the square. For the visitor, the building is mainly appreciated from the outside, as a backdrop to the axis of the square. Respecting its institutional character, and the activity that goes on inside, is part of the visit.'
        ]
      }
    ],
    faq: [
      {
        q: 'Who designed the Armada building in Valparaíso?',
        a: 'The old Intendencia, today the headquarters of the Armada, was designed by Ernesto Urquieta and completed in 1910.'
      },
      {
        q: 'Can you visit the Armada building?',
        a: 'It is an institutional complex. It is not a freely visited space and access depends on official activity, so it is better not to count on getting in.'
      }
    ],
    related: [
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' },
      { key: 'patrimonio-valparaiso', label: 'Valparaíso World Heritage' },
      { key: 'historia', label: 'History of the place' }
    ],
    heroPhoto: 2
  },

  'patrimonio-valparaiso': {
    key: 'patrimonio-valparaiso',
    kicker: 'UNESCO',
    h1: 'Valparaíso and World Heritage',
    title: 'Valparaíso World Heritage and Plaza Sotomayor',
    description:
      'Why Valparaíso has been a UNESCO World Heritage Site since 2003 and how Plaza Sotomayor, the Barrio Puerto and its buildings form part of the protected ensemble.',
    lead: 'The historic port area of Valparaíso entered the UNESCO World Heritage List in 2003.',
    answer:
      'In 2003 UNESCO inscribed the historic port area of Valparaíso on the World Heritage List for its urban value. Plaza Sotomayor, the Barrio Puerto and the buildings that enclose it are part of that protected ensemble.',
    sections: [
      {
        h2: 'Why it was recognised',
        paragraphs: [
          'Valparaíso is a <strong>hillside port</strong>: streets, lifts and architecture that show how the city adapted to an abrupt terrain facing the sea. That exceptional urban value led to its inscription in <strong>2003</strong>.',
          'The recognition is not limited to an isolated building: it covers a historic area that articulates the plan, the hills and the port front.',
          'The UNESCO recognition highlights the combination of a port, a city and a hillside landscape that grew in a singular way. The lifts, the stepped streets and the architecture adapted to the terrain form part of that reading. That ensemble explains why Valparaíso is explored on foot and why its viewpoints are so prized. The city is not understood as an isolated monument, but as a system of plan, hills and port.'
        ]
      },
      {
        h2: 'The square within the ensemble',
        paragraphs: [
          'Plaza Sotomayor, declared a <strong>Zona Típica in 1979</strong> along with the buildings that enclose it, is a key piece of the ensemble. The protected area later extended towards the pier.',
          'Walking the square and the Barrio Puerto is, in practice, walking part of the inscribed property: naval memory, architecture and port life within a few metres.',
          'The protected area is not limited to the plan: it includes the hills and the maritime front, so the square works as a gateway to the ensemble. Understanding that continuity helps you plan the route between the plan and the hills. Walking the inscribed site allows you to link the plan with the hills without leaving the recognised area. The square, by its position, is one of the points that best sums up that ensemble.'
        ]
      }
    ],
    faq: [
      {
        q: 'Since when has Valparaíso been a World Heritage Site?',
        a: 'Since 2003, when UNESCO inscribed the historic port area of Valparaíso on the World Heritage List.'
      },
      {
        q: 'Is Plaza Sotomayor part of the World Heritage site?',
        a: 'Yes. The square, the Barrio Puerto and the buildings that enclose it form part of the protected port ensemble, in addition to being a Zona Típica since 1979.'
      }
    ],
    related: [
      { key: 'historia', label: 'History of the place' },
      { key: 'barrio-puerto', label: 'Barrio Puerto' },
      { key: 'edificio-armada', label: 'The Armada building' }
    ],
    heroPhoto: 0
  },

  'glorias-navales': {
    key: 'glorias-navales',
    kicker: 'Ceremonies',
    h1: 'Navy Day and the square',
    title: 'Navy Day and the ceremonies at Plaza Sotomayor',
    description:
      'The Month of Naval Glories and the ceremonies that take place at Plaza Sotomayor and its Monumento a los Héroes de Iquique, in Valparaíso.',
    lead: 'Naval memory is expressed every year in ceremonies that have the square as their setting.',
    answer:
      'In May, the Month of Naval Glories commemorates the naval battles of the War of the Pacific. Plaza Sotomayor, with the Monumento a los Héroes de Iquique at its centre, is the setting for civic and naval events.',
    sections: [
      {
        h2: 'The Month of Naval Glories',
        paragraphs: [
          'During May, Chile commemorates the <strong>Month of Naval Glories</strong>, in memory of the naval battles of the <strong>War of the Pacific</strong>. It is a period of intense ceremonial activity in cities with a naval tradition.',
          'Valparaíso, as the historic seat of the Armada, experiences those dates with institutional events and public presence in the port area.',
          'The May calendar concentrates events and ceremonies in different parts of the country, with particular intensity in the port cities. For the visitor, it is a chance to see the square in its most visible civic role. For anyone visiting the city on those dates, the calendar adds a reason for interest beyond the usual route. It also means more people and more activity in the port area.'
        ]
      },
      {
        h2: 'The square as a setting',
        paragraphs: [
          'The <strong>Monumento a los Héroes de Iquique</strong>, in the centre of the square, is the natural point of the ceremonies. During official events there may be <strong>occasional access restrictions</strong> to the space.',
          'If you travel on those dates, expect more people in the area and possible temporary closures of some crossings.',
          'Outside those dates, the square returns to its everyday rhythm as a public space. Anyone looking for calm may prefer days without scheduled events in the area. Anyone who prefers a quiet visit can check beforehand whether any events are planned and, if so, adjust the timing. On days when nothing is on, no change of plan is needed.'
        ]
      }
    ],
    faq: [
      {
        q: 'When is Navy Day commemorated?',
        a: 'In May, in memory of the naval battles of the War of the Pacific. The square and its monument are the setting for civic and naval events.'
      },
      {
        q: 'Can there be closures during the ceremonies?',
        a: 'Yes. During official events there may be occasional access restrictions to the space. Check the notices before going on those dates.'
      }
    ],
    related: [
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' },
      { key: 'arturo-prat', label: 'Arturo Prat' },
      { key: 'mejor-hora', label: 'Best time' }
    ],
    heroPhoto: 1
  },

  // ── C · Walking surroundings ─────────────────────────────────────────────
  'muelle-prat': {
    key: 'muelle-prat',
    kicker: 'On foot',
    h1: 'Muelle Prat',
    title: 'Muelle Prat in Valparaíso: what to see opposite Plaza Sotomayor',
    description:
      'Muelle Prat, the port edge opposite Plaza Sotomayor: what you can do, the context of the boat rides and how to check the accesses.',
    lead: 'Muelle Prat is the maritime front immediately next to the square and the point where the city looks out over the port.',
    answer:
      'Muelle Prat is the port edge located opposite Plaza Sotomayor, on the plan of Valparaíso. It is a usual spot for walking and contemplating the bay; check the accesses for works and ask separately about any boat ride.',
    sections: [
      {
        h2: 'What it is and where it is',
        paragraphs: [
          'Muelle Prat keeps the square visually and physically connected with the <strong>bay</strong>. It is a few steps from the centre of the square, on the axis of the Barrio Puerto.',
          'It is a space for passing through and contemplating rather than an attraction with an entry: it forms part of the natural route from the square towards the coastal edge.',
          'From the pier, the view takes in the bay, the hills and the movement of the port, one of the features that define Valparaíso. It is a spot for resting and contemplating rather than a route with fixed stops. It is also the place where the bond between the city and its port comes across most clearly. A short stroll along the edge is enough to take it in.'
        ]
      },
      {
        h2: 'Boat rides and accesses',
        paragraphs: [
          'The <strong>boat rides</strong> around the bay are services offered by private operators, with their own timetables and fares. No price or specific operator has been verified for this guide, so it is worth asking on the spot.',
          'The renovation works in the area may change the pedestrian accesses and the available space. Check the marked crossings before approaching the edge.',
          'Port activity and the movement of vessels form part of the landscape of the pier. As it is a water\'s edge, it is worth taking extra care with children and respecting the signs of the place. If the only aim is to contemplate the bay, there is no need to book any service: the edge of the pier itself serves the purpose. Any additional activity depends on the operator and the moment.'
        ]
      }
    ],
    faq: [
      {
        q: 'What can you do at Muelle Prat?',
        a: 'Walk along the port edge and contemplate the bay of Valparaíso. The boat rides are services of private operators, with their own conditions.'
      },
      {
        q: 'How much does a boat ride cost?',
        a: 'No specific fare has been verified for this guide. Ask directly at the pier, as timetables and prices are set by each operator.'
      }
    ],
    related: [
      { key: 'ubicacion', label: 'Location' },
      { key: 'ruta-a-pie', label: 'Walking route' },
      { key: 'barrio-puerto', label: 'Barrio Puerto' }
    ],
    heroPhoto: 3
  },

  'ascensor-el-peral': {
    key: 'ascensor-el-peral',
    kicker: 'On foot',
    h1: 'Ascensor El Peral',
    title: 'Ascensor El Peral in Valparaíso: how to go up to Paseo Yugoslavo',
    description:
      'The Ascensor El Peral in Valparaíso: how it connects the plan with the Paseo Yugoslavo, what you will find at the top and what to check before relying on this lift.',
    lead: 'The Ascensor El Peral links the plan with the Paseo Yugoslavo, one of the heritage terraces above the port.',
    answer:
      'The Ascensor El Peral is a heritage lift that links the plan of Valparaíso with the Paseo Yugoslavo, above the Cerro Alegre. Check its current operation before relying on it; neither the service nor a step-free route is guaranteed.',
    sections: [
      {
        h2: 'What it is and what it connects',
        paragraphs: [
          'The <strong>lifts</strong> are part of the identity of Valparaíso. The Ascensor El Peral connects the plan with the <strong>Paseo Yugoslavo</strong>, a heritage terrace with views towards the port.',
          'At the top you reach the <strong>Museo Baburizza</strong> and the surroundings of the Cerros Alegre and Concepción, with streets, viewpoints and colourful architecture.',
          'The lifts of Valparaíso are recognised as part of the city\'s urban heritage and as a historic solution for bridging the difference in level between the plan and the hills. Their value is both functional and symbolic. Going up by lift shortens the journey, but walking the streets of the hill is also part of the appeal. Each option offers a different perspective on the same surroundings.'
        ]
      },
      {
        h2: 'Before going up',
        paragraphs: [
          'The operation of the heritage lifts can vary. It is worth checking whether it is running before planning the route around it.',
          'If the lift is not available, going up to the hills involves slopes and stairs. Alternatives such as other lifts or the transport of the plan can change the route.',
          'If the lift is out of service, reaching the viewpoints means walking along sloping streets. Planning the climb with time to spare stops the route from depending on a single means of transport. It is worth wearing suitable footwear even if you use the lift, because the viewpoints and streets above still have changes of level. You can go up and come down by different means, depending on the state of the service.'
        ]
      }
    ],
    faq: [
      {
        q: 'Where does the Ascensor El Peral take you?',
        a: 'It connects the plan of Valparaíso with the Paseo Yugoslavo, above the Cerro Alegre, with access to the surroundings of the Museo Baburizza.'
      },
      {
        q: 'Does the lift always run?',
        a: 'It is not guaranteed. The heritage lifts can have service interruptions; check its status before relying on it.'
      }
    ],
    related: [
      { key: 'transporte-publico', label: 'Public transport' },
      { key: 'cerro-alegre', label: 'Cerro Alegre' },
      { key: 'lugares-cercanos', label: 'Nearby places' }
    ],
    heroPhoto: 0
  },

  'cerro-alegre': {
    key: 'cerro-alegre',
    kicker: 'On foot',
    h1: 'Cerro Alegre',
    title: 'Cerro Alegre from Plaza Sotomayor: what to see and how to go up',
    description:
      'The Cerro Alegre of Valparaíso from Plaza Sotomayor: how to go up, which streets and viewpoints to walk and how to fit it into the visit to the square.',
    lead: 'The Cerro Alegre combines viewpoints, colourful streets and heritage, a step from the plan when you go up from the square.',
    answer:
      'The Cerro Alegre is one of the historic hills of Valparaíso, with viewpoints, colourful streets and heritage architecture. From Plaza Sotomayor you go up with lifts such as El Peral or on foot, always with slopes.',
    sections: [
      {
        h2: 'How to get there from the square',
        paragraphs: [
          'From the square, the most direct way to the hill passes through the plan of the Barrio Puerto and through lifts such as the <strong>Ascensor El Peral</strong>, which goes up towards the Paseo Yugoslavo.',
          'You can also go up on foot, but the route includes <strong>slopes and stairs</strong>; check the state of the lifts beforehand if you plan to use them.',
          'Going up to the hill from the square means moving from the bustle of the port to quieter, more residential streets. The contrast between the plan and the hill is one of the characteristic experiences of Valparaíso. The climb is not long in distance, but it is in gradient, so it is worth taking it calmly. Once you are up, the route unfolds among viewpoints and streets of the hill.'
        ]
      },
      {
        h2: 'What to see at the top',
        paragraphs: [
          'At the top there is a succession of <strong>viewpoints</strong> over the bay, colourful streets, murals and a range of cafés and shops linked to tourism. The <strong>Museo Baburizza</strong>, on the Paseo Yugoslavo, is one of the well-known spots.',
          'The group of hills Alegre and Concepción forms part of the historic area recognised as World Heritage, so the walk has both scenic and heritage interest.',
          'Beyond the viewpoints, the hill keeps houses, stairways and passageways that show how the city adapted to the slope. Walking without haste lets you appreciate that urban fabric beyond the busiest spots. The hill is explored on foot and in no fixed order; the interesting part is letting yourself follow its streets. Allowing enough time lets you alternate viewpoints, rests and shopping without haste.'
        ]
      }
    ],
    faq: [
      {
        q: 'How do you go up to the Cerro Alegre from Plaza Sotomayor?',
        a: 'With lifts such as El Peral, which goes up towards the Paseo Yugoslavo, or on foot. Going up on foot involves slopes and stairs.'
      },
      {
        q: 'What is there to see on the Cerro Alegre?',
        a: 'Viewpoints over the bay, colourful streets, murals and the surroundings of the Museo Baburizza on the Paseo Yugoslavo, within the historic heritage area.'
      }
    ],
    related: [
      { key: 'ascensor-el-peral', label: 'Ascensor El Peral' },
      { key: 'cerro-concepcion', label: 'Cerro Concepción' },
      { key: 'fotografia', label: 'Photography' }
    ],
    heroPhoto: 0
  },

  'cerro-concepcion': {
    key: 'cerro-concepcion',
    kicker: 'On foot',
    h1: 'Cerro Concepción',
    title: 'Cerro Concepción in Valparaíso: what to see and how to get there',
    description:
      'The Cerro Concepción of Valparaíso: its relation to Plaza Sotomayor, the viewpoints and walks of the historic area and how to integrate it into the route.',
    lead: 'The Cerro Concepción extends the heritage walk of the Cerro Alegre, with viewpoints and historic streets.',
    answer:
      'The Cerro Concepción is one of the historic hills of Valparaíso, adjacent to the Cerro Alegre and part of the heritage area. It is walked on foot, with slopes, and connects with the plan through lifts and streets of the Barrio Puerto.',
    sections: [
      {
        h2: 'A heritage walk',
        paragraphs: [
          'The Cerro Concepción forms, together with the <strong>Cerro Alegre</strong>, the most visited historic area of Valparaíso. Its streets, viewpoints and buildings illustrate the <strong>hillside port</strong> recognised as World Heritage.',
          'The route invites you to walk without haste: the interest lies in the whole, more than in a single point.',
          'Alongside the Cerro Alegre, the Concepción shares its origin and character, and together they form the best-known sector of the upper city. Its narrow streets, stairs and viewpoints reflect life on the hills. As it is a residential area as well as a tourist one, it is worth exploring it with respect for the everyday life of the district. The interest lies in the urban whole, rather than in isolated points.'
        ]
      },
      {
        h2: 'How to integrate it into the visit',
        paragraphs: [
          'From Plaza Sotomayor, the climb can be made with heritage lifts or on foot through the Barrio Puerto. It is worth checking the operation of the lifts before relying on them.',
          'If time is limited, a reasonable option is to cover the square and the pier and save the hills for a second part of the day.',
          'Fitting the Concepción into the visit depends on the time and energy available. Seeing it as an extension of the walk through the Cerro Alegre, rather than as a separate destination, simplifies the route. If you have little time, peering out from a viewpoint and walking a few streets is enough to capture the character of the hill. Going right to the top demands more energy and time than it might seem.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is the Cerro Concepción close to Plaza Sotomayor?',
        a: 'It is in the historic hills above the plan, adjacent to the Cerro Alegre. You reach it by going up from the Barrio Puerto, with lifts or on foot.'
      },
      {
        q: 'What is the difference between the Cerro Alegre and the Cerro Concepción?',
        a: 'They are adjacent hills that form a single heritage walk. The Cerro Alegre concentrates the Paseo Yugoslavo and the surroundings of the Museo Baburizza, and the Concepción extends it with more streets and viewpoints.'
      }
    ],
    related: [
      { key: 'cerro-alegre', label: 'Cerro Alegre' },
      { key: 'patrimonio-valparaiso', label: 'World Heritage' },
      { key: 'ruta-a-pie', label: 'Walking route' }
    ],
    heroPhoto: 0
  },

  'barrio-puerto': {
    key: 'barrio-puerto',
    kicker: 'On foot',
    h1: 'Barrio Puerto',
    title: 'Barrio Puerto of Valparaíso: what to see around the square',
    description:
      'The Barrio Puerto of Valparaíso around Plaza Sotomayor: historic streets, traditional shops and port heritage to keep walking.',
    lead: 'The Barrio Puerto is the historic setting of the square: streets, shops and port heritage on the plan of Valparaíso.',
    answer:
      'The Barrio Puerto is the historic sector of the plan of Valparaíso that surrounds Plaza Sotomayor. It brings together streets, traditional shops and port heritage, and is the natural starting point for walking towards the pier and the hills.',
    sections: [
      {
        h2: 'What the Barrio Puerto is',
        paragraphs: [
          'The <strong>Barrio Puerto</strong> is the historic core of the plan of Valparaíso, articulated around the square, the Estación Puerto and the maritime front. It preserves streets, buildings and shops linked to port life.',
          'It belongs to the historic area listed as World Heritage and concentrates a good part of the city\'s walks.',
          'The neighbourhood keeps a mix of port activity, commerce and housing that gives it life beyond tourism. Walking it lets you see a Valparaíso that is less monumental and more everyday. That mix of uses makes the neighbourhood change through the day, with more activity during working hours. Walking it at different moments offers different impressions of the same area.'
        ]
      },
      {
        h2: 'How to walk it',
        paragraphs: [
          'From the square you can keep walking towards <strong>Muelle Prat</strong>, go up towards the hills or go deeper into the streets of the neighbourhood. The interest lies in the whole and in the daily life of the area.',
          'As throughout the plan, there are irregular pavements and traffic; it is worth walking attentively and checking the accesses during the works.',
          'Since the neighbourhood is covered on foot, it is worth setting a starting point and a return point and not depending on a single establishment or service. The square works well as a reference to avoid getting lost on the plan. Before heading into the neighbourhood, it is worth identifying the reference points — the square, the station, the pier — to keep your bearings. With those landmarks to hand, moving around the plan becomes straightforward.'
        ]
      }
    ],
    faq: [
      {
        q: 'What is the Barrio Puerto of Valparaíso?',
        a: 'The historic sector of the plan of Valparaíso that surrounds Plaza Sotomayor, with streets, traditional shops and port heritage, part of the area recognised as World Heritage.'
      },
      {
        q: 'Can you walk the Barrio Puerto on foot?',
        a: 'Yes. It is an area made for walking, with the square, the pier and the accesses to the hills as the main points. Bear in mind the irregular pavements and the traffic.'
      }
    ],
    related: [
      { key: 'patrimonio-valparaiso', label: 'World Heritage' },
      { key: 'muelle-prat', label: 'Muelle Prat' },
      { key: 'ruta-a-pie', label: 'Walking route' }
    ],
    heroPhoto: 0
  },

  'lugares-cercanos': {
    key: 'lugares-cercanos',
    kicker: 'On foot',
    h1: 'Places near the square',
    title: 'What to see near Plaza Sotomayor, Valparaíso',
    description:
      'What to see near Plaza Sotomayor in Valparaíso: Muelle Prat, Paseo Yugoslavo, Ascensor El Peral and Barrio Puerto, chained in a walking route.',
    lead: 'Around the square, the pier, the historic neighbourhood, a heritage lift and a viewpoint follow one another.',
    answer:
      'Near Plaza Sotomayor, Muelle Prat, the Barrio Puerto, the Ascensor El Peral and the Paseo Yugoslavo follow one another. Together they form a natural walking route; from there you can continue towards the Cerros Alegre and Concepción.',
    sections: [
      {
        h2: 'The natural sequence',
        paragraphs: [
          '<strong>Muelle Prat</strong>, the <strong>Barrio Puerto</strong>, the <strong>Ascensor El Peral</strong> and the <strong>Paseo Yugoslavo</strong> follow one another a short distance from the square. It is one of the most comfortable sequences for understanding Valparaíso in a short time.',
          'There is no need to "finish" the square: it works better as a knot between the plan, the port and the historic hills.',
          'Taken in order, those points cover the essentials of the port front and the historic plan within a few blocks. The distance between them is short, so the route is covered on foot. That concentration lets you see a lot in a short time and explains why the square is a good starting point. An hour or two covers much of the port front.'
        ]
      },
      {
        h2: 'Other points of the city',
        paragraphs: [
          'Valparaíso has other squares and areas of interest, such as the <strong>Plaza de la Victoria</strong>, the <strong>Plaza Aníbal Pinto</strong> or the <strong>Plaza O\'Higgins</strong>. Each corresponds to a different place within the city.',
          'If you are specifically looking for Sotomayor, this guide focuses on the square and its port front; the other squares are complementary visits.',
          'If the aim is to get to know Valparaíso as a whole, other squares and sectors of the city complement the visit. But it is worth not confusing them with Sotomayor, which is a distinct place within the city. If your chief interest is port history, the square and its surroundings are enough on their own. The city\'s other squares belong to different districts and different periods.'
        ]
      }
    ],
    faq: [
      {
        q: 'What can you visit on foot from Plaza Sotomayor?',
        a: 'Muelle Prat, the Barrio Puerto, the Ascensor El Peral and the Paseo Yugoslavo form a natural sequence. From there you continue towards the Cerros Alegre and Concepción.'
      },
      {
        q: 'Are there other squares nearby?',
        a: 'Valparaíso has several heritage squares, such as the Plaza de la Victoria, the Plaza Aníbal Pinto and the Plaza O\'Higgins, but they are in different sectors of the city.'
      }
    ],
    related: [
      { key: 'muelle-prat', label: 'Muelle Prat' },
      { key: 'ascensor-el-peral', label: 'Ascensor El Peral' },
      { key: 'ruta-a-pie', label: 'Walking route' }
    ],
    heroPhoto: 3
  },

  // ── D · Itineraries & routes ─────────────────────────────────────────────
  'ruta-a-pie': {
    key: 'ruta-a-pie',
    kicker: 'Itinerary',
    h1: 'Walking route through the square and the port',
    title: 'Walking route through Plaza Sotomayor and the port front',
    description:
      'A walking route through Plaza Sotomayor, Muelle Prat, the Barrio Puerto and the Ascensor El Peral, with the recommended order and practical tips.',
    lead: 'A simple sequence to walk the square and its surroundings without wasting time on transfers.',
    answer:
      'A reasonable walking route is: Plaza Sotomayor → Monumento a los Héroes de Iquique → Muelle Prat → Barrio Puerto → Ascensor El Peral → Paseo Yugoslavo. Indicative duration: between 2 and 3 hours, depending on stops.',
    sections: [
      {
        h2: 'The route, step by step',
        paragraphs: [
          'Start at the square, go around the <strong>Monumento a los Héroes de Iquique</strong> and look at the old Intendencia. Continue towards <strong>Muelle Prat</strong> to see the port front and then go into the <strong>Barrio Puerto</strong>.',
          'If the lift is running, go up with the <strong>Ascensor El Peral</strong> to the <strong>Paseo Yugoslavo</strong> and finish with a view over the bay.',
          'The route can be done in any order, but starting from the square and finishing at a viewpoint leaves the climb for the end. That way you avoid going down and having to climb back up the same way. The route can be shortened or extended according to the time available, since the points lie close to one another. What matters is keeping an order that avoids crossing the same area twice.'
        ],
        list: [
          'Plaza Sotomayor and the central monument',
          'Old Intendencia (Armada building)',
          'Muelle Prat and port edge',
          'Barrio Puerto',
          'Ascensor El Peral and Paseo Yugoslavo'
        ]
      },
      {
        h2: 'Tips for the route',
        paragraphs: [
          'Wear <strong>comfortable footwear</strong>: the plan and the hills combine irregular pavements and slopes. Check the operation of the lift before counting on it.',
          'During the announced works there may be limited closures or changes to the pedestrian crossings. Check the notices before setting off and adapt the order if needed.',
          'An extra margin of time is useful if the lift is closed or if works force a detour. Carrying water and protecting yourself from the sun or the wind improves a route that unfolds largely outdoors. Finishing at a high point lets you see the bay from another perspective before coming down. If no lift is working, it is worth weighing up whether the climb on foot is worthwhile.'
        ]
      }
    ],
    faq: [
      {
        q: 'How long does the walking route through the square and the port last?',
        a: 'Between 2 and 3 hours as a reference, including the square, the pier, the Barrio Puerto and, if the lift is running, the Paseo Yugoslavo.'
      },
      {
        q: 'Does the route have slopes?',
        a: 'The part of the square, the pier and the plan is relatively flat. Going up to the hills, by lift or on foot, adds slopes and stairs.'
      }
    ],
    related: [
      { key: 'itinerario-1-hora', label: 'One-hour itinerary' },
      { key: 'itinerario-medio-dia', label: 'Half-day itinerary' },
      { key: 'muelle-prat', label: 'Muelle Prat' }
    ],
    heroPhoto: 0,
    showMap: true
  },

  'itinerario-1-hora': {
    key: 'itinerario-1-hora',
    kicker: 'Itinerary',
    h1: 'Plaza Sotomayor in 1 hour',
    title: 'Plaza Sotomayor in one hour: a short itinerary',
    description:
      'What to see at Plaza Sotomayor in one hour: the monument, the heritage buildings and the port front in a brief and efficient route.',
    lead: 'If you only have an hour, there is an efficient way to understand the square and its immediate surroundings.',
    answer:
      'In an hour you can walk the square, the Monumento a los Héroes de Iquique and the old Intendencia, and take a look at Muelle Prat. It is a short route focused on the monumental axis and the port front.',
    sections: [
      {
        h2: 'What you can see',
        paragraphs: [
          'With an hour, the route concentrates on the <strong>monumental axis</strong>: the square, the monument and the façade of the old Intendencia. Then a short loop towards <strong>Muelle Prat</strong> to see the bay.',
          'Leave the hills and the lifts for another occasion: going up and down takes time and energy.',
          'With limited time, it is worth fixing a clear starting point — the monument, for example — and heading straight for the pier. Better to see a few points calmly than to try to cover the whole area. With an hour, it is worth prioritising the essentials and not trying to take in the whole neighbourhood. The square and the port front already give a clear idea of the character of the place.'
        ]
      },
      {
        h2: 'How to make the most of the time',
        paragraphs: [
          'Arrive on foot from the <strong>Estación Puerto</strong> if you can: it is the most direct arrival. Avoid the busiest hours if you want clear photos.',
          'Check the available pedestrian crossings beforehand, because the works may shorten or divert some stretch.',
          'Travelling by public transport to the Estación Puerto cuts down the time spent getting there. Avoiding the busiest hours also helps you gain minutes on the route. If you have a little more time, a short loop through the Barrio Puerto rounds off the visit without straying far. Adding the hills, by contrast, demands considerably more margin.'
        ]
      }
    ],
    faq: [
      {
        q: 'What can you see at Plaza Sotomayor in one hour?',
        a: 'The square, the Monumento a los Héroes de Iquique, the old Intendencia and a short loop around Muelle Prat.'
      },
      {
        q: 'Is there time to go up to the hills in an hour?',
        a: 'It is not advisable. Going up to the hills adds time and slopes; in an hour it is better to focus on the plan and the port front.'
      }
    ],
    related: [
      { key: 'cuanto-tiempo', label: 'How long' },
      { key: 'itinerario-medio-dia', label: 'Half-day itinerary' },
      { key: 'mejor-hora', label: 'Best time' }
    ],
    heroPhoto: 1
  },

  'itinerario-medio-dia': {
    key: 'itinerario-medio-dia',
    kicker: 'Itinerary',
    h1: 'Half a day at the square and the port',
    title: 'Half a day at Plaza Sotomayor and the Barrio Puerto',
    description:
      'A half-day itinerary through Plaza Sotomayor, Muelle Prat, the Barrio Puerto and the viewpoints of the Paseo Yugoslavo, with stops to rest.',
    lead: 'Half a day allows you to add to the monumental axis a walk through the neighbourhood and a climb to the viewpoints.',
    answer:
      'In half a day you can see the square and the monument, walk through Muelle Prat and the Barrio Puerto, and go up to the Paseo Yugoslavo with the Ascensor El Peral if it is running. It is a comfortable route with time to stop.',
    sections: [
      {
        h2: 'A half-day plan',
        paragraphs: [
          'Combine the <strong>monumental axis</strong> of the square with the <strong>port front</strong> and a loop through the Barrio Puerto. The climb to the viewpoints adds the view over the bay and the contrast between the plan and the hills.',
          'The order matters little; the practical thing is not to cross the city twice and to leave the climb for the final part.',
          'Half a day lets you alternate the urban route with a break and the climb to the viewpoints. The key is not to pile up too many points and to leave time to walk calmly. That balance between route and rest makes half a day comfortable for most visitors. The important thing is to fit your pace to the time you really have.'
        ],
        list: [
          'Square, monument and old Intendencia',
          'Muelle Prat',
          'Barrio Puerto and streets of the plan',
          'Ascensor El Peral and Paseo Yugoslavo',
          'A break to eat or have a drink in the area'
        ]
      },
      {
        h2: 'Breaks and pace',
        paragraphs: [
          'Set aside time for a <strong>break</strong> in the area: there are cafés and places on the plan, although it is worth checking the address, menu and opening hours of each one.',
          'If it rains, prioritise the covered stretches and the indoors of the plan; the viewpoints lose their appeal in bad weather.',
          'If going up to the hills is not possible, the half day can be redirected to the plan, the neighbourhood and the port front, which already offer a complete view of the area. If the visit coincides with the announced works, it is worth checking which crossings are available and adjusting the route. A flexible plan stops a one-off closure from ruining the day.'
        ]
      }
    ],
    faq: [
      {
        q: 'What can you do in half a day at Plaza Sotomayor?',
        a: 'See the square and the monument, walk through Muelle Prat and the Barrio Puerto, and go up to the Paseo Yugoslavo with the Ascensor El Peral if it is running.'
      },
      {
        q: 'Is it worth eating in the area?',
        a: 'There are cafés and places on the plan and the Barrio Puerto, but it is worth checking the address, menu and opening hours of each one before counting on them.'
      }
    ],
    related: [
      { key: 'itinerario-1-dia', label: 'One-day itinerary' },
      { key: 'donde-comer', label: 'Where to eat' },
      { key: 'ruta-a-pie', label: 'Walking route' }
    ],
    heroPhoto: 3
  },

  'itinerario-1-dia': {
    key: 'itinerario-1-dia',
    kicker: 'Itinerary',
    h1: 'A day in Valparaíso starting from the square',
    title: 'A day in Valparaíso from Plaza Sotomayor',
    description:
      'A one-day itinerary in Valparaíso with Plaza Sotomayor as the starting point: port, historic hills, viewpoints and heritage in a single day.',
    lead: 'With a full day, the square works as a starting point towards the port and the historic hills.',
    answer:
      'A day in Valparaíso can start at Plaza Sotomayor, continue through Muelle Prat and the Barrio Puerto, and devote the afternoon to the Cerros Alegre and Concepción and their viewpoints. With comfortable footwear, the route covers the essentials of the plan and the heritage area.',
    sections: [
      {
        h2: 'Morning: plan and port',
        paragraphs: [
          'Begin at the square, with the <strong>Monumento a los Héroes de Iquique</strong> and the old Intendencia. Continue towards <strong>Muelle Prat</strong> and walk the Barrio Puerto, the historic core of the plan.',
          'If you arrive by train, the <strong>Estación Puerto</strong> is right by the starting point.',
          'Starting early leaves room for the port, the neighbourhood and the hills without rushing. Distributing the points by zones avoids unnecessary journeys through the day. With a full day you can include a stop for lunch and still cover the plan and the hills. The closeness of the points lets you make progress without long journeys.'
        ]
      },
      {
        h2: 'Afternoon: hills and viewpoints',
        paragraphs: [
          'Devote the afternoon to the <strong>Cerros Alegre and Concepción</strong>, within the area recognised as World Heritage. The heritage lifts and the viewpoints offer the best view over the bay.',
          'The route has slopes: take breaks, and confirm in advance whether the lifts are running.',
          'Finishing the day at a viewpoint lets you see the bay in the afternoon light. It is worth timing the descent in daylight, especially along streets and stairways. If time remains, the port edge at dusk offers one last view of the bay before you finish. It is worth not putting off the descent from the hills until nightfall, though.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is one day enough to see Plaza Sotomayor and Valparaíso?',
        a: 'One day allows you to cover the essentials: the square and the port in the morning and the historic hills in the afternoon. The time available always conditions how deep you go.'
      },
      {
        q: 'How do you organise a day in Valparaíso from the square?',
        a: 'Morning on the plan and the port front, afternoon on the Cerros Alegre and Concepción with their viewpoints. Comfortable footwear and breaks help keep up the pace.'
      }
    ],
    related: [
      { key: 'itinerario-medio-dia', label: 'Half-day itinerary' },
      { key: 'cerro-alegre', label: 'Cerro Alegre' },
      { key: 'fotografia', label: 'Photography' }
    ],
    heroPhoto: 0
  },

  'con-ninos': {
    key: 'con-ninos',
    kicker: 'With kids',
    h1: 'Visiting the square with kids',
    title: 'Plaza Sotomayor with kids: what to bear in mind',
    description:
      'Plaza Sotomayor with kids: an open space opposite the port, safety recommendations, length of the walk and what to combine nearby.',
    lead: 'The square is an open and accessible space, useful for a short walk with kids next to the port.',
    answer:
      'The square is an open public space, with no general entry, which makes it practical for a short walk with kids. It is worth watching them near traffic and the port edge, and adjusting the length to their stamina.',
    sections: [
      {
        h2: 'Why it works with kids',
        paragraphs: [
          'As it is an <strong>open public space</strong> with no general entry, you can come and go without timetables or tickets. The pier and the port front are usually attractive for the little ones.',
          'The proximity of the <strong>Estación Puerto</strong> makes it easy to arrive and return without long journeys.',
          'Children\'s interest usually centres on the movement of the port and on the open space to walk. Explaining in simple terms what the monument commemorates can turn the visit into an educational experience. Choosing quieter hours makes it easier to move around the plan with children. It also helps to carry water and to plan a place to rest halfway through the walk.'
        ]
      },
      {
        h2: 'Safety and pace',
        paragraphs: [
          'There is <strong>traffic and crossings</strong> in the area, so it is worth keeping the kids close by the hand, especially near the roads and the edge of the pier.',
          'The hills and the lifts involve <strong>slopes and stairs</strong>. With small kids, it may be better to stay on the plan and the port and save the hills for another visit.',
          'With small children, it is worth limiting the route to short stretches and planning breaks. The plan and the port front are enough for an outing of a little over an hour. If the outing stretches out, the pier tends to be the point that holds children\'s attention most. It is worth reminding them to keep away from the edge and the roadways.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is visiting the square with kids a good plan?',
        a: 'Yes. It is an open and free space, useful for a short walk next to the port. It is worth watching the kids near traffic and the water\'s edge.'
      },
      {
        q: 'Is it worth going up to the hills with small kids?',
        a: 'It can be demanding because of the slopes and stairs. With small kids it is usually more comfortable to stay on the plan and the port front.'
      }
    ],
    related: [
      { key: 'itinerario-1-hora', label: 'One-hour itinerary' },
      { key: 'cuanto-tiempo', label: 'How long' },
      { key: 'muelle-prat', label: 'Muelle Prat' }
    ],
    heroPhoto: 3
  },

  'adultos-mayores': {
    key: 'adultos-mayores',
    kicker: 'Older visitors',
    h1: 'Visiting the square at a relaxed pace',
    title: 'Plaza Sotomayor for older visitors: pace and route',
    description:
      'Plaza Sotomayor for older visitors: a route on flat ground, breaks, accesses and how to avoid unnecessary slopes towards the hills.',
    lead: 'The plan of the square allows a relaxed route, with stops, without the need to go up to the hills.',
    answer:
      'The square and its immediate surroundings can be covered on mostly flat ground, with the Estación Puerto close by. You can avoid going up to the hills and limit the walk to the plan, the monument and the port front.',
    sections: [
      {
        h2: 'A route without slopes',
        paragraphs: [
          'The square, the monument and the port front are covered on the <strong>flat plan</strong> of the city. The <strong>Estación Puerto</strong> is close by, which reduces long journeys.',
          'It is possible to do without the lifts and the hills and still understand the monumental axis and the bay.',
          'Walking the plan at a gentle pace lets you stop at the monument and the façades without facing any climbs. The closeness of the square, the pier and the neighbourhood cuts down long journeys. The route can be completed calmly in under an hour if it is limited to the monumental axis and the pier. Sitting down to rest on the flat stretches is straightforward.'
        ]
      },
      {
        h2: 'Breaks and comfort',
        paragraphs: [
          'It is worth <strong>pacing the route</strong> with breaks and choosing the hours with less heat or less traffic. Bringing water and comfortable footwear helps.',
          'The pavements of the plan are irregular in stretches and there may be works; check the pedestrian crossings to choose the most comfortable itinerary.',
          'Choosing cooler hours and quieter times improves comfort. Checking the state of the accesses lets you avoid the stretches under works, which can force detours. If you visit in a group, setting a meeting point in the square helps keep everyone together. The signs in the port area make it easier to orient yourself without walking further than needed.'
        ]
      }
    ],
    faq: [
      {
        q: 'Can you visit the square without going up to the hills?',
        a: 'Yes. The square, the monument and the port front all sit on the flat plan, so you can see them without taking a lift or climbing any slope.'
      },
      {
        q: 'Are there possible breaks nearby?',
        a: 'In the area there are cafés and places on the plan, although it is worth checking their opening hours and service before counting on them.'
      }
    ],
    related: [
      { key: 'accesibilidad', label: 'Accessibility' },
      { key: 'cuanto-tiempo', label: 'How long' },
      { key: 'con-ninos', label: 'With kids' }
    ],
    heroPhoto: 0
  },

  'dias-de-lluvia': {
    key: 'dias-de-lluvia',
    kicker: 'Weather',
    h1: 'What to do if it rains',
    title: 'Plaza Sotomayor on a rainy day: alternatives',
    description:
      'What to do at Plaza Sotomayor if it rains: covered routes, precautions with the ground and how to reorganise the visit when the weather does not cooperate.',
    lead: 'When it rains, the square loses part of its open-air appeal, but the plan and the neighbourhood offer nearby alternatives.',
    answer:
      'If it rains, it is worth prioritising the covered stretches and the indoors of the plan, reducing the time on the port front and postponing the viewpoints. The square is still visitable, but the ground and the stairs can be slippery.',
    sections: [
      {
        h2: 'Safety first',
        paragraphs: [
          'When it rains, the <strong>irregular pavements</strong>, the stairs and the slopes towards the hills become slippery. It is prudent to take extra care and avoid areas with uneven ground.',
          'The port front and the viewpoints deliver less in bad weather; it is worth reducing them or leaving them for another day.',
          'On a rainy day, the priority is to reduce time in the open and to avoid slippery surfaces. The port front and the viewpoints deliver less, so it is worth concentrating on the plan. It is also worth avoiding the hillside viewpoints, where wet ground and stairways increase the risk. If the rain is heavy, it may be better to postpone the visit.'
        ]
      },
      {
        h2: 'Alternatives on the plan',
        paragraphs: [
          'The <strong>plan</strong> and the <strong>Barrio Puerto</strong> let you walk with more cover than the hills. The indoors, cafés and places of the area offer shelter between stretches.',
          'If the bad weather drags on, it may be better to concentrate the visit on the square and its immediate surroundings and save the hills for a clear day.',
          'The indoors of the plan — shops, arcades and businesses — offer shelter between stretches. If the weather improves, the route through the neighbourhood and the pier can be picked up again. If conditions ease later in the day, the outdoor route can be resumed without losing the plan. Local forecasts help you decide whether it is worth waiting.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is it worth visiting the square if it rains?',
        a: 'It can be visited, but with less comfort: the ground is slippery and the viewpoints and the port front lose their appeal. It is worth reducing the route and prioritising covered stretches.'
      },
      {
        q: 'What can you do if it rains in Valparaíso?',
        a: 'Prioritise the plan and the Barrio Puerto, with indoors and places as shelter, and leave the hills and the viewpoints for a clear day.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Best time' },
      { key: 'consejos-visita', label: 'Visit tips' },
      { key: 'itinerario-1-hora', label: 'One-hour itinerary' }
    ],
    heroPhoto: 2
  },

  // ── E · Food & practical tips ────────────────────────────────────────────
  'donde-comer': {
    key: 'donde-comer',
    kicker: 'Eating',
    h1: 'Where to eat near the square',
    title: 'Where to eat near Plaza Sotomayor, Valparaíso',
    description:
      'Options for eating near Plaza Sotomayor in Valparaíso: the surroundings of the Barrio Puerto and the plan, and how to choose a place by checking current data.',
    lead: 'Around the square and the Barrio Puerto there is a range of food, though it is worth confirming each place before counting on it.',
    answer:
      'Near Plaza Sotomayor, the Barrio Puerto and the plan concentrate food options. No specific restaurant has been verified for this guide: check the current address, menu and opening hours of each place.',
    sections: [
      {
        h2: 'Where to look',
        paragraphs: [
          'The food offering is spread between the <strong>plan</strong> and the <strong>Barrio Puerto</strong>, in streets close to the square and the port axis. Many places serve both residents and visitors.',
          'Instead of fixing on a specific name, it is more useful to orient yourself by the area and decide on the spot, checking the state of the place.',
          'Instead of depending on a fixed list, it is more practical to identify the area and choose on the spot according to what is open. The neighbourhood and the plan concentrate the greatest variety of nearby options. The closeness of the plan and the neighbourhood lets you compare several options on foot within minutes. It is worth checking the state of each place before making up your mind.'
        ]
      },
      {
        h2: 'How to choose without surprises',
        paragraphs: [
          '<strong>Opening hours and menus change</strong> frequently, and can be affected by the works in the area. Before sitting down, confirm that the place is open and what it offers.',
          'If you are looking for a quick and cheap meal, also look at the options on the plan and not only those on the tourist front; they usually concentrate more moderate prices.',
          'Works in the area can temporarily affect some establishments, as can changes of season. Confirming before you set off stops you arriving at a closed place. If you visit at peak times, there may be more of a wait in the places of the tourist sector. Those on the plan often offer alternatives just a few minutes away on foot.'
        ]
      }
    ],
    faq: [
      {
        q: 'Are there restaurants next to Plaza Sotomayor?',
        a: 'The Barrio Puerto and the plan concentrate food options. No specific restaurant has been verified for this guide, so it is worth checking each place at the time.'
      },
      {
        q: 'Are the places open every day?',
        a: 'Not necessarily. Opening hours vary and the works can affect activity in the area. Confirm before counting on a place.'
      }
    ],
    related: [
      { key: 'cafeterias', label: 'Cafés' },
      { key: 'comida-economica', label: 'Budget food' },
      { key: 'itinerario-medio-dia', label: 'Half-day itinerary' }
    ],
    heroPhoto: 0
  },

  cafeterias: {
    key: 'cafeterias',
    kicker: 'Eating',
    h1: 'Cafés and a break',
    title: 'Cafés near Plaza Sotomayor: where to take a break',
    description:
      'Cafés and breaks near Plaza Sotomayor in Valparaíso: the plan and the Barrio Puerto as rest areas during the walk.',
    lead: 'A coffee break fits well between the square, the pier and the climb to the hills.',
    answer:
      'Near Plaza Sotomayor, the plan and the Barrio Puerto offer cafés and places for a break. No specific establishment has been verified: check the address, opening hours and service before counting on it.',
    sections: [
      {
        h2: 'When to take the break',
        paragraphs: [
          'A natural break is after walking the square and <strong>Muelle Prat</strong>, before going up to the hills or continuing through the neighbourhood. That way you rest on the plan, where the terrain is flat.',
          'If it rains, a café on the plan serves as shelter between stretches of the route.',
          'A break in the middle of the morning or the afternoon fits well between the square and the climb to the hills. Choosing a place on the plan lets you rest on flat ground before facing the slopes. Timing the break to suit your route avoids interrupting it halfway up a slope. A stop on the plan is more comfortable than one in the hills.'
        ]
      },
      {
        h2: 'Where to look',
        paragraphs: [
          'The offering is concentrated on the <strong>plan</strong> and the <strong>Barrio Puerto</strong>, near the axis of the square and the port. There are also places linked to tourism in the surroundings of the hills.',
          'It is worth checking the state of each place at the time, since opening hours and services can change and the works affect the area.',
          'The range of cafés can vary with the season and with the works. It is worth checking the opening hours of the place you choose before counting on it as a rest stop. If the aim is simply to rest, any place on the plan will do, as long as it is open when you arrive. It is worth not depending on a single establishment.'
        ]
      }
    ],
    faq: [
      {
        q: 'Are there cafés near the square?',
        a: 'The plan and the Barrio Puerto concentrate cafés and places. No specific establishment has been verified, so it is worth checking each one on arrival.'
      },
      {
        q: 'Where is it worth taking a break during the route?',
        a: 'On the plan, after the square and the pier and before going up to the hills, taking advantage of the flat terrain of the area.'
      }
    ],
    related: [
      { key: 'donde-comer', label: 'Where to eat' },
      { key: 'dias-de-lluvia', label: 'Rainy days' },
      { key: 'itinerario-medio-dia', label: 'Half-day itinerary' }
    ],
    heroPhoto: 0
  },

  'comida-economica': {
    key: 'comida-economica',
    kicker: 'Eating',
    h1: 'Eating cheaply near the square',
    title: 'Eating cheaply near Plaza Sotomayor, Valparaíso',
    description:
      'How to eat cheaply near Plaza Sotomayor: the offering of the plan and the Barrio Puerto compared with the tourist areas, and tips for adjusting the budget.',
    lead: 'The plan and the Barrio Puerto usually offer more moderate prices than the more touristy areas.',
    answer:
      'To eat cheaply near Plaza Sotomayor, it is worth looking at the offering of the plan and the Barrio Puerto, as well as that of the tourist front. No specific place has been verified: check prices and opening hours at the time.',
    sections: [
      {
        h2: 'Where prices tend to be moderate',
        paragraphs: [
          'The places frequented by residents, on the <strong>plan</strong> and the <strong>Barrio Puerto</strong>, tend to have more moderate prices than those located in the more touristy areas of the surroundings.',
          'Comparing a few streets can make the difference; you do not need to go far from the square.',
          'Comparing options within a few blocks is usually enough to find more moderate prices. Places located away from the most touristy front tend to offer a different balance of quality and price. Moving a few streets away from the busiest area is usually enough to find different options. Looking around before sitting down is the best way to manage what you spend.'
        ]
      },
      {
        h2: 'Budget tips',
        paragraphs: [
          'Checking the <strong>menu and prices</strong> before sitting down avoids surprises. Set menus and simple options are usually cheaper.',
          'As in the rest of the area, opening hours and availability can vary and be affected by the works.',
          'Set menus and simple dishes are usually cheaper than extensive menus. Confirming the price before ordering avoids surprises when you pay. At busier times of day, the set menus may run out, so arriving a little earlier helps. It is still worth confirming the final price before you order.'
        ]
      }
    ],
    faq: [
      {
        q: 'Where do you eat most cheaply near the square?',
        a: 'In general, the places on the plan and the Barrio Puerto frequented by residents tend to be cheaper than those on the more touristy front. It is worth comparing and checking prices.'
      },
      {
        q: 'Are there cheap set menus in the area?',
        a: 'It is common to find simple options and set menus, but no specific place has been verified; confirm the menu and the price before sitting down.'
      }
    ],
    related: [
      { key: 'donde-comer', label: 'Where to eat' },
      { key: 'cafeterias', label: 'Cafés' },
      { key: 'consejos-visita', label: 'Visit tips' }
    ],
    heroPhoto: 0
  },

  fotografia: {
    key: 'fotografia',
    kicker: 'Photography',
    h1: 'Photographing the square',
    title: 'Photography at Plaza Sotomayor: light, framing and tips',
    description:
      'Photography tips at Plaza Sotomayor and its surroundings: the light of the bay, the framings of the monument and respect for people and events.',
    lead: 'The square, the monument and the bay offer different framings depending on the light of the day.',
    answer:
      'To photograph Plaza Sotomayor, look for the morning or afternoon light over the bay and combine the monument with the façade of the old Intendencia. Avoid interrupting civic events and respect the people who appear in the image.',
    sections: [
      {
        h2: 'Light and framing',
        paragraphs: [
          'The <strong>morning light</strong> and the light of the <strong>late afternoon</strong> usually give the best results over the bay. The central monument and the old Intendencia offer a clear axis to compose around.',
          'From the port front, facing <strong>Muelle Prat</strong>, you get wide views of the ensemble and the port.',
          'The monument, the façade of the old Intendencia and the port front form a natural photographic axis. Changing position and height helps you vary the framing without moving far from the centre of the square. Framings that include the monument with the port in the background also work well. It is worth moving your feet rather than relying on the zoom alone.'
        ]
      },
      {
        h2: 'Respect and context',
        paragraphs: [
          'The square is a <strong>civic space</strong> with daily activity and, at times, ceremonies. It is worth not interrupting official events and asking permission when there are identifiable people in the frame.',
          'During the works, some stretches may be closed or have work elements: respect the signs and do not cross restricted areas.',
          'If the aim is to photograph the port, the edge of Muelle Prat offers wide views of the bay. It is worth respecting the areas marked off by works and not entering reserved spaces. If you photograph people, asking permission is the right thing to do, especially in such a busy space. At ceremonies, it is best to observe without interfering.'
        ]
      }
    ],
    faq: [
      {
        q: 'What is the best time to photograph the square?',
        a: 'The morning and the late afternoon usually offer better light over the bay. Avoid the busiest hours if you want clear views.'
      },
      {
        q: 'Can you photograph freely?',
        a: 'It is a public space, but it is worth respecting daily activity and not interrupting ceremonies. If identifiable people appear, ask permission.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Best time' },
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' },
      { key: 'cerro-alegre', label: 'Cerro Alegre' }
    ],
    heroPhoto: 1
  },

  'consejos-visita': {
    key: 'consejos-visita',
    kicker: 'Tips',
    h1: 'Practical tips for the visit',
    title: 'Tips for visiting Plaza Sotomayor, Valparaíso',
    description:
      'Practical tips for visiting Plaza Sotomayor in Valparaíso: footwear, time, works, safety and how to combine the square with the port and the hills.',
    lead: 'A few tips help you make the most of the visit to the square and its surroundings.',
    answer:
      'To visit Plaza Sotomayor, wear comfortable footwear, check the accesses for works, set aside between 45 and 90 minutes for the square alone and combine the walk with the pier and, if you can, the hills. Always confirm unverified data before counting on it.',
    sections: [
      {
        h2: 'Before setting off',
        paragraphs: [
          'Check the <strong>state of the works</strong> and the pedestrian accesses: the municipality announced a first stage of renovation from 1 November 2026, planned for 150 days.',
          'Wear <strong>comfortable footwear</strong> and clothing suited to the weather. The plan and the hills combine irregular pavements and slopes.',
          'Checking the forecast and the state of the works before setting off lets you choose the best moment. Carrying water and sun protection or a windproof layer, according to the season, improves the experience. Matching your footwear and clothing to the season prevents discomfort on a route with stretches in the open air. A flexible plan helps if the weather changes through the day.'
        ]
      },
      {
        h2: 'During the visit',
        paragraphs: [
          'Allow between <strong>45 and 90 minutes</strong> for the square and the port front, and extend to 2–3 hours if you add Muelle Prat and the hills. Respect the ceremonies and the areas restricted by works.',
          'Pay attention to the traffic in the area and the crossings, and keep your belongings safe as in any busy area.',
          'Walking the area without rushing is usually more rewarding than trying to see everything. Saving time for the pier and, if you feel like it, for the hills completes the visit. If the visit feels too short, it can be completed on another day, since the points are close together. What matters is enjoying the area without wearing yourself out.'
        ]
      }
    ],
    faq: [
      {
        q: 'What is worth bringing to visit the square?',
        a: 'Comfortable footwear, water and clothing suited to the weather. The plan and the hills combine irregular pavements and slopes.'
      },
      {
        q: 'Is there anything to check before going?',
        a: 'Yes. It is worth checking the state of the works and the pedestrian accesses, as they can alter the usual route.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Best time' },
      { key: 'cuanto-tiempo', label: 'How long' },
      { key: 'accesibilidad', label: 'Accessibility' }
    ],
    heroPhoto: 0,
    showVisitNotice: true
  },

  // ── F · Before you decide ────────────────────────────────────────────────
  'vale-la-pena': {
    key: 'vale-la-pena',
    kicker: 'Before you decide',
    h1: 'Is it worth visiting Plaza Sotomayor?',
    title: 'Is it worth visiting Plaza Sotomayor? Opinion and context',
    description:
      'Is it worth visiting Plaza Sotomayor in Valparaíso? What the square offers, who it suits best and what to expect from the visit.',
    lead: 'The square is free, central and closely tied to the identity of Valparaíso. For many travellers, it is indeed worth it.',
    answer:
      'Yes, for most visitors it is worth it: it is a free public space, central and representative of Valparaíso, with the monument, the heritage buildings and the port front a few steps away. Its interest is more historic and scenic than entertainment.',
    sections: [
      {
        h2: 'Who it suits best',
        paragraphs: [
          'The square suits well those interested in <strong>naval history</strong>, <strong>heritage</strong> and the <strong>port landscape</strong>, and those who use the city as a base for walking. It also works as a starting point towards the hills.',
          'Anyone looking for a theme park or a large indoor venue will find something different here: a civic square with memory and daily life.',
          'Anyone arriving in the hope of a big amusement park may come away with a different impression; anyone who values heritage and historic memory will find a place with meaning. Adjusting your expectations is part of enjoying it. The value of the square lies in its role in the history and life of the city, rather than in big installations. Those who understand it that way usually leave satisfied.'
        ]
      },
      {
        h2: 'What to expect',
        paragraphs: [
          'Expect an <strong>open space</strong>, with no general entry, that is covered in a short time and that gains if combined with the pier, the neighbourhood and the viewpoints.',
          'The appeal depends partly on the context: understanding what the monument commemorates and what the square represents greatly improves the experience.',
          'The best results come from combining the square with the pier, the neighbourhood and the hills. Seen together, those elements explain why the place is one of the symbols of Valparaíso. A brief visit may be enough to get an idea, and you can return later to go deeper. The square also works well as the first stop of a longer route.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is it worth visiting Plaza Sotomayor?',
        a: 'For most visitors, yes: it is free, central and representative of Valparaíso. Its interest is historic, heritage and scenic, not entertainment.'
      },
      {
        q: 'For what kind of traveller is it most interesting?',
        a: 'For those who appreciate naval history, heritage and the port landscape, and for those who want a comfortable starting point to explore the city on foot.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Best time' },
      { key: 'cuanto-tiempo', label: 'How long' },
      { key: 'horarios-y-entrada', label: 'Opening hours and entry' }
    ],
    heroPhoto: 0
  },

  'mejor-hora': {
    key: 'mejor-hora',
    kicker: 'Before you decide',
    h1: 'What is the best time to go',
    title: 'Best time to visit Plaza Sotomayor, Valparaíso',
    description:
      'What is the best time to visit Plaza Sotomayor: morning and afternoon light, crowds and how the weather and the works influence it.',
    lead: 'The morning and the late afternoon usually offer the best combination of light and atmosphere.',
    answer:
      'The morning lets you walk calmly and the late afternoon offers good light over the bay. It is worth checking the weather and the accesses for works before setting off, because both influence the experience.',
    sections: [
      {
        h2: 'Morning or afternoon',
        paragraphs: [
          'In the <strong>morning</strong> there is usually less crowding and more room to walk the square and the pier calmly. The <strong>late afternoon</strong> brings a warm light over the bay, attractive for photography.',
          'Midday and the busiest times concentrate more people in the area.',
          'Light and crowds change through the day, so there is no single ideal time. Choosing according to what you are after — calm, light for photos or atmosphere — is the best guide. If the aim is photography, it is worth checking the position of the sun and the weather forecast. To avoid crowds, the early hours are usually the quietest.'
        ]
      },
      {
        h2: 'Weather and works',
        paragraphs: [
          'The <strong>weather</strong> shapes the visit: rain or wind takes the edge off the viewpoints and the port front. Check the forecast before fixing the time.',
          'The announced <strong>works</strong> can limit stretches of the square. Check the day\'s pedestrian accesses to avoid unexpected diversions.',
          'The seasons matter too: clear days favour the viewpoints, while windy or rainy ones advise concentrating on the plan. Checking the forecast on the day is advisable. In summer and during holiday periods of the year, the area can be busier at any hour of the day. Choosing weekdays, whenever possible, helps to reduce the crowds.'
        ]
      }
    ],
    faq: [
      {
        q: 'What is the best time to visit the square?',
        a: 'The morning, to walk calmly, and the late afternoon, for the light over the bay. Midday and peak hours concentrate more people.'
      },
      {
        q: 'Does the weather influence the visit?',
        a: 'Yes. Rain or wind makes the port front and the viewpoints far less rewarding. It is worth checking the forecast before fixing the time.'
      }
    ],
    related: [
      { key: 'fotografia', label: 'Photography' },
      { key: 'dias-de-lluvia', label: 'Rainy days' },
      { key: 'vale-la-pena', label: 'Is it worth it?' }
    ],
    heroPhoto: 0
  },

  'cuanto-tiempo': {
    key: 'cuanto-tiempo',
    kicker: 'Before you decide',
    h1: 'How much time to dedicate',
    title: 'How much time to dedicate to Plaza Sotomayor',
    description:
      'How much time to dedicate to Plaza Sotomayor: between 45 and 90 minutes for the square and the port front, or 2–3 hours adding Muelle Prat and the hills.',
    lead: 'The square alone is covered in less than an hour; the surroundings invite you to stay longer.',
    answer:
      'For the square, the monument and the port front, allow between 45 and 90 minutes. If you add Muelle Prat, the Ascensor El Peral and the walks of the hills, set aside between 2 and 3 hours.',
    sections: [
      {
        h2: 'Depending on what you want to do',
        paragraphs: [
          'A visit focused on the <strong>square and the port front</strong> is done in 45–90 minutes. It is enough time for the monument, the heritage buildings and a loop around the pier.',
          'If you add <strong>Muelle Prat, the Ascensor El Peral and the hills</strong>, the ensemble calls for between 2 and 3 hours. A full day allows you to add the viewpoints and the heritage area.',
          'The length depends above all on how much you walk beyond the monumental axis. Adding the pier and the hills multiplies the time, whereas a brief stop at the square barely extends it. If you want to see everything calmly, it is worth setting aside the full day. For a first impression, an hour or two are usually enough.'
        ]
      },
      {
        h2: 'What lengthens or shortens the visit',
        paragraphs: [
          'The <strong>crowds</strong>, the breaks and the weather change the times. With rain or wind, the route tends to shorten.',
          'The works may force detours or longer loops, so it is worth leaving an extra margin.',
          'Leaving a margin of time stops works or crowds from disrupting your plans. If the aim is to carry on to the hills, it is worth setting aside extra time for the climb and the descent. Adding the hills adds at least an hour to the route, depending on how you go up. It is worth deciding in advance what to include and what to leave for another visit.'
        ]
      }
    ],
    faq: [
      {
        q: 'How much time do you need for Plaza Sotomayor?',
        a: 'Between 45 and 90 minutes for the square and the port front. If you add Muelle Prat and the hills, between 2 and 3 hours.'
      },
      {
        q: 'Can you see the square in less than an hour?',
        a: 'Yes. Focusing on the monument, the heritage buildings and a short loop around the pier, less than an hour is enough.'
      }
    ],
    related: [
      { key: 'itinerario-1-hora', label: 'One-hour itinerary' },
      { key: 'itinerario-medio-dia', label: 'Half-day itinerary' },
      { key: 'vale-la-pena', label: 'Is it worth it?' }
    ],
    heroPhoto: 1
  },

  'preguntas-frecuentes': {
    key: 'preguntas-frecuentes',
    kicker: 'Before you decide',
    h1: 'Frequently asked questions',
    title: 'Plaza Sotomayor: frequently asked questions before your visit',
    description:
      'Frequently asked questions about Plaza Sotomayor in Valparaíso: entry, opening hours, length of the visit, how to get there and what to see nearby, with clear answers.',
    lead: 'Quick answers to the most common questions before visiting the square.',
    answer:
      'The square is a free public space opposite Muelle Prat, on the plan of Valparaíso. It is covered in 45–90 minutes, it is easily reached from the Estación Puerto and access can be limited by works, events or indoor premises with their own conditions.',
    sections: [
      {
        h2: 'The essentials before going',
        paragraphs: [
          'The square is located on the <strong>plan of the Barrio Puerto</strong>, opposite Muelle Prat, and its exterior does not require an entry. The tours, the crypt, the museums and the boat rides have separate conditions.',
          'The <strong>access</strong> can be limited by works, civic events or ceremonies. Google Maps showed "24 hours" as third-party data, without guaranteeing access in those situations.',
          'The most common questions concern entry, length, how to get there and what to see nearby. Having clear answers helps you decide how much time to dedicate and how to combine the square with the rest of the area. Checking the latest information is especially useful when the visit depends on the works or on a particular venue. Details of this kind can change from one season to the next.'
        ]
      },
      {
        h2: 'How to organise the visit',
        paragraphs: [
          'With <strong>45 to 90 minutes</strong> you cover the square and the port front; with 2 to 3 hours you add Muelle Prat and the hills. The <strong>Estación Puerto</strong> is the handiest way to arrive.',
          'Just past the square, Muelle Prat, the Barrio Puerto, the Ascensor El Peral and the Paseo Yugoslavo are all within a short stroll. If you are looking for other squares of Valparaíso, they are in different sectors of the city.',
          'The square works best as part of a longer route through the plan and the hills. Organising the visit by zones and checking unverified details before counting on them avoids setbacks. With the square as a reference, organising the rest of the day is straightforward. If doubts arise during the visit, the local information in the area helps to resolve them.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is entry to Plaza Sotomayor free?',
        a: 'The square itself is open to the public, and visiting its exterior calls for no ticket. Guided tours, the crypt, the museums and the boat rides are run separately, each with its own terms.'
      },
      {
        q: 'How much time is worth setting aside?',
        a: 'Between 45 and 90 minutes for the square and the port front; between 2 and 3 hours if you add Muelle Prat, the Ascensor El Peral and the hills.'
      },
      {
        q: 'How do you get to Plaza Sotomayor?',
        a: 'The Estación Puerto, on the Valparaíso–Limache commuter train line, stands a few steps from the square, and urban buses and the trolleybus also serve the plan.'
      },
      {
        q: 'What can you see near the square?',
        a: 'You can link Muelle Prat, the Barrio Puerto, the Ascensor El Peral and the Paseo Yugoslavo on foot, and carry on from there to the Cerros Alegre and Concepción.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Getting there' },
      { key: 'horarios-y-entrada', label: 'Opening hours and entry' },
      { key: 'cuanto-tiempo', label: 'How long' }
    ],
    heroPhoto: 0
  }
};

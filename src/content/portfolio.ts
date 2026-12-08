/* Portfolio pages. Text and gallery images are taken word for word from the live
   professionalneon.ae/portfolio/... pages. Generated once from the live site; edit freely. */

export type PortfolioBlock = { type: "p" | "h3"; text: string };
export type PortfolioPage = {
  slug: string;
  /** Short name used in the banner, breadcrumb and menus. */
  name: string;
  group: "Signage" | "Events" | "More";
  /** <title> exactly as on the live page. */
  title: string;
  heading: string;
  body: PortfolioBlock[];
  /** Original image URL on the live site, and its alt text. */
  gallery: { src: string; alt: string }[];
};

export const portfolioPages: PortfolioPage[] = [
  {
    "slug": "event-backdrop",
    "name": "Event Backdrop",
    "group": "Events",
    "title": "EVENT BACKDROP - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full-service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/events-9-q1wuxb8jl4a2vx7z3scf9j8d5sz66posbtqgzeuisg.jpeg",
        "alt": "Event Backdrop project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/events-11-q1wuxe225mdxur3vnbkaz0iqxyl9tszzc7oxf8qc9s.jpeg",
        "alt": "Event Backdrop project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop-rusibo1xasb121esdpj69j7bmhnl9i7uug53lqa4rk.jpg",
        "alt": "exhibition stand contractor dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop1-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
        "alt": "exhibition stand design company in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop4-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
        "alt": "exhibition stand manufacturers dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop6-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
        "alt": "exhibition stand suppliers in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop7-rusibm68x48gethioopx4joefpwuu40e66u4n6cx40.jpg",
        "alt": "Event Backdrop project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop8-rusibl8eqa7637ivu6bak1wxuc1hmewnu26n5weba8.jpg",
        "alt": "exhibition stand contractor dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop9-rusibl8eqa7637ivu6bak1wxuc1hmewnu26n5weba8.jpg",
        "alt": "exhibition stand contractor in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop11-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
        "alt": "exhibition stand design company in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop14-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
        "alt": "exhibition stand manufacturers dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop15-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
        "alt": "exhibition stand suppliers in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop16-rusibjcqcm4lfzlm55i1f2e0nkar70p75svo7ch3mo.jpg",
        "alt": "exhibition stand contractor dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop17-rusibjcqcm4lfzlm55i1f2e0nkar70p75svo7ch3mo.jpg",
        "alt": "exhibition stand contractor in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/evens-10-q1wuwjz82x8rj8bkiyk8r83zxmpizhokk2te2dyxsw.jpeg",
        "alt": "Event Backdrop project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/event-5-q1wuwmsqnfcmi27h2hs4gpedpsbmmkzrkgrui7ura8.jpeg",
        "alt": "Event Backdrop project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/event-q1wuwpm97xghgw3dm10066orhxxq9oaykuqay1qkrk.jpeg",
        "alt": "Event Backdrop project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/events-2-q1wuwtdlz9lmrbxx02mig5qlvhf74gpvxdc8v5l02o.jpeg",
        "alt": "Event Backdrop project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/events-3-q1wuwx4yqlqs1rsge490q4sg90wnz94t9vy6s9ffds.jpeg",
        "alt": "Event Backdrop project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/events-4-q1wuwz0n49tcozpq3529v4bdfsneenc9y595qtcn1c.jpeg",
        "alt": "Event Backdrop project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/events-6-q1wux1u5orx7ntlmmoa5kllr7y9i1qngyj7m6n8gio.jpeg",
        "alt": "Event Backdrop project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/events-7-q1wux4no9a12mnhj67i1a2w503vlotynyx62mh4a00.jpeg",
        "alt": "Event Backdrop project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/events-8-q1wux7h6ts4xlhdfpqpwzk6is9hpbx9uzb4j2b03hc.jpeg",
        "alt": "Event Backdrop project 23 by Professional Neon"
      }
    ]
  },
  {
    "slug": "3d-letters",
    "name": "3D Letters",
    "group": "Signage",
    "title": "3D LETTERS - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full— service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking2-600x380-1-rusiaa8h8ketypf5glzy3drw52h4xjq2zlkd62bzxc.jpg",
        "alt": "3D Letters project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding10-600x380-1-rusiaa8h8ketypf5glzy3drw52h4xjq2zlkd62bzxc.jpg",
        "alt": "3D Letters project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters1-rusialijiku9u0yrmqvgxaxf9oxjhwyv15e6xdv9uo.jpg",
        "alt": "3D Letters project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters2-rusialijiku9u0yrmqvgxaxf9oxjhwyv15e6xdv9uo.jpg",
        "alt": "3D Letters project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters3-rusiakkpbqszif04s8guct5yob26a7v4p0qpg3wo0w.jpg",
        "alt": "3D Letters project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters4-rusiajmv4wrp6t1hxq27sbei2x6t2irecw37yty274.jpg",
        "alt": "3D Letters project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters5-rusiajmv4wrp6t1hxq27sbei2x6t2irecw37yty274.jpg",
        "alt": "3D Letters project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters6-rusiajmv4wrp6t1hxq27sbei2x6t2irecw37yty274.jpg",
        "alt": "3D Letters project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters7-rusiaip0y2qev72v37nl7tn1hjbfutno0rfqhjzgdc.jpg",
        "alt": "3D Letters project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters8-rusiaip0y2qev72v37nl7tn1hjbfutno0rfqhjzgdc.jpg",
        "alt": "3D Letters project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters10-rusiahr6r8p4jl488p8ynbvkw5g2n4jxoms90a0ujk.jpg",
        "alt": "3D Letters project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters11-rusiahr6r8p4jl488p8ynbvkw5g2n4jxoms90a0ujk.jpg",
        "alt": "3D Letters project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters12-rusiahr6r8p4jl488p8ynbvkw5g2n4jxoms90a0ujk.jpg",
        "alt": "3D Letters project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters13-rusiagtckenu7z5le6uc2u44arkpffg7ci4rj028ps.jpg",
        "alt": "3D Letters project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters14-rusiagtckenu7z5le6uc2u44arkpffg7ci4rj028ps.jpg",
        "alt": "3D Letters project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters15-rusiafvidkmjwd6yjofpiccnpdpc7qch0dha1q3mw0.jpg",
        "alt": "3D Letters project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters16-rusiafvidkmjwd6yjofpiccnpdpc7qch0dha1q3mw0.jpg",
        "alt": "3D Letters project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters35-rusiaexo6ql9kr8bp612xul73ztz018qo8tskg5128.jpg",
        "alt": "3D Letters project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters36-rusiaexo6ql9kr8bp612xul73ztz018qo8tskg5128.jpg",
        "alt": "3D Letters project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters37-rusiaexo6ql9kr8bp612xul73ztz018qo8tskg5128.jpg",
        "alt": "3D Letters project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters38-rusiadztzwjz959ounmgdctqilylsc50c46b366f8g.jpg",
        "alt": "3D Letters project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters39-rusiadztzwjz959ounmgdctqilylsc50c46b366f8g.jpg",
        "alt": "3D Letters project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory6-600x380-1-rusiad1zt2ioxjb2057tsv29x838kn19zzitlw7teo.jpg",
        "alt": "3D Letters project 23 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory14-600x380-1-rusiad1zt2ioxjb2057tsv29x838kn19zzitlw7teo.jpg",
        "alt": "3D Letters project 24 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign2-600x380-1-rusiad1zt2ioxjb2057tsv29x838kn19zzitlw7teo.jpg",
        "alt": "3D Letters project 25 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign18-pxejdpu4fwwhfdw13qjj1kav1i2na1x54wmtrez6ao.jpg",
        "alt": "3D Letters project 26 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution5-600x380-1-rusiac45m8helxcf5mt78datbu7vcxxjnuvc4m97kw.jpg",
        "alt": "3D Letters project 27 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign15-600x380-1-rusiac45m8helxcf5mt78datbu7vcxxjnuvc4m97kw.jpg",
        "alt": "3D Letters project 28 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign3-600x380-1-rusiab6bfeg4abdsb4eknvjcqgci58ttbq7uncalr4.jpg",
        "alt": "3D Letters project 29 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign10-600x380-1-rusiab6bfeg4abdsb4eknvjcqgci58ttbq7uncalr4.jpg",
        "alt": "3D Letters project 30 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Restuarant-Sign13-600x380-1-rusiaa8h8ketypf5glzy3drw52h4xjq2zlkd62bzxc.jpg",
        "alt": "3D Letters project 31 by Professional Neon"
      }
    ]
  },
  {
    "slug": "acrylic-sign",
    "name": "Acrylic Signs",
    "group": "Signage",
    "title": "ACRYLIC SIGN - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full- service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign29-rusi8j9aio0mctymocrxybo0c93jlts2exuu0ixdi8.jpg",
        "alt": "Acrylic Signs project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign30-rusi8j9aio0mctymocrxybo0c93jlts2exuu0ixdi8.jpg",
        "alt": "Acrylic Signs project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign1-rusi8tliluerwjjlzz8u7r22vhokyhx44d16aki1ls.jpg",
        "alt": "Acrylic Signs project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign2-rusi8tliluerwjjlzz8u7r22vhokyhx44d16aki1ls.jpg",
        "alt": "Acrylic Signs project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign3-rusi8tliluerwjjlzz8u7r22vhokyhx44d16aki1ls.jpg",
        "alt": "Acrylic Signs project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign4-rusi8snof0dhkxkz5gu7n9ama3t7qstds8dotajfs0.jpg",
        "alt": "Acrylic Signs project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign5-rusi8snof0dhkxkz5gu7n9ama3t7qstds8dotajfs0.jpg",
        "alt": "Acrylic Signs project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign6-rusi8rpu86c79bmcayfl2rj5opxuj3png3q7c0kty8.jpg",
        "alt": "Acrylic Signs project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign7-rusi8rpu86c79bmcayfl2rj5opxuj3png3q7c0kty8.jpg",
        "alt": "Acrylic Signs project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign8-rusi8rpu86c79bmcayfl2rj5opxuj3png3q7c0kty8.jpg",
        "alt": "Acrylic Signs project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign9-rusi8qs01cawxpnpgg0yi9rp3c2hbelx3z2puqm84g.jpg",
        "alt": "Acrylic Signs project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign10-rusi8qs01cawxpnpgg0yi9rp3c2hbelx3z2puqm84g.jpg",
        "alt": "Acrylic Signs project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign11-rusi8pu5ui9mm3p2lxmbxs08hy743pi6ruf8dgnmao.jpg",
        "alt": "Acrylic Signs project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign12-rusi8pu5ui9mm3p2lxmbxs08hy743pi6ruf8dgnmao.jpg",
        "alt": "Acrylic Signs project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign13-rusi8pu5ui9mm3p2lxmbxs08hy743pi6ruf8dgnmao.jpg",
        "alt": "Acrylic Signs project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign14-rusi8owbno8cahqfrf7pda8rwkbqw0egfprqw6p0gw.jpg",
        "alt": "Acrylic Signs project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign15-rusi8owbno8cahqfrf7pda8rwkbqw0egfprqw6p0gw.jpg",
        "alt": "Acrylic Signs project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign16-rusi8nyhgu71yvrswwt2sshbb6gdobaq3l49ewqen4.jpg",
        "alt": "Acrylic Signs project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign17-rusi8nyhgu71yvrswwt2sshbb6gdobaq3l49ewqen4.jpg",
        "alt": "Acrylic Signs project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign18-rusi8nyhgu71yvrswwt2sshbb6gdobaq3l49ewqen4.jpg",
        "alt": "Acrylic Signs project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign19-rusi8n0na05rn9t62eeg8apupsl0gm6zrggrxmrstc.jpg",
        "alt": "Acrylic Signs project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign20-rusi8n0na05rn9t62eeg8apupsl0gm6zrggrxmrstc.jpg",
        "alt": "Acrylic Signs project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign21-rusi8m2t364hbnuj7vztnsye4epn8x39fbtagct6zk.jpg",
        "alt": "Acrylic Signs project 23 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign22-rusi8m2t364hbnuj7vztnsye4epn8x39fbtagct6zk.jpg",
        "alt": "Acrylic Signs project 24 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign23-1-rusi8l4ywc3701vwddl73b6xj0ua17zj375sz2ul5s.jpg",
        "alt": "Acrylic Signs project 25 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign23-rusi8l4ywc3701vwddl73b6xj0ua17zj375sz2ul5s.jpg",
        "alt": "Acrylic Signs project 26 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign26-rusi8l4ywc3701vwddl73b6xj0ua17zj375sz2ul5s.jpg",
        "alt": "Acrylic Signs project 27 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign27-rusi8k74pi1wofx9iv6kitfgxmywtivsr2ibhsvzc0.jpg",
        "alt": "Acrylic Signs project 28 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign28-rusi8k74pi1wofx9iv6kitfgxmywtivsr2ibhsvzc0.jpg",
        "alt": "Acrylic Signs project 29 by Professional Neon"
      }
    ]
  },
  {
    "slug": "external-signage",
    "name": "External Signage",
    "group": "Signage",
    "title": "EXTERNAL SIGNAGE - Professional Neon",
    "heading": "DURABLE, ATTRACTIVE OUTDOOR SIGNAGE FOR DUBAI",
    "body": [
      {
        "type": "p",
        "text": "The right choice for every brief. Professional Neon produces high-quality exterior advertising solutions for businesses across a diverse range of industries, helping everyone better market their products and services. With experience working with both the largest, most established corporations and the smallest, newest companies, we can develop the ideal solution for your signage needs."
      },
      {
        "type": "p",
        "text": "We understand that the need for on-brand, eye-catching signage is universal, so we strive to offer a diverse range of packages to suit the requirements of organisations of every size and on every budget. We will work in close collaboration with you to develop a tailored solution that cost-effectively raises the profile of your business, helping you increase customer awareness of your product or service. Browse our portfolio and find out what we’ve achieved in the past."
      },
      {
        "type": "h3",
        "text": "REACHING YOUR CUSTOMERS WHEREVER THEY ARE"
      },
      {
        "type": "p",
        "text": "Our outdoor signage is custom-made for your building and your brand. We begin each project with an in-depth consultation with you and other stakeholders, working to understand your brand’s philosophy and the physical needs of the space. From there, we’ll collaborate with you on the design of the sign, ensuring at every step that it is reflective of existing branding."
      },
      {
        "type": "p",
        "text": "Our manufacturing operations are conducted in-house at our fully-equipped workshop, utilising the latest in computer-controlled fabrication technology to deliver an exceptional standard of quality, precision and durability."
      },
      {
        "type": "p",
        "text": "Afterwards, we will begin installation as quickly as possible, ensuring that you can enjoy your new façade sooner, not later."
      },
      {
        "type": "h3",
        "text": "DELIVERING SUPERIOR RESULTS"
      },
      {
        "type": "p",
        "text": "Professional Neon has extensive experience providing interior and exterior signage for companies across a diverse range of industries. Make the right choice for your business and get in touch with us today at our Dubai office on +97165 442282 or via email at info@professionalneon.ae."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/construction-4-rotated-rushw02re6uzk05zuxr0phir7avcz40wowprnpicgw.jpeg",
        "alt": "External Signage project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/construction-sign-rotated-rushw02re6uzk05zuxr0phir7avcz40wowprnpicgw.jpeg",
        "alt": "External Signage project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-1-q1yi10olucy7jilwsi0gdm4t71s3xmjc6zw6pw2q3k.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-2-q1yi12ka810s6qj6hitpilnqdtiud0qsv975ofzxr4.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-3-q1yi14fylp3ctygg6jmynl6nkl9ksey9jii4mzx5eo.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-4-rushw8jb3p6kghtphjentxdwjrpnwdyhq2l4z75sww.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-5-rushw7lgwv5a4vv2n1019fmfyduaoourdxxnhx7734.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-8-q1yi1cwib7exqg45t5als11sx23vpovukodhyhkluo.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-9-q1yi1es6ovhido1fi63ux0kq3tum533b8xogx1hti8.jpeg",
        "alt": "External Signage project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-11-q1yi1jhdn1nxzpulqq4zrhe12r7g7klyxkxwbfaun4.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-15-rushw6nmq13zt9wfsileoxuzczyxgzr11ta60n8l9c.jpeg",
        "alt": "External Signage project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-18-q1yi1ttlq823jffl2clw0ws3lzshk8r0n048lgviqo.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-q1yi1wn4aq5yi9bhlvtrqe2he5el7c27ne2p1arc80.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/light-box-signage-rushw1yfruxk7839jyk9uh1oe2m3ei8dd60qm9fk4g.jpeg",
        "alt": "light box signage"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/lightbox-signage-rushw10ll0w9vm4mpg5n9za7soqq6t4n11d94zgyao.jpeg",
        "alt": "External Signage project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/cons-rotated-rushw10ll0w9vm4mpg5n9za7soqq6t4n11d94zgyao.jpeg",
        "alt": "External Signage project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/const-rotated-rushw10ll0w9vm4mpg5n9za7soqq6t4n11d94zgyao.jpeg",
        "alt": "External Signage project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/constr-rotated-rushw02re6uzk05zuxr0phir7avcz40wowprnpicgw.jpeg",
        "alt": "External Signage project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/construction-2-rotated-rushw02re6uzk05zuxr0phir7avcz40wowprnpicgw.jpeg",
        "alt": "External Signage project 19 by Professional Neon"
      }
    ]
  },
  {
    "slug": "building-directory-sign",
    "name": "Building & Directory Signs",
    "group": "Signage",
    "title": "BUILDING & DIRECTORY SIGN - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full— service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-stiker-9-rushw1yfruxk7839jyk9uh1oe2m3ei8dd60qm9fk4g.jpeg",
        "alt": "Building & Directory Signs project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/roll-up-2-q1yivo74puwu5q2zsr0govnylep0ya87qps84qmj6o.jpeg",
        "alt": "Building & Directory Signs project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters12-600x380-1-rusia1rxj23927rfu0cayxwqslmu09shyfozukojhc.jpg",
        "alt": "Building & Directory Signs project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign13-600x380-2-rusia1rxj23927rfu0cayxwqslmu09shyfozukojhc.jpg",
        "alt": "Building & Directory Signs project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory1-rusia0u3c81yqlsszhxoeg5a77rgskormb1idapxnk.jpg",
        "alt": "Building & Directory Signs project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory2-rusia0u3c81yqlsszhxoeg5a77rgskormb1idapxnk.jpg",
        "alt": "Building & Directory Signs project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory3-rusia0u3c81yqlsszhxoeg5a77rgskormb1idapxnk.jpg",
        "alt": "Building & Directory Signs project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory4-rusi9zw95e0oezu64zj1tydtltw3kvl1a6e0w0rbts.jpg",
        "alt": "Building & Directory Signs project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory5-rusi9zw95e0oezu64zj1tydtltw3kvl1a6e0w0rbts.jpg",
        "alt": "Building & Directory Signs project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory6-1-rusi9yyeyjze3dvjah4f9gmd0g0qd6hay1qjeqsq00.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory7-rusi9yyeyjze3dvjah4f9gmd0g0qd6hay1qjeqsq00.jpg",
        "alt": "Building & Directory Signs project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory8-rusi9yyeyjze3dvjah4f9gmd0g0qd6hay1qjeqsq00.jpg",
        "alt": "Building & Directory Signs project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory9-rusi9y0krpy3rrwwfypsoyuwf25d5hdklx31xgu468.jpg",
        "alt": "Building & Directory Signs project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory10-rusi9y0krpy3rrwwfypsoyuwf25d5hdklx31xgu468.jpg",
        "alt": "Building & Directory Signs project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory11-rusi9x2qkvwtg5y9lgb64h3fto9zxs9u9sfkg6vicg.jpg",
        "alt": "Building & Directory Signs project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory12-rusi9x2qkvwtg5y9lgb64h3fto9zxs9u9sfkg6vicg.jpg",
        "alt": "Building & Directory Signs project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory13-rusi9x2qkvwtg5y9lgb64h3fto9zxs9u9sfkg6vicg.jpg",
        "alt": "Building & Directory Signs project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory14-pxekk1ii6cua7aesyj5rtdt1z3gmvey1ae4woy804g.jpg",
        "alt": "Building & Directory Signs project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory15-rusi9w4we1vj4jzmqxwjjzbz8aemq363xns2ywwwio.jpg",
        "alt": "Building & Directory Signs project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory16-rusi9v7277u8sy0zwfhwzhkimwj9ie2dlj4lhmyaow.jpg",
        "alt": "Building & Directory Signs project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory17-rusi9v7277u8sy0zwfhwzhkimwj9ie2dlj4lhmyaow.jpg",
        "alt": "Building & Directory Signs project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory18-rusi9v7277u8sy0zwfhwzhkimwj9ie2dlj4lhmyaow.jpg",
        "alt": "Building & Directory Signs project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory19-rusi9u980dsyhc2d1x3aezt21inwaoyn9eh40czov4.jpg",
        "alt": "Building & Directory Signs project 23 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory20-rusi9u980dsyhc2d1x3aezt21inwaoyn9eh40czov4.jpg",
        "alt": "Building & Directory Signs project 24 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory21-rusi9u980dsyhc2d1x3aezt21inwaoyn9eh40czov4.jpg",
        "alt": "Building & Directory Signs project 25 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory22-rusi9tbdtjro5q3q7eonui1lg4sj2zuwx9tmj3131c.jpg",
        "alt": "Building & Directory Signs project 26 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory23-rusi9tbdtjro5q3q7eonui1lg4sj2zuwx9tmj3131c.jpg",
        "alt": "Building & Directory Signs project 27 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign2-600x380-1-1-rusi9sdjmpqdu453cwa1a0a4uqx5var6l5651t2h7k.jpg",
        "alt": "Building & Directory Signs project 28 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign18-1-1-pxekkhhrejg5onrld82fhrrw2n9vi9ph0l85unkb6o.jpg",
        "alt": "Building & Directory Signs project 29 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution5-600x380-1-2-rusi9sdjmpqdu453cwa1a0a4uqx5var6l5651t2h7k.jpg",
        "alt": "Building & Directory Signs project 30 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Hoarding1-rusi9rfpfvp3ii6gidvepiio9d1snlng90inkj3vds.jpg",
        "alt": "Building & Directory Signs project 31 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign15-600x380-1-2-rusi9rfpfvp3ii6gidvepiio9d1snlng90inkj3vds.jpg",
        "alt": "Building & Directory Signs project 32 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign3-600x380-1-1-rusi9rfpfvp3ii6gidvepiio9d1snlng90inkj3vds.jpg",
        "alt": "Building & Directory Signs project 33 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign10-600x380-1-2-rusi9qhv91nt6w7tnvgs50r7nz6ffwjpwvv63959k0.jpg",
        "alt": "Building & Directory Signs project 34 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Restuarant-Sign13-600x380-1-2-rusi9qhv91nt6w7tnvgs50r7nz6ffwjpwvv63959k0.jpg",
        "alt": "Building & Directory Signs project 35 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking2-600x380-1-2-rusi9pk127miva96td25kizr2lb287fzkr7olz6nq8.jpg",
        "alt": "Building & Directory Signs project 36 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding10-600x380-1-2-rusi9pk127miva96td25kizr2lb287fzkr7olz6nq8.jpg",
        "alt": "Building & Directory Signs project 37 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-sign-9-rushw4rycd1f61z63hs5jyc268871ljkdjz723bdls.jpeg",
        "alt": "Building & Directory Signs project 38 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-signboard-q1yih7gjjn3zhr3e9hx5bj2lhxzohysx34d89g2mxs.jpeg",
        "alt": "Building & Directory Signs project 39 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-sticker-4-rushw3u45j04ug0j8zdizgklkucttwfu1fbpktcrs0.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/siganage-21-rushw3u45j04ug0j8zdizgklkucttwfu1fbpktcrs0.jpeg",
        "alt": "Building & Directory Signs project 41 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-sticker-7-rushw3u45j04ug0j8zdizgklkucttwfu1fbpktcrs0.jpeg",
        "alt": "Building & Directory Signs project 42 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-sticker-9-rushw3u45j04ug0j8zdizgklkucttwfu1fbpktcrs0.jpeg",
        "alt": "Building & Directory Signs project 43 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-sticker-11-rushw3u45j04ug0j8zdizgklkucttwfu1fbpktcrs0.jpeg",
        "alt": "Building & Directory Signs project 44 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-sticker-12-rushw2w9yoyuiu1wegyweyt4zghgm7c3pao83je5y8.jpeg",
        "alt": "Building & Directory Signs project 45 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-sticker-rushw2w9yoyuiu1wegyweyt4zghgm7c3pao83je5y8.jpeg",
        "alt": "Building & Directory Signs project 46 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/indoor-stickr-12-rushw2w9yoyuiu1wegyweyt4zghgm7c3pao83je5y8.jpeg",
        "alt": "Building & Directory Signs project 47 by Professional Neon"
      }
    ]
  },
  {
    "slug": "construction-sign",
    "name": "Construction Signs",
    "group": "Signage",
    "title": "CONSTRUCTION SIGN - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full— service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking2-600x380-1-1-rusia4lg3k7411ncdjk6of74kr8xnd3oytngaekcyo.jpg",
        "alt": "Construction Signs project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding10-600x380-1-1-rusia4lg3k7411ncdjk6of74kr8xnd3oytngaekcyo.jpg",
        "alt": "Construction Signs project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign13-600x380-1-rusia9an1qdjn3gim3lbiw0fjolrpumcngwvosde3k.jpg",
        "alt": "Construction Signs project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory6-rusia9an1qdjn3gim3lbiw0fjolrpumcngwvosde3k.jpg",
        "alt": "Construction Signs project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory14-600x380-1-1-rusia9an1qdjn3gim3lbiw0fjolrpumcngwvosde3k.jpg",
        "alt": "Construction Signs project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign1-rusia8csuwc9bhhvrl6oye8yyaqei5imbc9e7ies9s.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign2-rusia8csuwc9bhhvrl6oye8yyaqei5imbc9e7ies9s.jpg",
        "alt": "Construction Signs project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign3-1-rusia8csuwc9bhhvrl6oye8yyaqei5imbc9e7ies9s.jpg",
        "alt": "temporary construction fence"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign5-1-rusia7eyo2ayzvj8x2s2dwhicwv1agevz7lwq8g6g0.jpg",
        "alt": "Construction Signs project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign7-rusia7eyo2ayzvj8x2s2dwhicwv1agevz7lwq8g6g0.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign8-rusia6h4h89oo9km2kdfteq1rizo2rb5n2yf8yhkm8.jpg",
        "alt": "temporary fencing construction site"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign18-1-pxejn63p5xua685rwtmh46fq2zhiohfz3oslhkynq8.jpg",
        "alt": "Construction Signs project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution5-600x380-1-1-rusia6h4h89oo9km2kdfteq1rizo2rb5n2yf8yhkm8.jpg",
        "alt": "Construction Signs project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign15-600x380-1-1-rusia5jaae8ecnlz81yt8wyl654av27fayaxroiysg.jpg",
        "alt": "Construction Signs project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign10-600x380-1-1-rusia5jaae8ecnlz81yt8wyl654av27fayaxroiysg.jpg",
        "alt": "Construction Signs project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Restuarant-Sign13-600x380-1-1-rusia5jaae8ecnlz81yt8wyl654av27fayaxroiysg.jpg",
        "alt": "Construction Signs project 16 by Professional Neon"
      }
    ]
  },
  {
    "slug": "directional-sign",
    "name": "Directional Signs",
    "group": "Signage",
    "title": "DIRECTIONAL SIGN - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full— service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Restuarant-Sign13-600x380-2-rusi9aim0v1xpiv196k4gmsdkfd6t1sa6orwxjsyhs.jpg",
        "alt": "Directional Signs project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding10-600x380-1-3-rusi9aim0v1xpiv196k4gmsdkfd6t1sa6orwxjsyhs.jpg",
        "alt": "temporary construction fence"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters12-600x380-2-rusi9om6vdl8joajyunj018ah7fp0ic98mk74p81wg.jpg",
        "alt": "Directional Signs project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign13-600x380-1-1-rusi9om6vdl8joajyunj018ah7fp0ic98mk74p81wg.jpg",
        "alt": "Directional Signs project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory14-600x380-4-rusi9om6vdl8joajyunj018ah7fp0ic98mk74p81wg.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign2-600x380-1-2-rusi9nocojjy82bx4c8wfjgtvtkbst8iwhwpnf9g2o.jpg",
        "alt": "temporary fencing construction site"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign1-rusi9nocojjy82bx4c8wfjgtvtkbst8iwhwpnf9g2o.jpg",
        "alt": "Directional Signs project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign2-rusi9mqihpinwgda9tu9v1pdafoyl44skd9865au8w.jpg",
        "alt": "Directional Signs project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign3-rusi9mqihpinwgda9tu9v1pdafoyl44skd9865au8w.jpg",
        "alt": "Directional Signs project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign5-rusi9mqihpinwgda9tu9v1pdafoyl44skd9865au8w.jpg",
        "alt": "Directional Signs project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign6-rusi9lsoavhdkuenfbfnajxwp1tldf1288lqovc8f4.jpg",
        "alt": "Directional Signs project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign7-rusi9lsoavhdkuenfbfnajxwp1tldf1288lqovc8f4.jpg",
        "alt": "Directional Signs project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign8-rusi9kuu41g398g0kt10q26g3ny85pxbw3y97ldmlc.jpg",
        "alt": "Directional Signs project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign9-rusi9kuu41g398g0kt10q26g3ny85pxbw3y97ldmlc.jpg",
        "alt": "Directional Signs project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign10-rusi9jwzx7esxmhdqame5kezia2uy0tljzarqbf0rk.jpg",
        "alt": "Directional Signs project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign11-rusi9jwzx7esxmhdqame5kezia2uy0tljzarqbf0rk.jpg",
        "alt": "Directional Signs project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign12-rusi9iz5qddim0iqvs7rl2niww7hqbpv7una91gexs.jpg",
        "alt": "Directional Signs project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign13-rusi9h3hcpaxyslh6reig34lq4graxiejlcbahj7a8.jpg",
        "alt": "Directional Signs project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign14-rusi9g5n5v9nn6muc8zvvld54qle38eo7gott7klgg.jpg",
        "alt": "Directional Signs project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign15-rusi9f7sz18dbko7hql9b3lojcq0vjaxvc1cbxlzmo.jpg",
        "alt": "Directional Signs project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign16-rusi9e9ys772zypkn86mqlu7xyunnu77j7duunndsw.jpg",
        "alt": "Directional Signs project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign17-rusi9dc4ld5socqxsps0642rckzag53h72qdddorz4.jpg",
        "alt": "Directional Signs project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign18-1-2-pxel8aqkjg1nt16ebim6nrg9u1wmi88oag6zj099k0.jpg",
        "alt": "temporary construction fence"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign19-rusi9ceaej4icqsay7ddlmbar73x8fzquy2vw3q65c.jpg",
        "alt": "Directional Signs project 24 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign20-rusi9ceaej4icqsay7ddlmbar73x8fzquy2vw3q65c.jpg",
        "alt": "Directional Signs project 25 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution5-600x380-1-3-rusi9bgg7p3814to3oyr14ju5t8k0qw0itfeetrkbk.jpg",
        "alt": "temporary construction fencing"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign15-600x380-1-3-rusi9bgg7p3814to3oyr14ju5t8k0qw0itfeetrkbk.jpg",
        "alt": "Directional Signs project 27 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign3-600x380-1-2-rusi9bgg7p3814to3oyr14ju5t8k0qw0itfeetrkbk.jpg",
        "alt": "Directional Signs project 28 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign10-600x380-1-3-rusi9aim0v1xpiv196k4gmsdkfd6t1sa6orwxjsyhs.jpg",
        "alt": "Directional Signs project 29 by Professional Neon"
      }
    ]
  },
  {
    "slug": "emg-caution-signs",
    "name": "EMG & Caution Signs",
    "group": "Signage",
    "title": "EMG & CAUTION SIGNS - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full- service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution16-rusi94vkvuu7rv38644d1o7m044ziv5w5wv01w1bj4.jpg",
        "alt": "EMG & Caution Signs project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution17-rusi94vkvuu7rv38644d1o7m044ziv5w5wv01w1bj4.jpg",
        "alt": "EMG & Caution Signs project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution1-rusi99kru10ndwweeo5hw50wz1htlcojuk4fg9uco0.jpg",
        "alt": "EMG & Caution Signs project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution2-rusi99kru10ndwweeo5hw50wz1htlcojuk4fg9uco0.jpg",
        "alt": "EMG & Caution Signs project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution3-rusi99kru10ndwweeo5hw50wz1htlcojuk4fg9uco0.jpg",
        "alt": "EMG & Caution Signs project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution5-rusi98mxn6zd2axrk5qvbn9gdnmgdnktifgxyzvqu8.jpg",
        "alt": "EMG & Caution Signs project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution6-rusi98mxn6zd2axrk5qvbn9gdnmgdnktifgxyzvqu8.jpg",
        "alt": "EMG & Caution Signs project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution7-rusi97p3gcy2qoz4pnc8r5hzs9r35yh36atghpx50g.jpg",
        "alt": "EMG & Caution Signs project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution8-rusi97p3gcy2qoz4pnc8r5hzs9r35yh36atghpx50g.jpg",
        "alt": "EMG & Caution Signs project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution9-rusi97p3gcy2qoz4pnc8r5hzs9r35yh36atghpx50g.jpg",
        "alt": "EMG & Caution Signs project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution10-rusi96r99iwsf30hv4xm6nqj6vvpy9dcu65z0fyj6o.jpg",
        "alt": "EMG & Caution Signs project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution11-rusi96r99iwsf30hv4xm6nqj6vvpy9dcu65z0fyj6o.jpg",
        "alt": "EMG & Caution Signs project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution12-rusi95tf2ovi3h1v0mizm5z2li0cqk9mi1ihj5zxcw.jpg",
        "alt": "EMG & Caution Signs project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution13-rusi95tf2ovi3h1v0mizm5z2li0cqk9mi1ihj5zxcw.jpg",
        "alt": "EMG & Caution Signs project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution14-rusi95tf2ovi3h1v0mizm5z2li0cqk9mi1ihj5zxcw.jpg",
        "alt": "EMG & Caution Signs project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution15-rusi94vkvuu7rv38644d1o7m044ziv5w5wv01w1bj4.jpg",
        "alt": "EMG & Caution Signs project 16 by Professional Neon"
      }
    ]
  },
  {
    "slug": "traffic-car-parking-signs",
    "name": "Traffic & Car Parking Sign",
    "group": "Signage",
    "title": "TRAFFIC & CAR PARKING SIGNS - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full— service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/traffic-sign-rusi5vdr5kddgltw87bzvzuzqy83sp7g1rbb2avj4w.jpeg",
        "alt": "Traffic & Car Parking Sign project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/traffic-sign3-q1yhoyf64wfqjo4p8aatdnpur18j5gncjahv01yly8.jpeg",
        "alt": "Traffic & Car Parking Sign project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking1-rusi93xqp0sxg94lblpqh6g5eq9mb625ts7ikm2ppc.jpg",
        "alt": "Traffic & Car Parking Sign project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking2-rusi93xqp0sxg94lblpqh6g5eq9mb625ts7ikm2ppc.jpg",
        "alt": "Traffic & Car Parking Sign project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking3-rusi92zwi6rn4n5yh3b3woootce93gyfhnk13c43vk.jpg",
        "alt": "Traffic & Car Parking Sign project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking4-rusi92zwi6rn4n5yh3b3woootce93gyfhnk13c43vk.jpg",
        "alt": "Traffic & Car Parking Sign project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking5-rusi92zwi6rn4n5yh3b3woootce93gyfhnk13c43vk.jpg",
        "alt": "Traffic & Car Parking Sign project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking6-rusi9222bcqct17bmkwhc6x87yivvrup5iwjm25i1s.jpg",
        "alt": "Traffic & Car Parking Sign project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking7-rusi9222bcqct17bmkwhc6x87yivvrup5iwjm25i1s.jpg",
        "alt": "Traffic & Car Parking Sign project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking8-rusi91484ip2hf8os2hurp5rmknio2qyte924s6w80.jpg",
        "alt": "Traffic & Car Parking Sign project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking9-rusi91484ip2hf8os2hurp5rmknio2qyte924s6w80.jpg",
        "alt": "Traffic & Car Parking Sign project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking11-1-rusi91484ip2hf8os2hurp5rmknio2qyte924s6w80.jpg",
        "alt": "Traffic & Car Parking Sign project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking11-rusi906dxons5ta1xk3877eb16s5gdn8h9lkni8ae8.jpg",
        "alt": "Traffic & Car Parking Sign project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/instruction-sign-5-rusi5wblceens7sj2pqmghmgcc3h0eb6dvysjku4yo.jpeg",
        "alt": "Traffic & Car Parking Sign project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/instruction-signboard-rusi5wblceens7sj2pqmghmgcc3h0eb6dvysjku4yo.jpeg",
        "alt": "Traffic & Car Parking Sign project 15 by Professional Neon"
      }
    ]
  },
  {
    "slug": "restaurant-sign",
    "name": "Restaurant Sign",
    "group": "Signage",
    "title": "RESTAURANT SIGN - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full- service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign10-600x380-2-rusi7vrbrt4gakwrhkm9pzlhhmbd9e6rzpjp0lw7ts.jpg",
        "alt": "Restaurant Sign project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Restuarant-Sign13-600x380-3-1-rusi7vrbrt4gakwrhkm9pzlhhmbd9e6rzpjp0lw7ts.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign1-1-rusi87z88nl6hif0i7wf4eih7mn51gjade1097e3kw.jpg",
        "alt": "Restaurant Sign project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign2-1-rusi87z88nl6hif0i7wf4eih7mn51gjade1097e3kw.jpg",
        "alt": "Restaurant Sign project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign3-1-rusi871e1tjw5wgdnphsjwr0m8rrtrfk19dirxfhr4.jpg",
        "alt": "Restaurant Sign project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign4-1-rusi871e1tjw5wgdnphsjwr0m8rrtrfk19dirxfhr4.jpg",
        "alt": "Restaurant Sign project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign5-1-rusi871e1tjw5wgdnphsjwr0m8rrtrfk19dirxfhr4.jpg",
        "alt": "Restaurant Sign project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign6-1-rusi863juziluahqt735zezk0uwem2btp4q1angvxc.jpg",
        "alt": "Restaurant Sign project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign7-1-rusi863juziluahqt735zezk0uwem2btp4q1angvxc.jpg",
        "alt": "Restaurant Sign project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign8-1-rusi863juziluahqt735zezk0uwem2btp4q1angvxc.jpg",
        "alt": "Restaurant Sign project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign9-1-rusi855po5hbioj3yoojex83fh11ed83d02jtdia3k.jpg",
        "alt": "Restaurant Sign project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign10-1-rusi855po5hbioj3yoojex83fh11ed83d02jtdia3k.jpg",
        "alt": "Restaurant Sign project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign11-1-rusi847vhbg172kh469wufgmu35o6o4d0vf2c3jo9s.jpg",
        "alt": "Restaurant Sign project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign12-1-rusi847vhbg172kh469wufgmu35o6o4d0vf2c3jo9s.jpg",
        "alt": "Restaurant Sign project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign13-1-rusi83a1aheqvglu9nva9xp68paayz0moqrkutl2g0.jpg",
        "alt": "Restaurant Sign project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign13-600x380-1-2-rusi83a1aheqvglu9nva9xp68paayz0moqrkutl2g0.jpg",
        "alt": "temporary construction fencing"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign14-1-rusi83a1aheqvglu9nva9xp68paayz0moqrkutl2g0.jpg",
        "alt": "Restaurant Sign project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign15-1-rusi82c73ndgjun7f5gnpfxpnbexr9wwcm43djmgm8.jpg",
        "alt": "Restaurant Sign project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign16-1-rusi82c73ndgjun7f5gnpfxpnbexr9wwcm43djmgm8.jpg",
        "alt": "Restaurant Sign project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign17-1-rusi81ecwtc688okkn214y691xjkjkt60hglw9nusg.jpg",
        "alt": "Restaurant Sign project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign18-1-rusi81ecwtc688okkn214y691xjkjkt60hglw9nusg.jpg",
        "alt": "Restaurant Sign project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign19-1-rusi81ecwtc688okkn214y691xjkjkt60hglw9nusg.jpg",
        "alt": "Restaurant Sign project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign20-1-rusi80gipzavwmpxq4nekgesgjo7bvpfoct4ezp8yo.jpg",
        "alt": "Restaurant Sign project 23 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign21-1-rusi80gipzavwmpxq4nekgesgjo7bvpfoct4ezp8yo.jpg",
        "alt": "Restaurant Sign project 24 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign22-1-rusi7zioj59ll0ravm8rzynbv5su46lpc85mxpqn4w.jpg",
        "alt": "Restaurant Sign project 25 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign23-2-rusi7zioj59ll0ravm8rzynbv5su46lpc85mxpqn4w.jpg",
        "alt": "Restaurant Sign project 26 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign24-rusi7ykucb8b9eso13u5fgvv9rxgwhhz03i5gfs1b4.jpg",
        "alt": "Restaurant Sign project 27 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign26-1-rusi7ykucb8b9eso13u5fgvv9rxgwhhz03i5gfs1b4.jpg",
        "alt": "Restaurant Sign project 28 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign27-1-rusi7ykucb8b9eso13u5fgvv9rxgwhhz03i5gfs1b4.jpg",
        "alt": "Restaurant Sign project 29 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign28-1-rusi7xn05h70xsu16lfiuz4eoe23ose8nyunz5tfhc.jpg",
        "alt": "Restaurant Sign project 30 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign29-1-rusi7xn05h70xsu16lfiuz4eoe23ose8nyunz5tfhc.jpg",
        "alt": "Restaurant Sign project 31 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign30-1-rusi7wp5yn5qm6vec30wahcy306qh3aibu76hvutnk.jpg",
        "alt": "Restaurant Sign project 32 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign15-600x380-1-5-rusi7wp5yn5qm6vec30wahcy306qh3aibu76hvutnk.jpg",
        "alt": "Restaurant Sign project 33 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign10-600x380-1-5-rusi7vrbrt4gakwrhkm9pzlhhmbd9e6rzpjp0lw7ts.jpg",
        "alt": "Restaurant Sign project 34 by Professional Neon"
      }
    ]
  },
  {
    "slug": "reception-sign",
    "name": "Reception Sign",
    "group": "Signage",
    "title": "RECEPTION SIGN - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full- service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign11-rusi88x2fhmgt4dncqb1ow9xt0ii95n0piohqhcpeo.jpg",
        "alt": "Reception Sign project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Restuarant-Sign13-600x380-3-rusi87z88nl6hif0i7wf4eih7mn51gjade1097e3kw.jpg",
        "alt": "Reception Sign project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters12-600x380-3-1-rusi8cof6trm3k86qrxjyvbs6jzz3y1y21afnl74ps.jpg",
        "alt": "Reception Sign project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign15-600x380-1-4-rusi8bqkzzqbry9jw9ixedkbl64lw8y7pwmy6b8iw0.jpg",
        "alt": "Reception Sign project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign1-rusi8bqkzzqbry9jw9ixedkbl64lw8y7pwmy6b8iw0.jpg",
        "alt": "Reception Sign project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign3-rusi8bqkzzqbry9jw9ixedkbl64lw8y7pwmy6b8iw0.jpg",
        "alt": "Reception Sign project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign4-rusi8asqt5p1gcax1r4atvsuzs98ojuhdrzgp19x28.jpg",
        "alt": "Reception Sign project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign5-rusi8asqt5p1gcax1r4atvsuzs98ojuhdrzgp19x28.jpg",
        "alt": "Reception Sign project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign6-rusi8asqt5p1gcax1r4atvsuzs98ojuhdrzgp19x28.jpg",
        "alt": "Reception Sign project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign7-rusi89uwmbnr4qca78po9e1eeedvguqr1nbz7rbb8g.jpg",
        "alt": "Reception Sign project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign8-rusi89uwmbnr4qca78po9e1eeedvguqr1nbz7rbb8g.jpg",
        "alt": "Reception Sign project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign9-rusi89uwmbnr4qca78po9e1eeedvguqr1nbz7rbb8g.jpg",
        "alt": "Reception Sign project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Reception-Sign10-600x380-1-4-rusi88x2fhmgt4dncqb1ow9xt0ii95n0piohqhcpeo.jpg",
        "alt": "Reception Sign project 13 by Professional Neon"
      }
    ]
  },
  {
    "slug": "metal-signs",
    "name": "Metal Sign",
    "group": "Signage",
    "title": "METAL SIGNS - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full- service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign14-rusi8cof6trm3k86qrxjyvbs6jzz3y1y21afnl74ps.jpg",
        "alt": "Metal Sign project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign16-rusi8cof6trm3k86qrxjyvbs6jzz3y1y21afnl74ps.jpg",
        "alt": "Metal Sign project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Letters12-600x380-3-rusi8j9aio0mctymocrxybo0c93jlts2exuu0ixdi8.jpg",
        "alt": "Metal Sign project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign1-rusi8ibgbtzc17zztudbdtwjqv86e4oc2t7cj8yrog.jpg",
        "alt": "Metal Sign project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign2-rusi8ibgbtzc17zztudbdtwjqv86e4oc2t7cj8yrog.jpg",
        "alt": "Metal Sign project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign3-rusi8hdm4zy1pm1czbyotc535hct6fklqojv1z05uo.jpg",
        "alt": "Metal Sign project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign4-rusi8hdm4zy1pm1czbyotc535hct6fklqojv1z05uo.jpg",
        "alt": "Metal Sign project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign5-rusi8gfry5wre02q4tk28udmk3hfyqgvejwdkp1k0w.jpg",
        "alt": "Metal Sign project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign6-rusi8gfry5wre02q4tk28udmk3hfyqgvejwdkp1k0w.jpg",
        "alt": "Metal Sign project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign7-rusi8fhxrbvh2e43ab5focm5ypm2r1d52f8w3f2y74.jpg",
        "alt": "Metal Sign project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign8-rusi8fhxrbvh2e43ab5focm5ypm2r1d52f8w3f2y74.jpg",
        "alt": "Metal Sign project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign9-rusi8ek3khu6qs5gfsqt3uupdbqpjc9eqalem54cdc.jpg",
        "alt": "Metal Sign project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign10-rusi8ek3khu6qs5gfsqt3uupdbqpjc9eqalem54cdc.jpg",
        "alt": "Metal Sign project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign11-rusi8ek3khu6qs5gfsqt3uupdbqpjc9eqalem54cdc.jpg",
        "alt": "Metal Sign project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign12-rusi8dm9dnswf66tlac6jd38rxvcbn5oe5xx4v5qjk.jpg",
        "alt": "Metal Sign project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Metal-Sign13-rusi8dm9dnswf66tlac6jd38rxvcbn5oe5xx4v5qjk.jpg",
        "alt": "Metal Sign project 16 by Professional Neon"
      }
    ]
  },
  {
    "slug": "3d-mockup",
    "name": "3D Mockup",
    "group": "Events",
    "title": "3D MOCKUP - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full- service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-13-q1yhuhoyds0ix038wofq29fkopychamfyossqpr5b4.jpeg",
        "alt": "3D Mockup project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-q1yhujkmrg33k80ilp8z78yhvhp2wotwmy3rp9ocyo.jpeg",
        "alt": "3D Mockup project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Mouckup1-1-rusibiew5s3b4dmzan3eukmk26fdzblgto86q2ihsw.jpg",
        "alt": "3D Mockup project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Mouckup2-1-rusibiew5s3b4dmzan3eukmk26fdzblgto86q2ihsw.jpg",
        "alt": "3D Mockup project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Mouckup3-1-rusibiew5s3b4dmzan3eukmk26fdzblgto86q2ihsw.jpg",
        "alt": "3D Mockup project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Mouckup4-1-rusibhh1yy20srocg4osa2v3gsk0rmhqhjkp8sjvz4.jpg",
        "alt": "3D Mockup project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Mouckup5-1-rusibhh1yy20srocg4osa2v3gsk0rmhqhjkp8sjvz4.jpg",
        "alt": "3D Mockup project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Mouckup6-1-rusibgj7s40qh5pplma5pl3mveonjxe05ex7rila5c.jpg",
        "alt": "3D Mockup project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Mouckup7-1-rusibgj7s40qh5pplma5pl3mveonjxe05ex7rila5c.jpg",
        "alt": "3D Mockup project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Mouckup8-ex-1-rusibgj7s40qh5pplma5pl3mveonjxe05ex7rila5c.jpg",
        "alt": "3D Mockup project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop7-600x380-1-rusibfldl9zg5jr2r3vj53c6a0tac8a9ta9qa8mobk.jpg",
        "alt": "3D Mockup project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Ex-Std10-600x380-1-1-rusibfldl9zg5jr2r3vj53c6a0tac8a9ta9qa8mobk.jpg",
        "alt": "3D Mockup project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3-d-sign-9-rushwgzut7i5czhf452ayd91w8jytnw2r8giaot9cw.jpeg",
        "alt": "3D Mockup project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-1-q1yhth18z8mcc7khuql9v0olioz153kwtncv0x9i1s.jpeg",
        "alt": "3D Mockup project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-2-q1yhtmoa48u29vcaxt119z9d3078fa7auf9rwl150g.jpeg",
        "alt": "3D Mockup project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-4-q1yhtsbb991s7j440vgsoxu4nbffpgtov76os8srz4.jpeg",
        "alt": "3D Mockup project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-5-q1yhtx0i7f87tkxa9fhxjenfm8s9ryccjug46mlt40.jpeg",
        "alt": "3D Mockup project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-6-rushwd8i1vd02jmvq3fsoe77ip2hyvh5epukdkyu1s.jpeg",
        "alt": "3D Mockup project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-7-q1yhu2njcffxr8p3chxoyd876k0h24yqkmd12adg2o.jpeg",
        "alt": "3D Mockup project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-8-q1yhu6ew3rl31ojmqjk78ca1k3hxwxdnx4yyze7vds.jpeg",
        "alt": "3D Mockup project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-9-q1yhua68v3q8c4e64l6pibbvxmzerpsl9nkwwi2aow.jpeg",
        "alt": "3D Mockup project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-11-rushwaezhd953pqz6k7wywwtqjgebs5yebw3xr30kg.jpeg",
        "alt": "3D Mockup project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3d-sign-12-q1yhuevft9wny67cd57ucs56wkc8u7b8yaucavvbts.jpeg",
        "alt": "3D Mockup project 23 by Professional Neon"
      }
    ]
  },
  {
    "slug": "fenching-hoardings",
    "name": "Fencing Hoardings",
    "group": "More",
    "title": "FENCHING HOARDINGS - Professional Neon",
    "heading": "DUBAI’S PREFERRED HOARDING FENCING COMPANY",
    "body": [
      {
        "type": "p",
        "text": "Increase cut-through of your message and build a following for your brand. Professional Neon are a sought-after company providing end-to-end design, fabrication and installation of fence hoarding across the Dubai area. With a focus on quality and efficiency, we deliver the results you want in the timeframe you need."
      },
      {
        "type": "p",
        "text": "Hoarding is an economical way to grow interest in your product or service, helping you reach the largest possible audience with your message. We endeavour to provide a solution that meets the needs and fits within the budget of businesses of every size, so regardless of the requirements of your project and the size of your organisation, we want to support you. Browse our portfolio today to see some examples of our past work and contact us today."
      },
      {
        "type": "h3",
        "text": "AN EXCEPTIONAL CHOICE FOR EVERY BUSINESS"
      },
      {
        "type": "p",
        "text": "Whatever products and services you offer, reach new customers with professionally-designed hoarding. At Professional Neon, our hoarding contractors are equipped to help your company advertise everything from new property developments to ICT services, helping you communicate with your audience in a way that leaves a lasting impact."
      },
      {
        "type": "p",
        "text": "With a full in-house workshop utilising the latest computer-controlled fabrication techniques, we deliver exceptionally precise results on a timeframe that meets your requirements. We understand the need to stay agile in the modern marketplace, and can work with you to provide high-quality signage and hoarding rapidly."
      },
      {
        "type": "h3",
        "text": "DELIVERING THE RESULTS YOUR ORGANISATION NEEDS"
      },
      {
        "type": "p",
        "text": "Start a conversation with the team at Professional Neon and discover why we are the preferred contractors for some of the largest and most respected brands in the region. Call today on +97165 442282 or send us a message either through our contact form via email at info@professionalneon.ae and one of our representatives will be in touch with you as soon as possible."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-13-rusi65pz8qrj0bevjtsw5f92a6t55dchr6hnccg78g.jpeg",
        "alt": "Fencing Hoardings project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-21-q1wt9hsanoe61a3zefi534nc81t9c57qfr52ihjgrk.jpeg",
        "alt": "Fencing Hoardings project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/1FH-rusi7kh9hsp0f9d5bfqqw2fyczuyp0xzy5pv9acxwg.jpg",
        "alt": "Fencing Hoardings project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/2FH-rusi7kh9hsp0f9d5bfqqw2fyczuyp0xzy5pv9acxwg.jpg",
        "alt": "Fencing Hoardings project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3FH-rusi7jjfaynq3neigxc4bkohrlzlhbu9m12ds0ec2o.jpg",
        "alt": "Fencing Hoardings project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/4FH-rusi7jjfaynq3neigxc4bkohrlzlhbu9m12ds0ec2o.jpg",
        "alt": "Fencing Hoardings project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/5FH-rusi7ill44mfs1fvmexhr2x168489mqj9wewaqfq8w.jpg",
        "alt": "Fencing Hoardings project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/6FH-rusi7hnqxal5gfh8rwiv6l5kku8v1xmsxrretgh4f4.jpg",
        "alt": "Fencing Hoardings project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/7FH-rusi7hnqxal5gfh8rwiv6l5kku8v1xmsxrretgh4f4.jpg",
        "alt": "Fencing Hoardings project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/8FH-rusi7gpwqgjv4tilxe48m3e3zgdhu8j2ln3xc6iilc.jpg",
        "alt": "Fencing Hoardings project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/9FH-rusi7gpwqgjv4tilxe48m3e3zgdhu8j2ln3xc6iilc.jpg",
        "alt": "Fencing Hoardings project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/10FH-rusi7gpwqgjv4tilxe48m3e3zgdhu8j2ln3xc6iilc.jpg",
        "alt": "Fencing Hoardings project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/11FH-rusi7fs2jmikt7jz2vpm1lmne2i4mjfc9igfuwjwrk.jpg",
        "alt": "Fencing Hoardings project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/12FH-rusi7eu8cshahllc8dazh3v6somreublxdsydmlaxs.jpg",
        "alt": "Fencing Hoardings project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/13FH-rusi7dwe5yg05zmpduwcwm3q7are757vl95gwcmp40.jpg",
        "alt": "Fencing Hoardings project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/14FH-rusi7dwe5yg05zmpduwcwm3q7are757vl95gwcmp40.jpg",
        "alt": "Fencing Hoardings project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/15FH-rusi7dwe5yg05zmpduwcwm3q7are757vl95gwcmp40.jpg",
        "alt": "Fencing Hoardings project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/16FH-rusi7cyjz4epudo2jchqc4c9lww0zg4594hzf2o3a8.jpg",
        "alt": "Fencing Hoardings project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/17FH-rusi7cyjz4epudo2jchqc4c9lww0zg4594hzf2o3a8.jpg",
        "alt": "Fencing Hoardings project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/18FH-rusi7c0psadfirpfou33rmkt0j0nrr0ewzuhxsphgg.jpg",
        "alt": "Fencing Hoardings project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/19FH-rusi7c0psadfirpfou33rmkt0j0nrr0ewzuhxsphgg.jpg",
        "alt": "Fencing Hoardings project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/20FH-rusi7b2vlgc575qsuboh74tcf55ak1wokv70giqvmo.jpg",
        "alt": "Fencing Hoardings project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/21FH-rusi7b2vlgc575qsuboh74tcf55ak1wokv70giqvmo.jpg",
        "alt": "Fencing Hoardings project 23 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/22FH-rusi7b2vlgc575qsuboh74tcf55ak1wokv70giqvmo.jpg",
        "alt": "Fencing Hoardings project 24 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/23FH-rusi7a51emauvjs5zt9umn1vtr9xccsy8qjiz8s9sw.jpg",
        "alt": "Fencing Hoardings project 25 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/24FH-rusi7a51emauvjs5zt9umn1vtr9xccsy8qjiz8s9sw.jpg",
        "alt": "Fencing Hoardings project 26 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/25FH-rusi79777s9kjxtj5av825af8dek4np7wlw1hytnz4.jpg",
        "alt": "Fencing Hoardings project 27 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/26FH-rusi79777s9kjxtj5av825af8dek4np7wlw1hytnz4.jpg",
        "alt": "Fencing Hoardings project 28 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/27FH-scaled-rusi77biu46zwpw9ga1yx5ri1lntp9hr8cl2jewgbk.jpg",
        "alt": "Fencing Hoardings project 29 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-1-q1wt8310emgomc5pmtkachgg58rfshm88rwuljmq3k.jpeg",
        "alt": "Fencing Hoardings project 30 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-2-q1wt86sd5yltws090v6smgiais8wna15laisinh5eo.jpeg",
        "alt": "Fencing Hoardings project 31 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-3-q1wt89lvqgpovlw5keeobxsoaxv0adccloh8yhcyw0.jpeg",
        "alt": "Fencing Hoardings project 32 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-4-q1wt8dd8hsuu61qoyg16lwuiohch55r9y736vl7e74.jpeg",
        "alt": "Fencing Hoardings project 33 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-5-q1wt8f8wvgxet9nyngufqwdfv937kjyqmge5u54luo.jpeg",
        "alt": "Fencing Hoardings project 34 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-6-rusi6af66wxymd81sdu0zw2d945z7uv5ftr2qq98dc.jpeg",
        "alt": "Fencing Hoardings project 35 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-7-rusi69hc02woar9exvfefeawnqam05rf3p3l9gamjk.jpeg",
        "alt": "Fencing Hoardings project 36 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-8-q1wt8kvy0h54qxfrqja75uy7fkbeuql4n8b2psw8tc.jpeg",
        "alt": "Fencing Hoardings project 37 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-9-rusi68jht8vdz5as3d0ruwjg2cf8sgnorkg3s6c0ps.jpeg",
        "alt": "Fencing Hoardings project 38 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-10-q1wt8pl4ynbkcz8xz3bc0brieho8x83sbvki46p9y8.jpeg",
        "alt": "Fencing Hoardings project 39 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/fence-12-q1wt8y1oo5n59gwnloyz4rmnqyijui1dd1fvfocqe8.jpeg",
        "alt": "Fencing Hoardings project 40 by Professional Neon"
      }
    ]
  },
  {
    "slug": "pvc-fence",
    "name": "PVC Fence",
    "group": "More",
    "title": "PVC FENCE - Professional Neon",
    "heading": "PVC Eco Panel Fencing Solutions in UAE",
    "body": [
      {
        "type": "p",
        "text": "Our environmentally friendly PVC Eco Fence are perfect for contemporary outdoor areas, improving privacy, or creating fashionable boundary solutions because they combine low maintenance, weather resistance, and durability. They are ideal for both commercial and residential use because of their long-lasting performance and speedy installation. Combine them with complementary gates or accessories for a seamless finish for a full fencing solution."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-10-rushuhk4dsscumd6pa6nova0qyc2ko0h5evltnr6hs.jpeg",
        "alt": "Dubai construction fencing"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-11-rushugma6yr2j0ejurs14dik5kgpcywqta84cdsko0.jpeg",
        "alt": "pvc fence supplier Abu Dhabi"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-1-rushup2twh2nfi29hdfo8tdpi1b0a8ubug3hnvg140.jpeg",
        "alt": "pvc fence supplier in Dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-2-rushuo4zpn1d3w3mmv11obm8wnfn2jqlibg06lhfa8.jpeg",
        "alt": "pvc fence dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-3-rushun75it02sa4zscmf3tusb9k9uumv66sipbitgg.jpeg",
        "alt": "pvc fence supplier in uae"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-4-rushum9bbyysgo6cxu7sjc3bpvown5j4u25181k7mo.jpeg",
        "alt": "pvc fence supplier in Dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-5-rushulbh54xi527q3bt5yubv4htjfgfehxhjqrllsw.jpeg",
        "alt": "Dubai construction fencing"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-6-rcgva2gud7f0i228k8wqxyebsje55bvx7zoquhjjxc.jpeg",
        "alt": "pvc fence supplier Abu Dhabi"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-7-rushukdmyaw7tg938tejeckej3y67rbo5su29hmzz4.jpeg",
        "alt": "pvc fence dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-8-rushujfsrguxhuageazwtusxxq2t027xto6ks7oe5c.jpeg",
        "alt": "pvc fence supplier in uae"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-9-rushuihykmtn68btjsla9d1hcc7fsd47hjj3axpsbk.jpeg",
        "alt": "pvc fence supplier in Dubai"
      }
    ]
  },
  {
    "slug": "audio-visual",
    "name": "Audio Visuals",
    "group": "More",
    "title": "AUDIO VISUAL - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full- service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0017_Layer-1-rusi70qni9xzng5tip7kxpf9vwk97drmvg0o6h67j4.jpg",
        "alt": "Audio Visuals project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0018_Layer-0-rusi6zstbfwpbu76o6syd7ntaiovzonwjbd6p77lpc.jpg",
        "alt": "Audio Visuals project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0000_Layer-18-rusi76dona5pl3xmlrncco01g7sghke0w7xl24xuhs.jpg",
        "alt": "Audio Visuals project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0001_Layer-17-rusi76dona5pl3xmlrncco01g7sghke0w7xl24xuhs.jpg",
        "alt": "Audio Visuals project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0002_Layer-16-rusi75fugg4f9hyzr98ps68kutx39vaak3a3kuz8o0.jpg",
        "alt": "Audio Visuals project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0003_Layer-15-rusi75fugg4f9hyzr98ps68kutx39vaak3a3kuz8o0.jpg",
        "alt": "Audio Visuals project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0004_Layer-14-rusi74i09m34xw0cwqu37oh49g1q266k7ymm3l0mu8.jpg",
        "alt": "Audio Visuals project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0005_Layer-13-rusi74i09m34xw0cwqu37oh49g1q266k7ymm3l0mu8.jpg",
        "alt": "Audio Visuals project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0006_Layer-12-rusi74i09m34xw0cwqu37oh49g1q266k7ymm3l0mu8.jpg",
        "alt": "Audio Visuals project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0007_Layer-11-rusi73k62s1uma1q28fgn6pno26cuh2tvtz4mb210g.jpg",
        "alt": "Audio Visuals project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0008_Layer-10-rusi73k62s1uma1q28fgn6pno26cuh2tvtz4mb210g.jpg",
        "alt": "Audio Visuals project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0009_Layer-9-rusi73k62s1uma1q28fgn6pno26cuh2tvtz4mb210g.jpg",
        "alt": "Audio Visuals project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0010_Layer-8-rusi72mbvy0kao337q0u2oy72oazmrz3jpbn513f6o.jpg",
        "alt": "Audio Visuals project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0011_Layer-7-rusi72mbvy0kao337q0u2oy72oazmrz3jpbn513f6o.jpg",
        "alt": "Audio Visuals project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0012_Layer-6-rusi71ohp3z9z24gd7m7i76qhafmf2vd7ko5nr4tcw.jpg",
        "alt": "Audio Visuals project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0013_Layer-5-rusi71ohp3z9z24gd7m7i76qhafmf2vd7ko5nr4tcw.jpg",
        "alt": "Audio Visuals project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0014_Layer-4-rusi71ohp3z9z24gd7m7i76qhafmf2vd7ko5nr4tcw.jpg",
        "alt": "Audio Visuals project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0015_Layer-3-rusi70qni9xzng5tip7kxpf9vwk97drmvg0o6h67j4.jpg",
        "alt": "Audio Visuals project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/AV-1_0016_Layer-2-rusi70qni9xzng5tip7kxpf9vwk97drmvg0o6h67j4.jpg",
        "alt": "Audio Visuals project 19 by Professional Neon"
      }
    ]
  },
  {
    "slug": "fencing",
    "name": "Fencing",
    "group": "More",
    "title": "FENCING - Professional Neon",
    "heading": "CONSTRUCTION FENCING SUPPLIERS FOR DUBAI",
    "body": [
      {
        "type": "p",
        "text": "Make the right decision for your next project. Professional Neon provides fencing in a range of heights and constructions to suit properties of every size. Our goal is always to provide the most suitable solution to your needs, delivering a package that meets your occupational health and safety requirements and keeps your property protected."
      },
      {
        "type": "p",
        "text": "Whether for a residential renovation, commercial or industrial construction, or event crowd control, we can provide a cost-effective solution that suits the requirements of the site. We pride ourselves on being a versatile fencing suppliers company, providing products to meet every need and sit within every budget. Discuss your needs with us today to discover how we could assist you."
      },
      {
        "type": "h3",
        "text": "THE RESPONSIBLE CHOICE FOR YOUR NEXT BUILD"
      },
      {
        "type": "p",
        "text": "Choosing Professional Neon as your fencing contractors means choosing expertise, industry experience, and professionalism. We have provided fencing for projects of every scale across Dubai’s diverse building industry, partnering with a range of construction companies to deliver exceptional results regardless of the specifics of the brief."
      },
      {
        "type": "p",
        "text": "Bringing together a breadth and depth of manufacturing, fabrication and design expertise, we’re able to create custom solutions that perfectly suit your needs. From managing restricted areas to protecting construction sites during downtime, we can develop a bespoke solution for your business that fits within your budget."
      },
      {
        "type": "h3",
        "text": "SUPPORTING YOU IN MORE WAYS"
      },
      {
        "type": "p",
        "text": "Professional Neon is one of the city’s most talented manufacturers of advertising materials, providing in-house design, fabrication and installation of indoor and outdoor signage, for organisations from small independent businesses to multinational companies. With a client-list encompassing some of the world’s most respected brands including Hilton Inc. and Xerox, we have the talent needed to deliver exceptional results at every level."
      },
      {
        "type": "p",
        "text": "Start a conversation with our team today and find out why we are one of the most sought-after manufacturers of advertising in the region. Speak to our team directly on +97165 442282, or send us a message through our contact page or via email at info@professionalneon.ae and one of our staff members will be in touch."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching26-rusi7lf3omqaqvbs5y5dgk7eydqbwq1qaadcqkbjq8.jpg",
        "alt": "Fencing project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Hoarding5-600x380-1-rusi7lf3omqaqvbs5y5dgk7eydqbwq1qaadcqkbjq8.jpg",
        "alt": "Fencing project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching2-rusi7uthkz35yyy4n27n5hu0w8g01p31nkw7jbxm00.jpg",
        "alt": "Fencing project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching3-rusi7uthkz35yyy4n27n5hu0w8g01p31nkw7jbxm00.jpg",
        "alt": "Fencing project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching4-rusi7tvne51vnczhsjt0l02kaukmtzzbbg8q21z068.jpg",
        "alt": "Fencing project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching5-rusi7tvne51vnczhsjt0l02kaukmtzzbbg8q21z068.jpg",
        "alt": "Fencing project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching6-rusi7tvne51vnczhsjt0l02kaukmtzzbbg8q21z068.jpg",
        "alt": "Fencing project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching7-rusi7sxt7b0lbr0uy1ee0ib3pgp9mavkzbl8ks0ecg.jpg",
        "alt": "Fencing project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching8-rusi7sxt7b0lbr0uy1ee0ib3pgp9mavkzbl8ks0ecg.jpg",
        "alt": "Fencing project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching9-rusi7rzz0gzb05283izrg0jn42twelrun6xr3i1sio.jpg",
        "alt": "Fencing project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching10-rusi7rzz0gzb05283izrg0jn42twelrun6xr3i1sio.jpg",
        "alt": "Fencing project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching11-rusi7rzz0gzb05283izrg0jn42twelrun6xr3i1sio.jpg",
        "alt": "Fencing project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching12-rusi7r24tmy0oj3l90l4vis6ioyj6wo4b2a9m836ow.jpg",
        "alt": "Fencing project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching13-rusi7r24tmy0oj3l90l4vis6ioyj6wo4b2a9m836ow.jpg",
        "alt": "Fencing project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching14-rusi7q4amswqcx4yei6ib10pxb35z7kdyxms4y4kv4.jpg",
        "alt": "Fencing project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching15-rusi7q4amswqcx4yei6ib10pxb35z7kdyxms4y4kv4.jpg",
        "alt": "Fencing project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching16-rusi7p6gfyvg1b6bjzrvqj99bx7srignmszano5z1c.jpg",
        "alt": "Fencing project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching17-rusi7p6gfyvg1b6bjzrvqj99bx7srignmszano5z1c.jpg",
        "alt": "Fencing project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching18-rusi7p6gfyvg1b6bjzrvqj99bx7srignmszano5z1c.jpg",
        "alt": "Fencing project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching19-1-rusi7o8m94u5pp7ophd961hsqjcfjtcxaobt6e7d7k.jpg",
        "alt": "Fencing project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching20-rusi7o8m94u5pp7ophd961hsqjcfjtcxaobt6e7d7k.jpg",
        "alt": "Fencing project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching21-rusi7nas2asve391uyymljqc55h2c496yjobp48rds.jpg",
        "alt": "Fencing project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching22-rusi7nas2asve391uyymljqc55h2c496yjobp48rds.jpg",
        "alt": "Fencing project 23 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching23-rusi7mcxvgrl2haf0gk011yvjrlp4f5gmf0u7ua5k0.jpg",
        "alt": "Fencing project 24 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching24-rusi7mcxvgrl2haf0gk011yvjrlp4f5gmf0u7ua5k0.jpg",
        "alt": "Fencing project 25 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Fenching25-rusi7lf3omqaqvbs5y5dgk7eydqbwq1qaadcqkbjq8.jpg",
        "alt": "Fencing project 26 by Professional Neon"
      }
    ]
  },
  {
    "slug": "vehicle-branding",
    "name": "Vehicle Branding",
    "group": "Signage",
    "title": "VEHICLE BRANDING - Professional Neon",
    "heading": "PROFESSIONAL NEON IS MORE THAN JUST A PRODUCTION COMPANY",
    "body": [
      {
        "type": "p",
        "text": "We’re your partner in the successful show process. We are here with you to develop concepts, create content, provide site plans, renderings, coordinate with the venue, create custom scenery, or even customize our stock sets. We are a full— service event production and design firm. We have a large inventory of sound, lighting, LED, and video equipment, a scenic warehouse and fabrication shop, all driven by a talented staff that creates solutions and possibilities to excite our diverse clientele and surpass expectations. By exceeding expectations we bring better value to you and your attendees. As partners we listen to your needs, design an atmosphere and technology to fulfill these requirements, build upon your message, and deliver your vision."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding14-rusi8ujcsog285i8uhngs8tjgvjy670ughonrugnfk.jpg",
        "alt": "Vehicle Branding project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding14-1-rusi8ujcsog285i8uhngs8tjgvjy670ughonrugnfk.jpg",
        "alt": "Vehicle Branding project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking2-1-rusi906dxons5ta1xk3877eb16s5gdn8h9lkni8ae8.jpg",
        "alt": "Vehicle Branding project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding1-rusi8z8jqumhu7bf31olmpmufsws8oji54y3689okg.jpg",
        "alt": "Vehicle Branding project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding2-rusi8z8jqumhu7bf31olmpmufsws8oji54y3689okg.jpg",
        "alt": "Vehicle Branding project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding3-rusi8yapk0l7ilcs8j9z27vduf1f0zfrt0aloyb2qo.jpg",
        "alt": "Vehicle Branding project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding4-rusi8yapk0l7ilcs8j9z27vduf1f0zfrt0aloyb2qo.jpg",
        "alt": "Vehicle Branding project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding5-rusi8yapk0l7ilcs8j9z27vduf1f0zfrt0aloyb2qo.jpg",
        "alt": "Vehicle Branding project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding6-rusi8xcvd6jx6ze5e0vchq3x9161tac1gvn47ocgww.jpg",
        "alt": "Vehicle Branding project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding7-rusi8xcvd6jx6ze5e0vchq3x9161tac1gvn47ocgww.jpg",
        "alt": "Vehicle Branding project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding8-rusi8wf16cimvdfijigpx8cgnnaoll8b4qzmqedv34.jpg",
        "alt": "Vehicle Branding project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding9-rusi8wf16cimvdfijigpx8cgnnaoll8b4qzmqedv34.jpg",
        "alt": "Vehicle Branding project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding11-rusi8wf16cimvdfijigpx8cgnnaoll8b4qzmqedv34.jpg",
        "alt": "Vehicle Branding project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding11-1-rusi8vh6zihcjrgvp023cql029fbdw4ksmc594f99c.jpg",
        "alt": "Vehicle Branding project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding12-1-rusi8vh6zihcjrgvp023cql029fbdw4ksmc594f99c.jpg",
        "alt": "Vehicle Branding project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding13-1-rusi8vh6zihcjrgvp023cql029fbdw4ksmc594f99c.jpg",
        "alt": "Vehicle Branding project 16 by Professional Neon"
      }
    ]
  },
  {
    "slug": "exhibtion-stands-dubai",
    "name": "Exhibition Stands",
    "group": "Events",
    "title": "EXHIBTION STANDS - Professional Neon",
    "heading": "EXHIBITION STAND BUILDERS FOR DUBAI",
    "body": [
      {
        "type": "p",
        "text": "Better position your business in the market with our design and fabrication services. Professional Neon is a sought-after manufacturer of exhibition booths for exhibitions in Dubai or anywhere else in the rest of UAE or across Middle East. We help companies across a diverse range of industries increase their return-on-investment when participating in trade fairs, ensuring that they have the materials necessary to capture the attention of their audience and open doors for their business."
      },
      {
        "type": "p",
        "text": "We understand that appearing at a trade show can be of significant benefit to any organisation, and want to help businesses of every size capitalise on this opportunity. At Professional Neon, we pride ourselves on our ability to develop a solution for projects of every description and businesses on every budget. Discuss your requirements with our team and discover how we could assist you."
      },
      {
        "type": "h3",
        "text": "HELPING YOU ACHIEVE YOUR BUSINESS GOALS"
      },
      {
        "type": "p",
        "text": "Dubai is the leading events hub of the Middle East and a regional commercial centre. Trade fairs in our city offer numerous opportunities to network with potential business partners, build supply chains with some of the region’s best manufacturers, and directly connect with potential clients and customers. To ensure that you’re making the most of your participation in these events, it’s important you work with exhibition stand fabricators who understand how best to position your business in a crowded market."
      },
      {
        "type": "p",
        "text": "Professional Neon is a full-service firm providing end-to-end solutions for your exhibition booth needs. Start a conversation with our experienced contractors today and collaborate with on a relevant and on-brand design for your business."
      },
      {
        "type": "h3",
        "text": "DELIVERING EXCEPTIONAL RESULTS FOR PROJECTS OF EVERY SCALE"
      },
      {
        "type": "p",
        "text": "Make the right choice for your organisation and raise your profile with help from an experienced signage and promotional material company. Contact us today at our office on +97165 442282, or send us a message via our contact page or through email at info@localhost and we’ll get back to you as soon as possible."
      }
    ],
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Ex-Std10-600x380-1-rusiamgdpevk5mxeh9a3hsovv2swpm2lda1oentvog.jpg",
        "alt": "Exhibition Stands project 1 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Ex-Std11-rusiamgdpevk5mxeh9a3hsovv2swpm2lda1oentvog.jpg",
        "alt": "Exhibition Stands project 2 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/1EE-rusibenjefy5txsfwlgwklkpomxx4j6jh5m8syo2hs.jpg",
        "alt": "Exhibition Stands project 3 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/2EE-rusibenjefy5txsfwlgwklkpomxx4j6jh5m8syo2hs.jpg",
        "alt": "Exhibition Stands project 4 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3D-Mouckup7-1-1-rusibenjefy5txsfwlgwklkpomxx4j6jh5m8syo2hs.jpg",
        "alt": "Exhibition Stands project 5 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/3EE-rusibdpp7lwvibtt232a03t9392jwu2t50yrbopgo0.jpg",
        "alt": "Exhibition Stands project 6 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/4EE-rusibdpp7lwvibtt232a03t9392jwu2t50yrbopgo0.jpg",
        "alt": "Exhibition Stands project 7 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/5EE-rusibcrv0rvl6pv67knnfm1shv76p4z2swb9uequu8.jpg",
        "alt": "Exhibition Stands project 8 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/6EE-rusibcrv0rvl6pv67knnfm1shv76p4z2swb9uequu8.jpg",
        "alt": "Exhibition Stands project 9 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/7EE-rusibcrv0rvl6pv67knnfm1shv76p4z2swb9uequu8.jpg",
        "alt": "Exhibition Stands project 10 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/8EE-rusibbu0txuav3wjd290v4abwhbthfvcgrnsd4s90g.jpg",
        "alt": "Exhibition Stands project 11 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/9EE-rusibbu0txuav3wjd290v4abwhbthfvcgrnsd4s90g.jpg",
        "alt": "Exhibition Stands project 12 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/10EE-scaled-rusib82o2lp5ko1zz0mil58hixucmngf491ug0xtpc.jpg",
        "alt": "Exhibition Stands project 13 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/11EE-rusib82o2lp5ko1zz0mil58hixucmngf491ug0xtpc.jpg",
        "alt": "Exhibition Stands project 14 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/12EE-rusib74tvrnv923d4i7w0nh0xjyzeycos4ecyqz7vk.jpg",
        "alt": "Exhibition Stands project 15 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/13EE-rusib74tvrnv923d4i7w0nh0xjyzeycos4ecyqz7vk.jpg",
        "alt": "Exhibition Stands project 16 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/14EE-rusib66zoxmkxg4q9zt9g5pkc63m798yfzqvhh0m1s.jpg",
        "alt": "Exhibition Stands project 17 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/15EE-rusib66zoxmkxg4q9zt9g5pkc63m798yfzqvhh0m1s.jpg",
        "alt": "Exhibition Stands project 18 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/16EE-rusib595i3lalu63fhemvny3qs88zk583v3e072080.jpg",
        "alt": "Exhibition Stands project 19 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/17EE-rusib595i3lalu63fhemvny3qs88zk583v3e072080.jpg",
        "alt": "Exhibition Stands project 20 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/18EE-scaled-rusib1hsqrg5bebk1fs4low9d8qs4rqarchg337kww.jpg",
        "alt": "Exhibition Stands project 21 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/19EE-scaled-rc6noycc96a3x1wdnnsjasahm9qag0c7i5la6wewm8.jpg",
        "alt": "Exhibition Stands project 22 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/20EE-scaled-rusiavurlr8fdqjqydcd6qbhsxikul3wqkkj7ffxy8.jpg",
        "alt": "Exhibition Stands project 23 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/21EE-rusiauwxex7524l43uxqm8k17jn7mw06efx1q5hc4g.jpg",
        "alt": "Exhibition Stands project 24 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/22EE-rusiatz3835uqimh9cj41qskm5ruf6wg2b9k8viqao.jpg",
        "alt": "Exhibition Stands project 25 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/23EE-scaled-rusiaq7qgr0pg2rxvawlrrqq8madkehipsnmbroazk.jpg",
        "alt": "Exhibition Stands project 26 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/24EE-rusiap9w9wzf4gtb0shz79z9n8f0cpdsdo04uhpp5s.jpg",
        "alt": "Exhibition Stands project 27 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/25EE-rusiap9w9wzf4gtb0shz79z9n8f0cpdsdo04uhpp5s.jpg",
        "alt": "Exhibition Stands project 28 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Ex-Std1-rusiaoc232y4suuo6a3cms7t1ujn50a21jcnd7r3c0.jpg",
        "alt": "Exhibition Stands project 29 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Ex-Std2-rusiaoc232y4suuo6a3cms7t1ujn50a21jcnd7r3c0.jpg",
        "alt": "Exhibition Stands project 30 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Ex-Std6-rusiane7w8wuh8w1broq2agcggo9xb6bpep5vxshi8.jpg",
        "alt": "Exhibition Stands project 31 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Ex-Std7-rusiane7w8wuh8w1broq2agcggo9xb6bpep5vxshi8.jpg",
        "alt": "Exhibition Stands project 32 by Professional Neon"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Ex-Std8-rusiamgdpevk5mxeh9a3hsovv2swpm2lda1oentvog.jpg",
        "alt": "Exhibition Stands project 33 by Professional Neon"
      }
    ]
  }
];

export function getPortfolioPage(slug: string) {
  return portfolioPages.find((p) => p.slug === slug);
}

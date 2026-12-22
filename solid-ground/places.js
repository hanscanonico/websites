'use strict';
// Towns with more than 15,000 people, largest first, from GeoNames (geonames.org, CC BY 4.0): name, plain spelling, country, latitude and longitude in hundredths,
// and the region where the country has more than one town of that name
window.PLACES = `Shanghai||CN|3122|12146
Chongqing||CN|2956|10656
Chengdu||CN|3067|10407
Beijing||CN|3991|11640
Guangzhou||CN|2312|11325
Shenzhen||CN|2255|11407
Kinshasa||CD|-433|1531
Istanbul||TR|4101|2895
Lagos||NG|645|339
Ho Chi Minh City||VN|1082|10663
Tianjin||CN|3914|11718
Wuhan||CN|3058|11427
Lahore||PK|3156|7435
Xi’an|Xi'an|CN|3426|10893
Mumbai||IN|1907|7288
São Paulo|Sao Paulo|BR|-2355|-4664
Mexico City||MX|1943|-9913
Hangzhou||CN|3029|12016
Karachi||PK|2486|6701
Delhi||IN|2865|7723
Moscow||RU|5575|3762
Dhaka||BD|2371|9041
Seoul||KR|3757|12698
Harbin||CN|4575|12665
Tokyo||JP|3569|13969
Dongguan||CN|2302|11375
Cairo||EG|3006|3125
Hefei||CN|3186|11728
Johannesburg||ZA|-2620|2804
Weifang||CN|3671|11910
Nanjing||CN|3206|11878
Shenyang||CN|4179|12343
Foshan||CN|2303|11313
London||GB|5151|-13
New York City||US|4071|-7401
Jakarta||ID|-621|10685
Bengaluru||IN|1297|7759
Jinan||CN|3667|11700
Hanoi||VN|2102|10584
Taipei||TW|2505|12153
Lima||PE|-1204|-7703
Bogotá|Bogota|CO|461|-7408
Dalian||CN|3891|12160
Hong Kong||HK|2228|11417
Baghdad||IQ|3334|4440
Wuzhong||CN|3799|10620
Qingdao||CN|3606|12038
Tehran||IR|3569|5142
Yantai||CN|3748|12144|Shandong
Hyderabad||IN|1738|7846
Rio de Janeiro||BR|-2291|-4318
Suzhou||CN|3130|12060|Jiangsu
Zhengzhou||CN|3476|11365
Ahmedabad||IN|2303|7259
Abidjan||CI|535|-400
Nanning||CN|2282|10832
Kunming||CN|2504|10272
Shijiazhuang||CN|3804|11448
Changchun||CN|4388|12532
Pudong||CN|3124|12150
Sydney||AU|-3387|15121
Singapore||SG|129|10385
Melbourne||AU|-3781|14496
Dar es Salaam||TZ|-682|3927
Saint Petersburg||RU|5994|3031
Taiyuan||CN|3787|11256
Alexandria||EG|3120|2992
Bangkok||TH|1375|10050
Kano||NG|1200|852
Santiago||CL|-3346|-7065
Cape Town||ZA|-3393|1842
Peshawar||PK|3401|7158
Zibo||CN|3679|11806
Jeddah||SA|2149|3919
Chennai||IN|1309|8028
Kolkata||IN|2256|8836
Xiamen||CN|2448|11808
Surat||IN|2120|7283
Yangzhou||CN|3240|11944|Jiangsu
Huai'an||CN|3359|11902
Guiyang||CN|2658|10672
Yangon||MM|1681|9616
Bao'an||CN|2255|11388
Kabul||AF|3453|6917
Nairobi||KE|-128|3682
Wuxi||CN|3157|12029|Jiangsu
Giza||EG|3001|3121
Lanzhou||CN|3606|10384
Bamako||ML|1261|-798
Riyadh||SA|2469|4672
Fuzhou||CN|2606|11931|Fujian
Ürümqi|UEruemqi|CN|4380|8760
New Taipei City||TW|2506|12146
Chattogram||BD|2234|9183
Addis Ababa||ET|902|3875
Zaozhuang||CN|3486|11755
Zhongshan||CN|2252|11338|Guangdong
Shantou||CN|2335|11668
Los Angeles||US|3405|-11824
Faisalabad||PK|3142|7309
Dubai||AE|2508|5531
Yokohama||JP|3543|13965
Ningbo||CN|2988|12155
Casablanca||MA|3359|-761
Ibadan||NG|738|391
Puyang||CN|2946|11989|Zhejiang
Ankara||TR|3992|3285
Shiyan||CN|3265|11078|Hubei
Hohhot||CN|4081|11165
Berlin||DE|5252|1341
Tangshan||CN|3964|11818
Rawalpindi||PK|3360|7305
Lüliang|Lueliang|CN|3752|11114
Durban||ZA|-2986|3103
Anshan||CN|4112|12299
Changzhou||CN|3177|11995
Busan||KR|3510|12903
Madrid||ES|4042|-370
Pyongyang||KP|3903|12575
Pune||IN|1852|7386
Datong||CN|4009|11329|Shanxi
Bursa||TR|4020|2906
Changsha||CN|2820|11297|Hunan
Quezon City||PH|1465|12105
Jaipur||IN|2692|7579
Huainan||CN|3263|11700
Surabaya||ID|-725|11275
Incheon||KR|3746|12671
Haikou||CN|2003|11035|Hainan
Caracas||VE|1049|-6688
Kyiv||UA|5045|3052
İzmir|Izmir|TR|3841|2714
Huizhou||CN|2311|11442
Buenos Aires||AR|-3461|-5838
Yinchuan||CN|3847|10627
Taichung||TW|2415|12068
Kanpur||IN|2647|8035
Toronto||CA|4365|-7938
Quito||EC|-23|-7852
Brisbane||AU|-2747|15303
Luanda||AO|-884|1323
Baotou||CN|4065|10984
Osaka||JP|3469|13550
Linyi||CN|3506|11834
Baoding||CN|3887|11546|Hebei
Kaohsiung||TW|2262|12031
Brooklyn||US|4065|-7395
Guayaquil||EC|-220|-7989
Belo Horizonte||BR|-1992|-4394
Minhang||CN|3111|12137
Bazhong||CN|3187|10674
Salvador||BR|-1298|-3849
Abuja||NG|906|750
Gazipur||BD|2400|9042
Chicago||US|4185|-8765
Wenzhou||CN|2800|12067
Bekasi||ID|-623|10699
Dakar||SN|1469|-1744
Haiphong||VN|2086|10668
Yunfu||CN|2293|11204
Mogadishu||SO|204|4534
Kumasi||GH|669|-162
Bandung||ID|-692|10761
Gujranwala||PK|3216|7419
Medan||ID|358|9867
Lucknow||IN|2684|8092
Xining||CN|3663|10176
Ouagadougou||BF|1237|-153
Nagpur||IN|2115|7908
Fortaleza||BR|-372|-3854
Cali||CO|343|-7652
Perth||AU|-3195|11586
Daegu||KR|3587|12860
Algiers||DZ|3673|309
Nanchang||CN|2868|11585
Baku||AZ|4038|4989
Nagoya||JP|3518|13691
Rome||IT|4189|1251
Queens||US|4068|-7384
Houston||US|2976|-9536
Mashhad||IR|3630|5961
Shaoxing||CN|3000|12058
Nantong||CN|3203|12087|Jiangsu
Baoshan||CN|3141|12149|Shanghai
Gaziantep||TR|3706|3738
Lubumbashi||CD|-1166|2748
Manaus||BR|-310|-6002
Lusaka||ZM|-1541|2829
Brasília|Brasilia|BR|-1578|-4793
Zhuhai||CN|2228|11357|Guangdong
Santo Domingo||DO|1847|-6989
Lomé|Lome|TG|613|122
Multan||PK|3020|7148
Havana||CU|2313|-8238
Depok||ID|-640|10682|West Java
Ordos||CN|3961|10978
Paris||FR|4885|235
Coimbatore||IN|1101|7697
Qingyang||CN|3571|10764|Gansu
Port Harcourt||NG|478|701
Pretoria||ZA|-2574|2819
Córdoba|Cordoba|AR|-3141|-6419
Mbuji-Mayi||CD|-614|2359
Aleppo||SY|3620|3716
Kunshan||CN|3138|12095
Zunyi||CN|2769|10691
La Paz||BO|-1650|-6815
Lianyungang||CN|3460|11922
Medellín|Medellin|CO|624|-7557
Puning||CN|2331|11617
Indore||IN|2272|7583
Brazzaville||CG|-427|1528
Tashkent||UZ|4126|6922
Ganzhou||CN|2585|11493
Almaty||KZ|4325|7691
Khartoum||SD|1555|3253
Hamburg||DE|5355|999
Sapporo||JP|4307|14135
Songjiang||CN|3103|12122
Accra||GH|556|-20
Curitiba||BR|-2543|-4927
Sanaa||YE|1535|4421
Conakry||GN|954|-1368
Tangerang||ID|-618|10663
Tijuana||MX|3250|-11700
Hyderabad||PK|2540|6838
Beirut||LB|3389|3550
Jieyang||CN|2354|11637
Jilin||CN|4385|12656
Jiading||CN|3139|12124
Bucharest||RO|4443|2611
Camayenne||GN|954|-1369
Kakamega||KE|28|3475
Shangqiu||CN|3441|11566
Nanchong||CN|3080|10608
Tainan||TW|2299|12021
Kaduna||NG|1053|744
Omdurman||SD|1564|3248
Davao||PH|707|12561
Thāne|Thane|IN|1920|7296
Iztapalapa||MX|1936|-9906
Diyarbakır|Diyarbakir|TR|3791|4022
Santa Cruz de la Sierra||BO|-1779|-6318
Vadodara||IN|2230|7321
Adana||TR|3699|3533
Nanyang||CN|3301|11255
Abu Dhabi||AE|2445|5440
Palembang||ID|-292|10475
Sharjah||AE|2533|5541
Bhopal||IN|2325|7740
Jiangmen||CN|2258|11308
Benin City||NG|634|563
Jiangyin||CN|3191|12026
Fuyang||CN|3290|11582|Anhui
Montréal|Montreal|CA|4551|-7359
Bayan Nur||CN|4074|10739
Chengtangcun||CN|3508|11719
Maracaibo||VE|1064|-7161
Chaozhou||CN|2365|11662
Minsk||BY|5390|2757
Budapest||HU|4750|1904
Qingyuan||CN|2370|11303
Tai’an|Tai'an|CN|3619|11712|Shandong
Rasapūdipalem|Rasapudipalem|IN|1773|8332
Pimpri-Chinchwad||IN|1862|7380
Caloocan||PH|1465|12097
Warsaw||PL|5223|2101
Soweto||ZA|-2627|2786
Semarang||ID|-699|11042
Puebla||MX|1905|-9821|Puebla
Vienna||AT|4821|1637
Barcelona||ES|4139|216
Patna||IN|2559|8514
Mosul||IQ|3634|4312
Kallakurichi||IN|1173|7896
Kampala||UG|32|3258
Changshu||CN|3165|12074
Rabat||MA|3401|-683
Recife||BR|-805|-3488
Phoenix||US|3345|-11207
Suzhou||CN|3364|11698|Anhui
Ecatepec de Morelos||MX|1960|-9905
Lu’an|Lu'an|CN|3174|11652
Valencia||VE|1016|-6800
Ludhiana||IN|3091|7585
Yancheng||CN|3336|12016
Novosibirsk||RU|5502|8293
Erbil||IQ|3619|4401
Fukuoka||JP|3360|13042
Taizhou||CN|3249|11991|Jiangsu
Daqing||CN|4658|12500
Kisangani||CD|52|2519
Manila||PH|1460|12098
Wuhu||CN|3135|11843
Santiago de Querétaro|Santiago de Queretaro|MX|2059|-10039
Dazhou||CN|3121|10746
León de los Aldama|Leon de los Aldama|MX|2112|-10168
Makkah||SA|2143|3983
Philadelphia||US|3995|-7516
Phnom Penh||KH|1156|10492
Guilin||CN|2528|11030
Damascus||SY|3351|3629
Quetta||PK|3018|6700
Zhaoqing||CN|2305|11246
Onitsha||NG|615|679
Mianyang||CN|3147|10468|Sichuan
Auckland||NZ|-3685|17476
Isfahan||IR|3265|5167
Wanzhou||CN|3076|10840
Astana||KZ|5118|7145
Harare||ZW|-1783|3105
Monrovia||LR|630|-1080
Putian||CN|2544|11901
Kawasaki||JP|3552|13972|Kanagawa
Goiânia|Goiania|BR|-1668|-4925
San Antonio||US|2942|-9849
Kobe||JP|3469|13518
Jinzhou||CN|4111|12114|Liaoning
Stockholm||SE|5933|1807
Ciudad Juárez|Ciudad Juarez|MX|3172|-10646
Cần Thơ|Can Tho|VN|1004|10579
Munich||DE|4814|1158
Khulna||BD|2281|8956
Belém|Belem|BR|-146|-4850|Pará
Yekaterinburg||RU|5686|6062
Porto Alegre||BR|-3003|-5123
Manhattan||US|4078|-7397|New York
Nashik||IN|2000|7379
Taizhou||CN|2866|12143|Zhejiang
Asunción|Asuncion|PY|-2529|-5765
Yiwu||CN|2932|12008
Zapopan||MX|2072|-10339
Makassar||ID|-515|11943
Adelaide||AU|-3493|13860
Quanzhou||CN|2491|11859
Madurai||IN|992|7812
Jinhua||CN|2911|11964|Zhejiang
Kyoto||JP|3502|13575
Cixi||CN|3018|12125
Changde||CN|2903|11170
Kuala Lumpur||MY|314|10169
Kayseri||TR|3873|3549
Kaifeng||CN|3480|11431
Karaj||IR|3583|5099
Kathmandu||NP|2770|8532
Daejeon||KR|3635|12738
Baoji||CN|3437|10724
Suqian||CN|3395|11830
Liuzhou||CN|2432|10941
Tirunelveli||IN|873|7768
Konya||TR|3787|3248
Zhangjiagang||CN|3186|12054
Agra||IN|2718|7802
South Tangerang||ID|-629|10672
Tabriz||IR|3808|4629
Kharkiv||UA|4998|3625
Xinyang||CN|3212|11407
Jinjiang||CN|2482|11857|Fujian
Faridabad||IN|2841|7731
Bozhou||CN|3388|11577
Qujing||CN|2548|10378
San Diego||US|3272|-11716
Gwangju||KR|3515|12692|Gwangju
Zhanjiang||CN|2123|11039
Fushun||CN|4189|12394
Rājkot|Rajkot|IN|2229|7079
Luoyang||CN|3467|11244|Henan
Guadalajara||MX|2068|-10335
The Bronx||US|4085|-7387
Guankou||CN|2816|11363
Huế|Hue|VN|1646|10760
Milan||IT|4546|919
Najafgarh||IN|2861|7698
Lianjiang||CN|2165|11028
N'Djamena||TD|1211|1504
Handan||CN|3661|11449
Bannu||PK|3299|7060
Yichang||CN|3071|11128
Antananarivo||MG|-1891|4754
Heze||CN|3524|11547
Guarulhos||BR|-2346|-4653
Abobo||CI|542|-402
Jamshedpur||IN|2280|8619
Douala||CM|405|970
Antalya||TR|3691|3070
Tbilisi||GE|4169|4483
Basrah||IQ|3051|4778
Dallas||US|3278|-9681|Texas
Saitama||JP|3591|13966
Niamey||NE|1351|211
Liupanshui||CN|2659|10483
Taguig||PH|1452|12108
Maoming||CN|2167|11091
Calgary||CA|5105|-11409
Tripoli||LY|3289|1319
Madinah||SA|2447|3961
Yaoundé|Yaounde|CM|387|1152
Batam||ID|115|10402
Qinzhou||CN|2198|10865
Luohe||CN|3357|11403
Xiangyang||CN|3204|11214
Yangjiang||CN|2186|11196
Yixing||CN|3136|11982
Pimpri||IN|1862|7381
Da Nang||VN|1607|10822
Amman||JO|3196|3595
Budta||PH|720|12444
Belgrade||RS|4480|2047
Biên Hòa|Bien Hoa|VN|1094|10682
Kananga||CD|-590|2242
Qingpu||CN|3115|12111
Montevideo||UY|-3490|-5619
Xuchang||CN|3403|11386
Kalyān|Kalyan|IN|1924|7314
Zigong||CN|2934|10478
Nizhniy Novgorod||RU|5633|4400
Jepara||ID|-659|11067
Maputo||MZ|-2597|3258
Xuzhou||CN|3420|11728
Dammam||SA|2643|5010
Neijiang||CN|2958|10506
Shiraz||IR|2961|5253
Heshan||CN|2857|11235|Hunan
Dombivali||IN|1922|7308
Kazan||RU|5579|4912
Jining||CN|3540|11658|Shandong
Barquisimeto||VE|1006|-6936
Shubrā al Khaymah|Shubra al Khaymah|EG|3013|3125
Putuo||CN|3125|12139
Port-au-Prince||HT|1854|-7234
Suwon||KR|3728|12703
Liaocheng||CN|3645|11600
Jinzhong||CN|3768|11275
Callao||PE|-1205|-7713
Meerut||IN|2898|7771
Virār|Virar|IN|1946|7281
Nowrangapur||IN|1923|8255
Karbala||IQ|3262|4402
Changzhi||CN|3618|11311|Shanxi
Tianshui||CN|3458|10574
Sadr City||IQ|3339|4446
Yangpu||CN|3126|12152
Mombasa||KE|-405|3966
Mandalay||MM|2197|9608
Srinagar||IN|3409|7481|Jammu and Kashmir
Barranquilla||CO|1097|-7478
Chelyabinsk||RU|5516|6143
Mérida|Merida|MX|2097|-8962
Hiroshima||JP|3440|13245
Santiago de los Caballeros||DO|1945|-7069
Shymkent||KZ|4231|6960
Weinan||CN|3450|10951
Ghāziābād|Ghaziabad|IN|2867|7744
Matola||MZ|-2596|3246
Dhanbad||IN|2380|8643
Arequipa||PE|-1640|-7154
Fes||MA|3403|-500
Gustavo Adolfo Madero||MX|1949|-9911
Nouakchott||MR|1809|-1598
Jiaxing||CN|3075|12075
Aurangabad||IN|1988|7534|Maharashtra
Zhongwei||CN|3751|10519
Omsk||RU|5499|7337
Pikine||SN|1476|-1739
Pekanbaru||ID|52|10144
Panjin||CN|4112|12207
Prague||CZ|5009|1442
Varanasi||IN|2532|8301
Jiujiang||CN|2970|11600
Samara||RU|5321|5014
Aba||NG|511|737
Amritsar||IN|3162|7488
Birmingham||GB|5248|-190
Copenhagen||DK|5568|1257
Sofia||BG|4270|2332
Anyang||CN|3610|11438
Yerevan||AM|4018|4451
Vijayawada||IN|1651|8065
Fengxiang||CN|3086|12147
Bijie||CN|2730|10529
Monterrey||MX|2568|-10032
Kigali||RW|-195|3006
Rostov-on-Don||RU|4722|3971
Zhuzhou||CN|2783|11315
Rui’an|Rui'an|CN|2778|12066
Malingao||PH|716|12448
Touba||SN|1486|-1588
Ufa||RU|5474|5597
Ranchi||IN|2334|8531
Zoucheng||CN|3540|11697
Shangrao||CN|2845|11794
Lilongwe||MW|-1397|3379
Huaibei||CN|3397|11679
Maiduguri||NG|1185|1316
Xuhui||CN|3120|12145
Meishan||CN|3004|10384
Mwanza||TZ|-252|3290
Ulsan||KR|3554|12931
Sendai||JP|3827|14087|Miyagi
Krasnoyarsk||RU|5604|9293
Fuzhou||CN|2796|11633|Jiangxi
Bandar Lampung||ID|-543|10526
Guigang||CN|2312|10959
Oslo||NO|5991|1075
Jabalpur||IN|2317|7995
Ilorin||NG|850|454
Aden||YE|1278|4504
Bogor||ID|-659|10679
Ciudad Nezahualcoyotl||MX|1940|-9901
Hengyang||CN|2689|11262
Prayagraj||IN|2544|8184
Trujillo||PE|-812|-7903
Visakhapatnam||IN|1768|8320
Goyang-si||KR|3766|12684
Yulin||CN|2263|11015
Jodhpur||IN|2627|7301|Rajasthan
Gwalior||IN|2623|7817
Jingzhou||CN|3035|11219
Gqeberha||ZA|-3396|2561
Voronezh||RU|5167|3919
Xinxiang||CN|3519|11380
Yichun||CN|2783|11440|Jiangxi
Sokoto||NG|1306|524
Jos||NG|993|889
Tangier||MA|3577|-580
Xianyang||CN|3434|10870
Mexicali||MX|3263|-11545
Pointe-Noire||CG|-478|1186
Maceió|Maceio|BR|-967|-3574
Campinas||BR|-2291|-4706|São Paulo
Sanya||CN|1825|10951
Rangpur||BD|2575|8925
Kirkuk||IQ|3547|4439
Ashgabat||TM|3795|5838
Shaoguan||CN|2480|11358
Howrah||IN|2258|8832
Raipur||IN|2123|8163|Chhattisgarh
Changwon||KR|3523|12868
Longyan||CN|2507|11702
Köln|Koeln|DE|5093|695
Dublin||IE|5333|-625
Tiruchirappalli||IN|1082|7870
Yongzhou||CN|2642|11161
Brussels||BE|5085|435
Zamboanga||PH|691|12207
Ottawa||CA|4541|-7570
Huzhou||CN|3087|12009
Xinyi||CN|2237|11095|Guangdong
Volgograd||RU|4871|4450
Khartoum North||SD|1565|3253
Edmonton||CA|5355|-11347
Wuwei||CN|3793|10263
Jacksonville||US|3033|-8166|Florida
Fort Worth||US|3273|-9732
Yishui||CN|3578|11863
Hanzhong||CN|3308|10702
Hezhou||CN|2440|11157
Kota||IN|2518|7584|Rajasthan
Zhu Cheng City||CN|3600|11940
Dongying||CN|3746|11849
Luzhou||CN|2889|10543
San Jose||US|3734|-12189
Sholapur||IN|1767|7591
Marrakesh||MA|3163|-800
Guatemala City||GT|1464|-9051
Meizhou||CN|2429|11612
Yueyang||CN|2937|11309
Laiwu||CN|3619|11766
Lviv||UA|4984|2402
Esenyurt||TR|4103|2868
Perm||RU|5801|5625
Zaria||NG|1111|772
Chiba||JP|3560|14012
Pingdingshan||CN|3373|11332
Ciudad Guayana||VE|835|-6264
Sargodha||PK|3209|7267
Dnipro||UA|4847|3504
Austin||US|3027|-9774|Texas
Managua||NI|1213|-8625
Bengbu||CN|3294|11736
Salé|Sale|MA|3405|-680
Jerusalem||IL|3177|3522
Chandigarh||IN|3074|7679
Feicheng||CN|3625|11677|Shandong
Cebu City||PH|1032|12389
Sanhe||CN|3998|11707|Hebei
Guli||CN|2888|12003
Tiruppur||IN|1112|7735
Guwahati||IN|2618|9175
Xiangtan||CN|2785|11290
Linfen||CN|3609|11152
Victoria||HK|2229|11414
Zhenjiang||CN|3221|11946
Enugu||NG|644|750
Rosario||AR|-3295|-6064
Sulţānah|Sultanah|SA|2449|3959
Huludao||CN|4075|12084
Hubballi||IN|1535|7513
Padang||ID|-95|10035
Kitakyushu||JP|3385|13085
Taiz||YE|1358|4402
Kingston||JM|1800|-7679
Baoshan||CN|2512|9916|Yunnan
Chihuahua||MX|2864|-10609
Nay Pyi Taw||MM|1974|9613
Eskişehir|Eskisehir|TR|3978|3052
Mysuru||IN|1230|7664
Chengde||CN|4095|11796
Salem||IN|1165|7816
São Luís|Sao Luis|BR|-253|-4430
Seongnam-si||KR|3744|12714
Cartagena||CO|1040|-7549
Antipolo||PH|1463|12112
Columbus||US|3996|-8300|Ohio
Sialkot||PK|3249|7453
Charlotte||US|3523|-8084
Laibin||CN|2375|10922
Warri||NG|552|575
Naples||IT|4085|1427
Xiaogan||CN|3093|11392
Wuchuan||CN|2146|11077
Odesa||UA|4649|3074
Campo Grande||BR|-2044|-5465
Ziyang||CN|3012|10465
Bobo-Dioulasso||BF|1118|-429
Bahawalpur||PK|2940|7168
Quzhou||CN|2896|11887
Blantyre||MW|-1578|3501
Donetsk||UA|4802|3780
Abū Ghurayb|Abu Ghurayb|IQ|3331|4418
Qom||IR|3464|5088
Bishkek||KG|4287|7459
Krasnodar||RU|4505|3898
Natal||BR|-580|-3521
Pingxiang||CN|2762|11385|Jiangxi
Malang||ID|-798|11263
Cancún|Cancun|MX|2117|-8685
Indianapolis||US|3977|-8616
Gurugram||IN|2846|7703
Bhubaneswar||IN|2027|8583
El Alto||BO|-1650|-6816
Zhoushan||CN|2999|12220
Qiqihar||CN|4734|12396
Mulenvos||AO|-887|1333
Sulaymaniyah||IQ|3556|4543
Marseille||FR|4330|538
Bhiwandi||IN|1930|7306
Soshanguve||ZA|-2547|2810
Laiyang||CN|3698|12071
Daye||CN|3008|11495
Teresina||BR|-509|-4280
Ankang||CN|3268|10902
Jalandhar||IN|3133|7558
Rotterdam||NL|5192|448
Langfang||CN|3952|11671
Lhasa||CN|2965|9110
Duque de Caxias||BR|-2279|-4331
Viana||AO|-891|1337
Jiaozuo||CN|3524|11324
Samarinda||ID|-49|11715
Benxi||CN|4129|12376
Wanxian||CN|3082|10837
Guang’an|Guang'an|CN|3047|10664
Johor Bahru||MY|147|10376
Arifwala||PK|3029|7307
Pasig City||PH|1459|12106
Cheongju-si||KR|3664|12749
Kanayannur||IN|997|7627
Tegucigalpa||HN|1408|-8721
Bucheon-si||KR|3750|12678
Thanh Hóa|Thanh Hoa|VN|1980|10577
Turin||IT|4507|769
Al Ain City||AE|2419|5576
Libreville||GA|39|945
Saratov||RU|5154|4599
Ulan Bator||MN|4791|10688
Weihai||CN|3751|12211
Takeo||KH|1099|10478
Nova Iguaçu|Nova Iguacu|BR|-2276|-4345
Cochabamba||BO|-1738|-6616
Ahvaz||IR|3132|4868
Vientiane||LA|1797|10260
São Bernardo do Campo|Sao Bernardo do Campo|BR|-2369|-4656
Shangyu||CN|3002|12087
Xinyu||CN|2780|11493
Pietermaritzburg||ZA|-2962|3039
Yibin||CN|2876|10464
Naucalpan de Juárez|Naucalpan de Juarez|MX|1948|-9924
Kampung Baru Subang||MY|315|10153
Bouaké|Bouake|CI|769|-503
Taicang||CN|3145|12109
San Francisco||US|3777|-12242
Sakai||JP|3458|13547|Osaka
Valencia||ES|3947|-38
Jinshan||CN|3084|12129|Shanghai
Chenzhou||CN|2580|11303
João Pessoa|Joao Pessoa|BR|-712|-3486
Bukavu||CD|-249|2884
Kraków|Krakow|PL|5006|1994
Dandong||CN|4013|12439
Barcelona||VE|1014|-6469
Bangui||CF|436|1855
Hermosillo||MX|2909|-11097
Bhayandar||IN|1930|7285
Culiacán|Culiacan|MX|2480|-10739
Petaling Jaya||MY|311|10161
Anqing||CN|3051|11705
Oran||DZ|3570|-64
Freetown||SL|849|-1324
San Pedro Sula||HN|1551|-8803
Narela||IN|2885|7709
Xingtai||CN|3706|11449
Niigata||JP|3792|13904
Muscat||OM|2358|5841
Zarqa||JO|3207|3609
Çankaya|Cankaya|TR|3992|3286
Küçükçekmece|Kuecuekcekmece|TR|4099|2877
Hamamatsu||JP|3470|13773
Kolwezi||CD|-1071|2547
Vinh||VN|1867|10569
Thiruvananthapuram||IN|849|7695
Zhaotong||CN|2732|10372
Panzhihua||CN|2659|10171
Chuzhou||CN|3232|11830
Seattle||US|4761|-12233
Port Said||EG|3127|3230
Cúcuta|Cucuta|CO|791|-7250
Homs||SY|3472|3673
Xuancheng||CN|3095|11876
Ibb||YE|1397|4418
Tasikmalaya||ID|-733|10822
Nampula||MZ|-1512|3927
Bujumbura||BI|-338|2936
Tyumen||RU|5715|6553
Erzurum||TR|3991|4128
Anshun||CN|2625|10593
Dodoma||TZ|-617|3574
Rajshahi||BD|2437|8860
Dera Ismail Khan||PK|3183|7090
Sorocaba||BR|-2350|-4746
Wuzhou||CN|2348|11129
Ipoh||MY|458|10108
Qinhuangdao||CN|3994|11959
Benghazi||LY|3211|2007
Uberlândia|Uberlandia|BR|-1892|-4828
Alīgarh|Aligarh|IN|2788|7807
Shaoyang||CN|2724|11146
Malatya||TR|3835|3832
Winnipeg||CA|4988|-9715
Ōta|Ota|JP|3556|13972|Tokyo
Andijon||UZ|4078|7235
Bareilly||IN|2837|7943
Buraydah||SA|2633|4397
Hegang||CN|4735|13029
Morelia||MX|1970|-10118
Riga||LV|5695|2411
Zhuanghe||CN|3970|12299
Amsterdam||NL|5237|489
Cagayan de Oro||PH|848|12465
Ma’anshan|Ma'anshan|CN|3169|11851
Shah Alam||MY|309|10153
Bağcılar|Bagcilar|TR|4104|2886
Shizuishan||CN|3898|10639
Kumamoto||JP|3281|13069
Oyo||NG|785|393
Serang||ID|-612|10615
Torreón|Torreon|MX|2554|-10342
Deyang||CN|3113|10438
Abeokuta||NG|716|335
Al Ḩudaydah|Al Hudaydah|YE|1480|4295
Yangquan||CN|3786|11356
Akure||NG|725|519
Denver||US|3974|-10498
Osasco||BR|-2353|-4679
Kikolo||AO|-878|1333
Maianga||AO|-885|1324
São José dos Campos|Sao Jose dos Campos|BR|-2318|-4589
Aihara||JP|3560|13932
Evaton||ZA|-2653|2785
Valenzuela||PH|1470|12097
Muzaffarābād|Muzaffarabad|PK|3437|7347
Okayama||JP|3465|13393
San Luis Potosí|San Luis Potosi|MX|2215|-10097
Aguascalientes||MX|2188|-10228
General Santos||PH|611|12517
Zhumadian||CN|3298|11403
Morādābād|Moradabad|IN|2884|7878
Sagamihara||JP|3557|13924
Mississauga||CA|4358|-7966
Namangan||UZ|4100|7167
Zaporizhzhya||UA|4785|3512
Zanzibar||TZ|-616|3920
Saltillo||MX|2543|-10098
Latakia||SY|3553|3579
Warangal||IN|1800|7958
Paranaque City||PH|1448|12102
Tolyatti||RU|5353|4935
Santo Domingo Oeste||DO|1850|-7000
Santo Domingo Este||DO|1849|-6985
Battagram||PK|3468|7302
Suez||EG|2997|3253
Changzhi||CN|3521|11174|Shanxi
Ribeirão Preto|Ribeirao Preto|BR|-2118|-4781
Agadir||MA|3042|-960
Sarajevo||BA|4385|1836
Balikpapan||ID|-127|11683
Changning||CN|3122|12142|Shanghai
Bauchi||NG|1031|984
Shizuoka||JP|3498|13838
Tunis||TN|3682|1017
Zhangjiakou||CN|4078|11487
Washington||US|3890|-7704|District of Columbia
Nashville||US|3617|-8678
Fuxin||CN|4202|12166
Ta’if|Ta'if|SA|2127|4042
Changsha||CN|2238|11268|Guangdong
Huangshi||CN|3025|11505
Liaoyang||CN|4127|12317
Hlaingthaya||MM|1685|9607
Beira||MZ|-1984|3484
Hongkou||CN|3125|12149
Zaragoza||ES|4166|-88
Sevilla||ES|3738|-597
Baise||CN|2389|10663
Pontianak||ID|-3|10932
Situbondo||ID|-771|11401
Agege||NG|662|333
Binzhou||CN|3737|11802
Oklahoma City||US|3547|-9752
Yuncheng||CN|3502|11099
Dezhou||CN|3745|11637
Dushanbe||TJ|3854|6878
Cotonou||BJ|637|242
El Paso||US|3176|-10649
Gorakhpur||IN|2677|8337
Guadalupe||MX|2568|-10026|Nuevo León
Wrocław|Wroclaw|PL|5110|1703
Denpasar||ID|-865|11522
Guntur||IN|1630|8046
Katsina||NG|1299|760
Sanmenxia||CN|3478|11119
E’zhou|E'zhou|CN|3040|11489
Camama||AO|-894|1327
Tabuk||SA|2840|3657
Kitwe||ZM|-1280|2821
Bulawayo||ZW|-2015|2858
Mudanjiang||CN|4455|12963
Aracaju||BR|-1091|-3707
Joinville||BR|-2630|-4885
Athens||GR|3798|2373
Zagreb||HR|4581|1598
Leshan||CN|2956|10376
Santo André|Santo Andre|BR|-2366|-4654
Vancouver||CA|4925|-12312
Rizhao||CN|3541|11953
Helsinki||FI|6017|2494
Cheonan||KR|3681|12715
Acapulco de Juárez|Acapulco de Juarez|MX|1685|-9991
Dongcun||CN|3678|12116
Banjarmasin||ID|-332|11459
Puducherry||IN|1193|7983
Suining||CN|3051|10557
Brampton||CA|4368|-7977
Huangpu||CN|3124|12148
Golfe||AO|-887|1326
Puyang||CN|3576|11504|Henan
Soacha||CO|458|-7422
Boston||US|4236|-7106
Tlalnepantla||MX|1954|-9920
Portland||US|4552|-12268|Oregon
Calumbo||AO|-915|1342
Tlaquepaque||MX|2064|-10329
Frankfurt am Main||DE|5012|868
Macau||MO|2220|11355
Palermo||IT|3812|1336
Izhevsk||RU|5685|5320
Colombo||LK|694|7985
Maturín|Maturin|VE|975|-6318
Amravati||IN|2093|7775
Lingyuan||CN|4124|11940
Detroit||US|4233|-8305
Mingguang||CN|3278|11796|Anhui
Osogbo||NG|777|456
Bikaner||IN|2802|7331
Jaboatão dos Guararapes|Jaboatao dos Guararapes|BR|-811|-3501
Hoji ya Henda||AO|-881|1329
Las Vegas||US|3617|-11514
Hwaseong-si||KR|3721|12682
Gold Coast||AU|-2800|15343
Łódź|Lodz|PL|5177|1947
Jeonju||KR|3582|12715
Chongming||CN|3162|12170
Al Aḩmadī|Al Ahmadi|KW|2908|4808
Cuenca||EC|-290|-7900
Chisinau||MD|4701|2886
Likasi||CD|-1098|2674
Jambi City||ID|-160|10362
Hebi||CN|3573|11429
Comilla||BD|2346|9119
Tshikapa||CD|-642|2080
Chunian||PK|3097|7398
Kochi||IN|994|7626
Memphis||US|3515|-9005
Jingmen||CN|3103|11220
Barnaul||RU|5336|8373
Piura||PE|-518|-8066
Siping||CN|4316|12438
Bhilai||IN|2121|8143
Ndola||ZM|-1296|2864
Contagem||BR|-1993|-4405
Ulyanovsk||RU|5433|4839
Djibouti||DJ|1159|4315
Glasgow||GB|5587|-426
Panshan||CN|4119|12205
Louisville||US|3825|-8576|Kentucky
Irkutsk||RU|5230|10429
Ansan-si||KR|3732|12682
Al Mansurah||EG|3104|3138
Kermanshah||IR|3431|4706
Jiaozhou||CN|3628|12000
Düsseldorf|Duesseldorf|DE|5122|678
Suizhou||CN|3171|11336
Villa Nueva||GT|1453|-9059
Khabarovsk||RU|4846|13510
Cuiabá|Cuiaba|BR|-1560|-5610
Arusha||TZ|-337|3668
Feira de Santana||BR|-1227|-3897
Las Piñas|Las Pinas|PH|1445|12098
Chizhou||CN|3066|11748
Coyoacán|Coyoacan|MX|1935|-9916
Stuttgart||DE|4878|918
Ya'an||CN|2999|10300
Cuttack||IN|2046|8588
Borivli||IN|1923|7286
Chiclayo||PE|-677|-7985
Yaroslavl||RU|5763|3987
Gothenburg||SE|5771|1197
Kawaguchi||JP|3581|13971
Bukit Rahman Putra||MY|322|10156
Jhang Sadr||PK|3127|7232
Ha'il||SA|2752|4169
Bhavnagar||IN|2176|7215
Benoni||ZA|-2619|2832
Vladivostok||RU|4311|13187
Tuxtla||MX|1675|-9312
Kryvyy Rih||UA|4791|3339
Sanming||CN|2625|11762
Islamabad||PK|3372|7304
Sāngli|Sangli|IN|1685|7456
Jamnagar||IN|2247|7007
Lubango||AO|-1492|1349
Pokhara||NP|2827|8397
Shuangyashan||CN|4668|13113
Borama||SO|994|4318
Luancheng||CN|3788|11465
Makhachkala||RU|4298|4750
Anyang-si||KR|3739|12693
Huambo||AO|-1278|1574
Samarkand||UZ|3965|6696
Mengzi||CN|2337|10338
Kagoshima||JP|3157|13055
Mukalla||YE|1454|4912
Rasht||IR|3728|4959
Mar del Plata||AR|-3800|-5756
Essen||DE|5146|701
Al Maḩallah al Kubrá|Al Mahallah al Kubra|EG|3097|3117
Málaga|Malaga|ES|3672|-442
Shekhupura||PK|3171|7399
Yingkou||CN|4066|12223
Zhangzhou||CN|2451|11766
Reynosa||MX|2608|-9828
Thuận An|Thuan An|VN|1092|10671
Dortmund||DE|5151|747
Baltimore||US|3929|-7661
Pelentong||MY|152|10382
Cimahi||ID|-687|10754
Londrina||BR|-2331|-5116
Bucaramanga||CO|712|-7312
Genoa||IT|4440|894
Hachiōji|Hachioji|JP|3566|13932
Malacca||MY|220|10224
Nha Trang||VN|1225|10919
Kerman||IR|3028|5708
Orūmīyeh|Orumiyeh|IR|3755|4508
Bahçelievler|Bahcelievler|TR|4100|2886
Tanta||EG|3079|3100
Jammu||IN|3274|7486
Iskandar Puteri||MY|139|10362
Calamba||PH|1421|12117
Tlalpan||MX|1930|-9916
Herāt|Herat|AF|3435|6220
Dongsheng||CN|3982|10998
Gujrat||PK|3257|7408
Tomsk||RU|5650|8498
Ümraniye|UEmraniye|TR|4102|2912
Shihezi||CN|4430|8604
Nakuru||KE|-31|3607
Hamilton||CA|4325|-7985
Irbid||JO|3256|3585
Manchester||GB|5348|-224
Kota Bharu||MY|612|10224
Surrey||CA|4911|-12283
Meknes||MA|3389|-555
Puente Alto||CL|-3361|-7058
Nyala||SD|1205|2488
Xinmin||CN|4199|12283|Liaoning
Dresden||DE|5105|1374
Orenburg||RU|5177|5510
Albuquerque||US|3508|-10665
Bokāro|Bokaro|IN|2367|8615
Asmara||ER|1534|3893
Sukkur||PK|2770|6886
Milwaukee||US|4304|-8791
Wenchang||CN|1955|11080
Ile-Ife||NG|748|456
Gombe||NG|1029|1117
Hamhŭng|Hamhung|KP|3992|12754
Kemerovo||RU|5535|8610
Nasiriyah||IQ|3106|4626
Bloemfontein||ZA|-2912|2621
Sheffield||GB|5338|-147
Santiago de Cuba||CU|2002|-7582
Cuautitlán Izcalli|Cuautitlan Izcalli|MX|1964|-9922
Benguela||AO|-1258|1340
Chuxiong||CN|2504|10155
Balbala||DJ|1156|4311
Huaihua||CN|2756|11000
Sishui||CN|3565|11728
Muntinlupa||PH|1439|12105
Zahedan||IR|2950|6086
Banqiao||TW|2501|12147
Nanded||IN|1916|7731
Kozhikode||IN|1125|7578
Ulanqab||CN|4099|11313
Cabinda||AO|-556|1219
Ajegunle||NG|645|333
Pristina||XK|4267|2117
Ogbia||NG|469|632
Jiamusi||CN|4680|13031
Korla||CN|4176|8615
Kolhāpur|Kolhapur|IN|1670|7423
Porto Velho||BR|-876|-6390
San Miguel de Tucumán|San Miguel de Tucuman|AR|-2682|-6521
Kuantan||MY|381|10333
Sevastopol||UA|4461|3352
Nellore||IN|1445|7999
Bremen||DE|5308|881
Wanning||CN|1880|11038
Owerri||NG|548|703
Kota Kuala Muda||MY|559|10037
Sungai Petani||MY|565|10049
Xinzhou||CN|3841|11273|Shanxi
Kotō|Koto|JP|3278|13075
Kalaburagi||IN|1734|7684
Tucson||US|3222|-11093
Selayang Baru Utara||MY|325|10167
Vilnius||LT|5469|2528
Ajmer||IN|2645|7464
Pingdu||CN|3678|11995
Fresno||US|3675|-11977|California
Mbeya||TZ|-890|3345
Juiz de Fora||BR|-2176|-4335
Jebel Ali||AE|2500|5511
Calabar||NG|496|833
Oujda||MA|3468|-191
Novokuznetsk||RU|5376|8714
Ryazan’|Ryazan'|RU|5463|3970
Ji’an|Ji'an|CN|2712|11498|Jiangxi
Sahiwal||PK|3067|7310|Punjab
Mersin||TR|3681|3464
Nilüfer|Niluefer|TR|4021|2892
Leeds||GB|5380|-155
Poznań|Poznan|PL|5241|1693
Aqsu||CN|4118|8028
Ebute Ikorodu||NG|660|349
Ananindeua||BR|-137|-4837
Tanggu||CN|3902|11765
Pasir Gudang||MY|146|10391
Astrakhan||RU|4635|4804
Okara||PK|3081|7345
Nansana||UG|36|3253
Kimhae||KR|3523|12888
Ar Raqqah||SY|3595|3901
Québec|Quebec|CA|4681|-7121
Cuauhtémoc|Cuauhtemoc|MX|1945|-9915|Mexico City
Shangluo||CN|3387|10993
Himeji||JP|3482|13470
Ibagué|Ibague|CO|444|-7520
Antwerp||BE|5122|440
Assiut||EG|2718|3118
Hamadān|Hamadan|IR|3480|4851
Qionghai||CN|1924|11046
Aparecida de Goiânia|Aparecida de Goiania|BR|-1682|-4924
Cangzhou||CN|3831|11685
Mohammadpur||BD|2490|8853
Surakarta||ID|-756|11083
Yuanping||CN|3872|11276
San Salvador||SV|1369|-8919
Beihai||CN|2148|10912|Guangxi
Van||TR|3849|4338
Sacramento||US|3858|-12149
Thủ Đức|Thu GJuc|VN|1085|10677
Üsküdar|UEskuedar|TR|4102|2901
Penza||RU|5320|4501
Mazār-e Sharīf|Mazar-e Sharif|AF|3671|6711
Kandahār|Kandahar|AF|3161|6571
Hengshui||CN|3774|11568
Dehradun||IN|3032|7803
Erode||IN|1134|7773
Lyon||FR|4575|485
Salta||AR|-2481|-6542
Serra||BR|-2013|-4031
Esenler||TR|4104|2888
Daxing’anling|Daxing'anling|CN|5233|12471
Qui Nhon||VN|1378|10922
Al Fayyum||EG|2931|3084
Durgapur||IN|2352|8731|West Bengal
Utsunomiya||JP|3657|13988
Victoria de Durango||MX|2402|-10466
Belford Roxo||BR|-2276|-4340
Lisbon||PT|3873|-915
Rahim Yar Khan||PK|2842|7030
Ulhasnagar||IN|1922|7315
Guangyuan||CN|3244|10582
Loni||IN|2875|7729
Siliguri||IN|2671|8843
Nuremberg||DE|4945|1108
Niterói|Niteroi|BR|-2288|-4310
Ujjain||IN|2318|7578
Hannover||DE|5237|973
Edinburgh||GB|5595|-320
Macapá|Macapa|BR|4|-5107
Xianning||CN|2984|11432
Toulouse||FR|4360|144
Thembisa||ZA|-2600|2823
Carrefour||HT|1853|-7240
Matsuyama||JP|3384|13277
Bilimora||IN|2077|7296
Kasur||PK|3112|7445
Atlanta||US|3375|-8439
Heroica Matamoros||MX|2588|-9750
Makati City||PH|1455|12103
Tonghua||CN|4172|12593
Mianzhu, Deyang, Sichuan||CN|3134|10422
Naberezhnyye Chelny||RU|5574|5242
Lipetsk||RU|5259|3955
Kikwit||CD|-504|1882
Florianópolis|Florianopolis|BR|-2760|-4855
Banan||CN|2938|10654
Newcastle||AU|-3293|15178
Tuen Mun||HK|2239|11397
Zhangye||CN|3893|10045
Kirov||RU|5860|4966|Kirov Oblast
Kashgar||CN|3947|7599
Mukim Pulai||MY|153|10367
Najrān|Najran|SA|1749|4413
Zhoukou||CN|3361|11465
Leipzig||DE|5134|1237
Pingliang||CN|3554|10669
Duisburg||DE|5143|677
Āsansol|Asansol|IN|2368|8698
Arāk|Arak|IR|3409|4970
Maipú|Maipu|CL|-3351|-7077
Homyel'||BY|5243|3098
Aktobe||KZ|5028|5721
Kota Kinabalu||MY|597|11607
Talatona||AO|-892|1319
Kampung Larkin Lama||MY|150|10374
Kota Damansara||MY|315|10158
Jalalpur Pirwala||PK|2951|7122
Mangaluru||IN|1292|7486
Zhucheng||CN|3599|11940
Santa Marta||CO|1124|-7419
Matsudo||JP|3578|13990
Hāthazāri|Hathazari|BD|2251|9181
Lapu-Lapu City||PH|1031|12395
Karagandy||KZ|4980|7310
Loudi||CN|2773|11199
Liverpool||GB|5341|-298
Sha Tin||HK|2238|11418
Dera Ghazi Khan||PK|3005|7064
Hecun||CN|3653|11411
Higashiosaka||JP|3467|13558
Pindi Bhattian||PK|3190|7327
Cheboksary||RU|5613|4725
Pohang||KR|3603|12936
Shanwei||CN|2278|11535
Montería|Monteria|CO|875|-7588
Ruiru||KE|-115|3696
Valledupar||CO|1047|-7325
Belagavi||IN|1585|7450
Ajman||AE|2540|5548
Jianshui||CN|2428|10122
Sancaktepe||TR|4100|2923
Port Sudan||SD|1962|3722
Toluca||MX|1929|-9965
Ciudad López Mateos|Ciudad Lopez Mateos|MX|1954|-9923
Al Khuşūş|Al Khusus|EG|3015|3132
Jeju City||KR|3351|12652
Gdańsk|Gdansk|PL|5435|1865
Miami||US|2577|-8019
Omaha||US|4126|-9594
Nishinomiya||JP|3472|13533
Masina||CD|-438|1539
Sahāranpur|Saharanpur|IN|2997|7755
Vellore||IN|1292|7913
Kurashiki||JP|3458|13377
Campos dos Goytacazes||BR|-2175|-4133
Angeles City||PH|1515|12058
Bhātpāra|Bhatpara|IN|2287|8840
Jijiga||ET|935|4280
Tula||RU|5420|3762
Najaf||IQ|3203|4435
Raleigh||US|3577|-7864
Imus||PH|1443|12094
Xichang||CN|2790|10226|Sichuan
Malegaon||IN|2055|7453
Zaoyang||CN|3213|11275
São José do Rio Preto|Sao Jose do Rio Preto|BR|-2082|-4938
Caxias do Sul||BR|-2917|-5118
Karabağlar|Karabaglar|TR|3838|2713
Okene||NG|755|624
Uijeongbu-si||KR|3774|12705
Bristol||GB|5146|-260
East London||ZA|-3302|2791
Chéngguān Qū|Chengguan Qu|CN|2964|9104
Yazd||IR|3190|5437
Hargeysa||SO|956|4406
Ōita|Oita|JP|3323|13160
Jincheng||CN|3550|11283
Hongjiang||CN|2711|11000
Modīnagar|Modinagar|IN|2883|7757
Taoyuan||TW|2499|12130
Eldoret||KE|52|3527
Kansas City||US|3910|-9458|Missouri
Yan’an|Yan'an|CN|3660|10949
Kaliningrad||RU|5471|2051
Skopje||MK|4200|2143
Kupang||ID|-1017|12361
Vereeniging||ZA|-2667|2793
The Hague||NL|5208|430
Long Beach||US|3377|-11819|California
Gaya||IN|2480|8500
Iloilo||PH|1070|12256
Shouguang||CN|3688|11874
Jingdezhen||CN|2929|11721
Murcia||ES|3799|-113
Mesa||US|3342|-11182
Halifax||CA|4464|-6358
Morogoro||TZ|-682|3766
Marikina City||PH|1465|12111
Kenitra||MA|3426|-658
Seeb||OM|2367|5819
Cilegon||ID|-601|10605
Mykolayiv||UA|4698|3199
Fukuyama||JP|3448|13337
Staten Island||US|4056|-7414
Nanping||CN|2664|11817|Fujian
Pereira||CO|481|-7569
Ciudad Apodaca||MX|2578|-10019
São João de Meriti|Sao Joao de Meriti|BR|-2280|-4337
Ambattur||IN|1310|8016
Kanazawa||JP|3660|13662
Gonder||ET|1260|3747
Mandaluyong City||PH|1458|12104
Mixco||GT|1463|-9061
Paju||KR|3776|12677
Jardim Presidente Dutra||BR|-2343|-4643
Longshan||CN|4289|12514|Jilin
Ikare||NG|753|575
Nova Vida||AO|-891|1322
Vũng Tàu|Vung Tau|VN|1035|10708
Maracay||VE|1025|-6759
Tamale||GH|940|-84
Heyuan||CN|2373|11468
Dĩ An|Di An|VN|1091|10677
Kira||UG|40|3263
Esna||EG|2529|3255
Huangshan||CN|2971|11831|Anhui
Ḩamāh|Hamah|SY|3513|3676
Jalgaon||IN|2100|7557
Kurnool||IN|1583|7804
Yola||NG|921|1248
Tieling||CN|4229|12384
Rạch Giá|Rach Gia|VN|1001|10508
Amagasaki||JP|3472|13542
Manado||ID|148|12485
Santo Domingo de los Colorados||EC|-25|-7918
Ţarţūs|Tartus|SY|3489|3589
Mek'ele||ET|1350|3948
Nazrēt|Nazret|ET|855|3927
Colorado Springs||US|3883|-10482
Huancayo||PE|-1207|-7521
Al Hillah||IQ|3246|4442
Mbandaka||CD|5|1826
Malanje||AO|-954|1634
Namp’o|Namp'o|KP|3874|12541
Ciudad General Escobedo||MX|2580|-10032
Bacolod City||PH|1067|12295
Virginia Beach||US|3685|-7598
Wafangdian||CN|3962|12201
Mansilingan||PH|1063|12298
Kahama||TZ|-383|3260
Hsinchu||TW|2480|12097
Katsushika||JP|3573|13985
Bornova||TR|3848|2724
Rāmgundam|Ramgundam|IN|1880|7945
Batman||TR|3789|4113
Yongji||CN|3487|11044
Lishui||CN|2846|11991
Udaipur||IN|2459|7371|Rajasthan
Warder||ET|697|4534
Wenshan City||CN|2336|10425
Eslamshahr||IR|3555|5124
Juba||SS|485|3158
Muratpaşa|Muratpasa|TR|3689|3076
Bắc Giang|Bac Giang|VN|2127|10619
Şanlıurfa|Sanliurfa|TR|3717|3879
Kursk||RU|5173|3618
Maheshtala||IN|2251|8825
Nam Định|Nam GJinh|VN|2043|10618
Constantine||DZ|3636|661
Patiāla|Patiala|IN|3034|7639
Boksburg||ZA|-2621|2826
Basuo||CN|1910|10867
Campina Grande||BR|-723|-3588
Ensenada||MX|3187|-11660
Elazığ|Elazig|TR|3867|3922
Jundiaí|Jundiai|BR|-2319|-4688
Xochimilco||MX|1925|-9910
Shyamnagar||IN|2283|8837
Dasmariñas|Dasmarinas|PH|1433|12094
Zhangjiajie||CN|2913|11048
Mataram||ID|-858|11612
Korhogo||CI|946|-563
Piracicaba||BR|-2273|-4765
Fujisawa||JP|3535|13948
Bissau||GW|1186|-1560
Zhongxiang||CN|3117|11258
Sandakan||MY|584|11812
Mawlamyine||MM|1649|9763
Laval||CA|4557|-7369
Palma||ES|3957|265
Montes Claros||BR|-1674|-4386
Sunch’ŏn|Sunch'on|KP|3943|12593
Sultangazi||TR|4111|2887
Uyo||NG|505|793
Bei’an|Bei'an|CN|4827|12660
Davangere||IN|1447|7593
Macheng||CN|3118|11502
Ado-Ekiti||NG|762|522
Manizales||CO|507|-7551
Masan||KR|3513|12683
Buôn Ma Thuột|Buon Ma Thuot|VN|1267|10804
Stavropol||RU|4503|4196
Shuozhou||CN|3932|11242
Kashiwa||JP|3586|13998
Ogbomoso||NG|813|424
Tel Aviv||IL|3208|3478
Buenaventura||CO|358|-7700|Valle del Cauca Department
Welkom||ZA|-2798|2674
Sham Shui Po||HK|2233|11416
Machida||JP|3554|13945
Zagazig||EG|3059|3150
Vinnytsya||UA|4923|2847
Ismailia||EG|3060|3227
Ningde||CN|2666|11952
Akola||IN|2071|7700
Kima Kieza||AO|-883|1330
Cusco||PE|-1353|-7197
Jiuquan||CN|3974|9852
Veracruz||MX|1918|-9614
Bryansk||RU|5327|3432
Maltepe||TR|4094|2916
Sumgayit||AZ|4059|4967
Tando Bago||PK|2479|6897
Kuala Terengganu||MY|533|10314
Toyota||JP|3508|13715|Aichi
Matadi||CD|-584|1346
Al Kharj||SA|2416|4733
Wong Tai Sin||HK|2235|11418
Minna||NG|962|655
Mandaluyong||PH|1458|12104
Xalapa de Enríquez|Xalapa de Enriquez|MX|1953|-9692
Rajpur Sonarpur||IN|2244|8843
Bratislava||SK|4815|1711
Taman Petaling||MY|320|10165
Shinagawa||JP|3364|13301
Al Ḩasakah|Al Hasakah|SY|3650|4075
Luxor||EG|2570|3264
London||CA|4298|-8123
Awasa||ET|706|3848
Chimoio||MZ|-1912|3348
Tando Allahyar||PK|2546|6872
Daloa||CI|688|-645
Bogura||BD|2485|8937
Barra da Tijuca||BR|-2300|-4337
Dingxi||CN|3557|10462
Bamenda||CM|596|1015
Tver||RU|5686|3590
Thái Nguyên|Thai Nguyen|VN|2159|10585
Boa Vista||BR|282|-6067
Rio Branco||BR|-997|-6781
Oakland||US|3780|-12227
Christchurch||NZ|-4353|17263
Korba||IN|2235|8270
Takamatsu||JP|3433|13405
Kowloon City||HK|2233|11419
Santos||BR|-2396|-4633
Tirana||AL|4133|1982
Petrolina||BR|-940|-4050
Mauá|Maua|BR|-2367|-4646
San Juan||PR|1847|-6611
Alor Setar||MY|612|10036
Tongchuan||CN|3490|10895|Shaanxi
Pasay||PH|1454|12100
Nuevo Laredo||MX|2748|-9952
Toyama||JP|3670|13722
Tétouan|Tetouan|MA|3558|-537
Zürich|Zuerich|CH|4737|855
Beylikdüzü|Beylikduezue|TR|4098|2864
Việt Trì|Viet Tri|VN|2132|10540
Azcapotzalco||MX|1949|-9919
Tampa||US|2795|-8246
Bunamwaya||UG|25|3256
Magnitogorsk||RU|5340|5901
Tulsa||US|3615|-9599
Jhānsi|Jhansi|IN|2546|7858
Tseung Kwan O||HK|2233|11425
Ciudad Bolívar|Ciudad Bolivar|VE|812|-6355
Kampung Kangkar Teberau||MY|153|10375
Koumassi||CI|530|-397
San Nicolás de los Garza|San Nicolas de los Garza|MX|2574|-10030
Guyuan||CN|3601|10628
Minneapolis||US|4498|-9326
Jayapura||ID|-253|14072
Thoothukudi||IN|877|7813
Ardabīl|Ardabil|IR|3825|4829
Ballari||IN|1514|7692
Chaoyang||CN|4157|12046|Liaoning
Gaza||PS|3150|3447
Maringá|Maringa|BR|-2343|-5194
Yokosuka||JP|3528|13967
Kom Ombo||EG|2448|3295
Nagasaki||JP|3275|12988
Gujangbagh||CN|3711|7993
Tonalá|Tonala|MX|2062|-10324|Jalisco
Zhijiang||CN|3042|11175
Panama City||PA|899|-7952
Uvira||CD|-340|2914
Hirakata||JP|3481|13565
Ivanovo||RU|5700|4097
Cumaná|Cumana|VE|1046|-6418
Newcastle||ZA|-2776|2993
Gumi||KR|3611|12834
Brno||CZ|4920|1661
Jixi||CN|4529|13096
Diadema||BR|-2369|-4662
Kuching||MY|155|11033
Gifu||JP|3542|13676
Caruaru||BR|-828|-3598
Tongling||CN|3095|11778
Tarlac City||PH|1548|12060
Toyonaka||JP|3478|13547
Kassala||SD|1545|3640
Miyazaki||JP|3192|13142
Lekki||NG|645|348
Antofagasta||CL|-2365|-7040
Bhāgalpur|Bhagalpur|IN|2524|8697
Agartala||IN|2384|9128
Bida||NG|908|601
Bunia||CD|156|3025
Antakya||TR|3621|3616
Quận Mười|Quan Muoi|VN|1077|10667
Sunshine Coast||AU|-2666|15308
Kisumu||KE|-10|3476
Luhansk||UA|4857|3931
Bengkulu||ID|-380|10227
Barinas||VE|862|-7023
Hancheng||CN|3546|11043
Vitória da Conquista|Vitoria da Conquista|BR|-1487|-4084
Wichita||US|3769|-9734
Al Hoceïma|Al Hoceima|MA|3525|-394
Szczecin||PL|5343|1455
Delmas||HT|1854|-7230
Liaozhong||CN|4151|12272
Vila Velha||BR|-2033|-4029
Bologna||IT|4449|1134
Sejong||KR|3659|12729
Cazenga||AO|-884|1328
Samsun||TR|4128|3634
Tallinn||EE|5944|2475
Tanga||TZ|-507|3910
El Obeid||SD|1318|3022
Lobito||AO|-1236|1354
Saurimo||AO|-966|2039
Bauru||BR|-2231|-4906
Bello||CO|634|-7556
Pasto||CO|121|-7728
Gaomi||CN|3638|11975
Santa Fe||AR|-3165|-6071
San-Pédro|San-Pedro|CI|475|-664
Gauriganj||IN|2621|8169
Makurdi||NG|773|852
Palu||ID|-91|11987
Takoradi||GH|490|-176
Samut Prakan||TH|1360|10060
Arlington||US|3274|-9711|Texas
Khamis Mushait||SA|1830|4273
Ambato||EC|-125|-7862
Carapicuíba|Carapicuiba|BR|-2352|-4684
Ojo de Agua||MX|1968|-9901
Windhoek||NA|-2256|1708
Abomey-Calavi||BJ|645|236
Bochum||DE|5148|722
Suita||JP|3476|13552
Chak Jhumra||PK|3157|7318
Kahramanmaraş|Kahramanmaras|TR|3758|3693
Chongzuo||CN|2238|10737
Okazaki||JP|3495|13717
Xico||MX|1928|-9894|México
Iztacalco||MX|1940|-9910
Kākināda|Kakinada|IN|1696|8224
Betim||BR|-1997|-4420
Las Palmas de Gran Canaria||ES|2810|-1542
Cotabato||PH|722|12425
Bawshar||OM|2358|5840
Latur||IN|1840|7657
Tanzhou||CN|2226|11347
Wellington||NZ|-4129|17478
Mazatlán|Mazatlan|MX|2322|-10642
Nizhny Tagil||RU|5792|5996
Irapuato||MX|2067|-10136
Ichinomiya||JP|3530|13680
Aswān|Aswan|EG|2409|3290
Savar||BD|2385|9025
Iaşi|Iasi|RO|4717|2760
Krugersdorp||ZA|-2609|2778
Pānihāti|Panihati|IN|2269|8837
Shibganj||BD|2500|8932|Rajshahi Division
Caucaia||BR|-374|-3865
Iquitos||PE|-375|-7325
Toyohashi||JP|3477|13738
Hechuan||CN|2999|10626
Pétionville|Petionville|HT|1851|-7229
Utrecht||NL|5209|512
Rajamahendravaram||IN|1701|8178
Cariacica||BR|-2026|-4042
Yogyakarta||ID|-780|11036
Dhule||IN|2090|7478
Yanzhou||CN|3555|11683
Minato||JP|3422|13515
Puchong||MY|300|10162
Ondo||NG|709|484
Pingyin||CN|3628|11645
Rohtak||IN|2889|7659
Bhawana||PK|3157|7265
Rustenburg||ZA|-2567|2724
Bakersfield||US|3537|-11902
Xuanhua||CN|4061|11506
Emalahleni||ZA|-2587|2923
Bafoussam||CM|548|1042
Thủ Dầu Một|Thu Dau Mot|VN|1098|10665
Takasaki||JP|3633|13902
Seremban||MY|273|10194
Miguel Hidalgo||MX|1943|-9920
Nagano||JP|3665|13818
Tawau||MY|424|11789
Cardiff||GB|5148|-318
Dachang||CN|3131|12142|Shanghai
Đống Đa|GJong GJa|VN|2101|10582
Chitungwiza||ZW|-1801|3108
Fenghuang||CN|2794|10960
Umuahia||NG|552|749
Puerto La Cruz||VE|1021|-6463
Uşak|Usak|TR|3867|2941
Bharatpur||NP|2768|8444
Itaquaquecetuba||BR|-2349|-4635
Natore||BD|2441|8899
6th of October City||EG|2982|3105
Leicester||GB|5264|-113
Cascavel||BR|-2496|-5346|Paraná
Canberra||AU|-3528|14913
Avellaneda||AR|-3466|-5837|Buenos Aires
Praia Grande||BR|-2401|-4640
Nara-shi||JP|3469|13580
Florence||IT|4378|1125
Ahilyanagar||IN|1909|7474
Kollam||IN|888|7658
Huanggang||CN|3045|11487|Hubei
Bradford||GB|5379|-175
Sukabumi||ID|-692|10693
Bilāspur|Bilaspur|IN|2208|8216|Chhattisgarh
Malabon||PH|1467|12094
Franca||BR|-2054|-4740
Cleveland||US|4150|-8170|Ohio
Iseyin||NG|797|360
Etobicoke||CA|4364|-7957
Yenagoa||NG|493|627
Gboko||NG|732|900
Samba||AO|-888|1320
Olinda||BR|-801|-3486
Pyeongtaek||KR|3699|12709
Petare||VE|1048|-6681
Bến Cát|Ben Cat|VN|1115|10660
Anqiu||CN|3643|11919
Alanya||TR|3654|3200
Larkana||PK|2756|6821
Al Qadarif||SD|1403|3538
Hrodna||BY|5368|2383
Cibinong||ID|-648|10685
Nawabshah||PK|2624|6840
New Orleans||US|2995|-9008
Keelung||TW|2513|12174
Malmö|Malmoe|SE|5561|1300
Jizhou||CN|3755|11557
Manukau City||NZ|-3699|17488
Maradi||NE|1350|710
Burewala||PK|3017|7265
Ataşehir|Atasehir|TR|4098|2912
Blumenau||BR|-2692|-4907
Nanqiao||CN|3092|12145
Mingora||PK|3478|7236
Santarém|Santarem|BR|-244|-5471
Wuppertal||DE|5126|715
Ulan-Ude||RU|5183|10760
Huocheng||CN|4405|8087
Ijebu Ode||NG|682|392
Maseru||LS|-2932|2748
Bhilwara||IN|2535|7464
Aurora||US|3973|-10483|Colorado
Viciebsk||BY|5519|3020
Sultanbeyli||TR|4096|2927
Taraz||KZ|4290|7137
Yangsan||KR|3534|12903
San Jose del Monte||PH|1481|12105
Abū al-Kahṣīb|Abu al-Kahsib|IQ|3044|4788
Gwangmyeong||KR|3748|12687
Zanjan||IR|3668|4850
Neiva||CO|293|-7528
Iwaki||JP|3705|14088
Vladimir||RU|5614|4040
Tete||MZ|-1616|3359
Bacoor||PH|1446|12094
Uberaba||BR|-1975|-4793
Wakayama||JP|3423|13517
Brahmapur||IN|1931|8479
Fengshan||TW|2263|12036
Fatih||TR|4102|2894
Misratah||LY|3238|1509
Cuíto|Cuito|AO|-1238|1693
Benito Juarez||MX|1940|-9916
Qyzylorda||KZ|4485|6551
Sinjhoro||PK|2603|6881
Kawagoe||JP|3591|13949
Takatsuki||JP|3485|13562
Muzaffarpur||IN|2612|8539
Tapachula de Córdova y Ordóñez|Tapachula de Cordova y Ordonez|MX|1491|-9226
Lhoka||CN|2924|9177
Villahermosa||MX|1799|-9294
Setapak||MY|321|10173
Mahilioŭ|Mahiliou|BY|5391|3034
Bandar Abbas||IR|2719|5628
Ras Al Khaimah||AE|2579|5594
Cabimas||VE|1040|-7145
Kendari||ID|-398|12252
Honolulu||US|2131|-15786
Anaheim||US|3384|-11791
Tarsus||TR|3692|3489
Pengze||CN|2990|11655
Bahir Dar||ET|1159|3739
Punāsa|Punasa|IN|2224|7639
Xilinhot||CN|4394|11607
São José dos Pinhais|Sao Jose dos Pinhais|BR|-2553|-4921
Quelimane||MZ|-1788|3689
Arkhangel’sk|Arkhangel'sk|RU|6455|4055
Muzaffarnagar||IN|2947|7770
Hulunbuir||CN|4921|11976
Dumai||ID|167|10144
Sikasso||ML|1132|-567
Sanandaj||IR|3531|4700
Chita||RU|5204|11349
San Pedro||PH|1436|12105
Alicante||ES|3835|-48
Bimbo||CF|426|1842
Kalemyo||MM|2319|9406
Belfast||GB|5460|-593
Long Bien||VN|2103|10590
Camagüey|Camagueey|CU|2138|-7792
Bilbao||ES|4326|-293
Ambon||ID|-370|12818
Brest||BY|5211|2372
Ribeirão das Neves|Ribeirao das Neves|BR|-1977|-4409
Chifeng||CN|4227|11896
Central Coast||AU|-3343|15137
Corrientes||AR|-2747|-5883
Hŭngnam|Hungnam|KP|3984|12763
Gwagwalada||NG|894|708
Avadi||IN|1311|8011
Yunlong||CN|3425|11725|Jiangsu
Koshigaya||JP|3589|13979
Coventry||GB|5241|-151
Belgorod||RU|5060|3658
Toamasina||MG|-1815|4940
Logan City||AU|-2764|15311
Ōtsu|Otsu|JP|3500|13587
Kosti||SD|1316|3266
Qitaihe||CN|4577|13100
Doha||QA|2529|5153
Kadapa||IN|1448|7882
Nakano||JP|3570|13967|Tokyo
Cirebon||ID|-671|10856
Turmero||VE|1023|-6747
Tokorozawa||JP|3580|13947
Cabanatuan City||PH|1549|12097
Pizhou||CN|3431|11795
Dire Dawa||ET|959|4187
Annaba||DZ|3690|777
Nice||FR|4370|727
Iligan||PH|823|12424
Soledad||CO|1092|-7476
Temara||MA|3393|-691
Paulista||BR|-794|-3487
Obalende||NG|645|342
Kukatpally||IN|1748|7841
Laixi||CN|3686|12053
Dihok||IQ|3687|4299
Kaluga||RU|5453|3627
Bắc Từ Liêm|Bac Tu Liem|VN|2107|10575
Celaya||MX|2052|-10081
Serekunda||GM|1344|-1668
Kafrul||BD|2379|9037
Karşıyaka|Karsiyaka|TR|3846|2711
Port-Vladimir||RU|6942|3311
Makiyivka||UA|4805|3793
Cuernavaca||MX|1893|-9923
Markham||CA|4387|-7927
São Vicente|Sao Vicente|BR|-2396|-4639
Kaesŏng|Kaesong|KP|3797|12655
Tungi||BD|2389|9040
Randburg||ZA|-2609|2800
Safi||MA|3230|-924
Simferopol||UA|4496|3411
Lublin||PL|5125|2257
Pelotas||BR|-3177|-5234
San José|San Jose|CR|993|-8408|San José
Orlando||US|2854|-8138
Viña del Mar|Vina del Mar|CL|-3302|-7155
Qazvin||IR|3627|5000
Asahikawa||JP|4377|14236
Kāmārhāti|Kamarhati|IN|2267|8837
Tepic||MX|2151|-10489
Wŏnju|Wonju|KR|3735|12795
Wad Medani||SD|1440|3352
Quận Mười Một|Quan Muoi Mot|VN|1076|10664
Nukus||UZ|4246|5961
Konak||TR|3840|2710
Maebashi||JP|3640|13908
Kita||JP|3575|13973
Ciudad Victoria||MX|2374|-9914
Soledad de Graciano Sánchez|Soledad de Graciano Sanchez|MX|2219|-10094
Kochi||JP|3355|13353
Bielefeld||DE|5203|853
Blida||DZ|3647|283
Kwai Chung||HK|2237|11414
Mandaue City||PH|1032|12392
Ganja||AZ|4068|4636
Khorramshahr||IR|3044|4818
Bonn||DE|5073|710
Mathura||IN|2750|7767
Hechi||CN|2469|10808
Bydgoszcz||PL|5312|1801
Smolensk||RU|5478|3205
Oral||KZ|5125|5143
Khorramabad||IR|3349|4836
Soyapango||SV|1371|-8914
Tongshan||CN|3418|11716
Guédiawaye|Guediawaye|SN|1477|-1740
Plovdiv||BG|4215|2475
Ciudad Obregón|Ciudad Obregon|MX|2749|-10994
Wŏnsan|Wonsan|KP|3915|12744
Pavlodar||KZ|5228|7697
Chānda|Chanda|IN|1995|7930
Canoas||BR|-2992|-5118
Kōriyama|Koriyama|JP|3740|14038
Sochi||RU|4360|3972
Aksaray||TR|3837|3403
Vijayapura||IN|1682|7572|Karnataka
Chipata||ZM|-1363|3265
Chongjin||KP|4180|12978
Yanji||CN|4289|12950
Roodepoort||ZA|-2616|2787
Pucallpa||PE|-838|-7455
Mogi das Cruzes||BR|-2352|-4619
Córdoba|Cordoba|ES|3789|-477
Birkenhead||GB|5339|-301
Nantes||FR|4722|-155
Ilesa||NG|763|474
Pekalongan||ID|-689|10968
Bhatara||BD|2380|9045
Espoo||FI|6021|2465
Kikuyu||KE|-125|3666
Kluang||MY|203|10332
Lincang||CN|2388|10009
Nottingham||GB|5295|-115
Ramiros||AO|-906|1305
Al ‘Amārah|Al 'Amarah|IQ|3184|4714
Volzhsky||RU|4879|4478
Vaughan||CA|4384|-7950
Xingyi||CN|2510|10491|Guizhou
Shivamogga||IN|1393|7557
Alwar||IN|2756|7662
Uíge|Uige|AO|-761|1506
Taubaté|Taubate|BR|-2303|-4556
Ixtapaluca||MX|1931|-9888
Osh||KG|4053|7280
Portoviejo||EC|-106|-8045
Villavicencio||CO|413|-7363
Man’gyŏngdae-ri|Man'gyongdae-ri|KP|3899|12566
Camaçari|Camacari|BR|-1270|-3832
San Miguelito||PA|905|-7947
Shāhjānpur|Shahjanpur|IN|2788|7991
Lexington||US|3799|-8448|Kentucky
Tantou||CN|2275|11383|Guangdong
Suzano||BR|-2354|-4631
Anápolis|Anapolis|BR|-1633|-4895
Kaech’ŏn|Kaech'on|KP|3970|12589
Jūnāgadh|Junagadh|IN|2152|7046
Islington||GB|5154|-10
Hoa Lư|Hoa Lu|VN|2026|10598
Holguín|Holguin|CU|2089|-7626
Öskemen|OEskemen|KZ|4997|8261
Tsuen Wan||HK|2237|11411
Zinder||NE|1381|899
Saransk||RU|5418|4517
Al Diwaniyah||IQ|3199|4493
Varna||BG|4322|2791
Hafizabad||PK|3207|7369
Marne La Vallée|Marne La Vallee|FR|4884|264
Palangkaraya||ID|-221|11392
Damanhur||EG|3103|3047
Chiniot||PK|3172|7298
Popayán|Popayan|CO|244|-7661
Reading||GB|5146|-97
Geita||TZ|-287|3223
Constanţa|Constanta|RO|4418|2863
New Delhi||IN|2862|7721
Thessaloníki|Thessaloniki|GR|4064|2293
Thiès|Thies|SN|1479|-1693
Naha||JP|2621|12768
Riverside||US|3395|-11740|California
Baicheng||CN|4562|12283|Jilin
Chimbote||PE|-908|-7859
Bari||IT|4112|1687
Barueri||BR|-2351|-4688
Corpus Christi||US|2780|-9740
Thrissur||IN|1052|7622
Cherepovets||RU|5913|3790
Eloy Alfaro||EC|-217|-7984
Al-Kut||IQ|3251|4582
Muar||MY|204|10257
Şişli|Sisli|TR|4106|2899
Lexington-Fayette||US|3805|-8446
Maroua||CM|1059|1432
Kingston upon Hull||GB|5374|-34
Preston||GB|5376|-270
Lianshan||CN|4076|12085
Denizli||TR|3777|2909
Ikeja||NG|660|334
New Cairo||EG|3003|3147
Vitória|Vitoria|BR|-2032|-4034
Palmira||CO|353|-7630
Vologda||RU|5922|3988
Iligan City||PH|825|12440
Catania||IT|3749|1507
Nizāmābād|Nizamabad|IN|1867|7810
Cincinnati||US|3913|-8451
Percut||ID|363|9886
Coatzacoalcos||MX|1815|-9444
Santa Ana||US|3375|-11787
Sariwŏn-si|Sariwon-si|KP|3851|12576
Botshabelo||ZA|-2927|2673
Butuan||PH|895|12554
Shahrīār|Shahriar|IR|3566|5106
Qods||IR|3572|5111
Gia Lâm|Gia Lam|VN|2102|10594
Kurgan||RU|5545|6534
Tampico||MX|2229|-9788
Akowonjo||NG|661|331
Cabuyao||PH|1427|12113
Tabora||TZ|-502|3283
Kasugai||JP|3525|13697
An Nhơn|An Nhon|VN|1389|10911
Alimosho||NG|661|330
Ciudad Benito Juárez|Ciudad Benito Juarez|MX|2565|-10009
Münster|Muenster|DE|5196|763
Mannheim||DE|4949|847
Karawang||ID|-631|10732
Akita||JP|3972|14012
Tumkūr|Tumkur|IN|1334|7710
Chinju||KR|3519|12808
Parbhani||IN|1927|7677
Hisar||IN|2915|7572
Iksan||KR|3594|12695
Fīrozābād|Firozabad|IN|2715|7840
Palmas||BR|-1017|-4833|Tocantins
Vladikavkaz||RU|4304|4467
Port-de-Paix||HT|1994|-7283
Damietta||EG|3142|3181
Posadas||AR|-2739|-5592
Parauapebas||BR|-607|-4990
Brakpan||ZA|-2624|2837
Stockton||US|3796|-12129
Juazeiro do Norte||BR|-721|-3932
Yokkaichi||JP|3497|13662|Mie
Kulti||IN|2373|8684
Tláhuac|Tlahuac|MX|1929|-9901
Sapele||NG|589|568
Kashan||IR|3398|5143|Isfahan
Kāshān|Kashan|IR|3400|5144|Isfahan
Pittsburgh||US|4044|-8000
Armenia||CO|454|-7567
Santa Catarina||MX|2567|-10046
Sumbawanga||TZ|-797|3162
Orël|Orel|RU|5297|3608
Akashi||JP|3466|13501
Hai Bà Trưng|Hai Ba Trung|VN|2101|10585
Kurume||JP|3332|13052
Graz||AT|4707|1544
Saint Paul||US|4494|-9309
Nghi Sơn|Nghi Son|VN|1933|10582
Karnāl|Karnal|IN|2969|7698
Changyi||CN|3685|11939
Ciudad del Este||PY|-2550|-5465
Rosetta||EG|3140|3042
Barddhamān|Barddhaman|IN|2326|8786
Kediri||ID|-782|11202
Solwezi||ZM|-1217|2639
Augsburg||DE|4837|1090
Valladolid||ES|4166|-472
Miri||MY|440|11399
Xinyi||CN|3438|11835|Jiangsu
Mardan||PK|3420|7205
Surgut||RU|6126|7342
Swansea||GB|5162|-394
San Pablo||PH|1407|12133
Newcastle upon Tyne||GB|5497|-161
Gundupālaiyam|Gundupalaiyam|IN|1194|7980
Várzea Grande|Varzea Grande|BR|-1565|-5613
Gatineau||CA|4548|-7570
Yangshuo||CN|2478|11049
Biñan|Binan|PH|1434|12108
Winejok||SS|901|2757
Mérida|Merida|VE|858|-7117
Linqu||CN|3652|11854
Uruapan||MX|1942|-10206
Pātan|Patan|NP|2768|8531
Fergana||UZ|4038|7178
Bahía Blanca|Bahia Blanca|AR|-3872|-6227
Santol||PH|1516|12057
Kaolack||SN|1415|-1607
Jember||ID|-817|11370
Aomori||JP|4082|14073
Bārāsat|Barasat|IN|2272|8848
Mulugu||IN|1819|7994
Foz do Iguaçu|Foz do Iguacu|BR|-2555|-5459
Bihār Sharīf|Bihar Sharif|IN|2520|8552
Zaxo||IQ|3715|4269
Tegal||ID|-687|10914
Grozny||RU|4331|4569
Boma||CD|-585|1305
Bāli|Bali|IN|2265|8834|West Bengal
Pu'er||CN|2279|10097
Rāmpur|Rampur|IN|2881|7903|Uttar Pradesh
Darbhanga||IN|2615|8590
Panipat||IN|2939|7697
Mwene||CD|-982|2287
Białystok|Bialystok|PL|5313|2316
São José|Sao Jose|BR|-2762|-4863|Santa Catarina
Rufisque||SN|1472|-1727
Murmansk||RU|6897|3310
Tirupati||IN|1364|7942
Southend-on-Sea||GB|5154|71
Petrópolis|Petropolis|BR|-2250|-4318
Guarujá|Guaruja|BR|-2399|-4626
Itajaí|Itajai|BR|-2691|-4866
Lincoln||US|4080|-9667|Nebraska
Phu Quoc||VN|1022|10397|An Giang
Baiyin||CN|3655|10417
Fukushima||JP|3775|14047
Bergen||NO|6039|532
Greater Noida||IN|2850|7754
Noida||IN|2858|7733
Tambov||RU|5274|4144
Vigo||ES|4223|-872
Aizawl||IN|2373|9272
Banjarbaru||ID|-344|11484
Thanh Xuân|Thanh Xuan|VN|2099|10580
Al Hufūf|Al Hufuf|SA|2536|4959
Cholula||MX|1906|-9830
Gandhinagar||IN|2322|7268
Semey||KZ|5042|8025
Cầu Giấy|Cau Giay|VN|2103|10580
Dindigul||IN|1037|7798
Ponta Grossa||BR|-2510|-5016
Gaozhou||CN|2192|11086
Kamoke||PK|3198|7422
Limeira||BR|-2256|-4740
Thanjavur||IN|1079|7914
Kariega||ZA|-3376|2540
Adıyaman|Adiyaman|TR|3776|3828
Al Mubarraz||SA|2541|4959
Resistencia||AR|-2746|-5899
Morioka||JP|3970|14115
Atyrau||KZ|4710|5188
Xiuying||CN|2000|11029
San Cristóbal|San Cristobal|VE|777|-7224
Cileungsi||ID|-639|10696
Karīmnagar|Karimnagar|IN|1844|7913
Victoria||CA|4844|-12335
Anchorage||US|6122|-14990
Dewas||IN|2297|7606
Batna||DZ|3556|617
Kaunas||LT|5490|2391
Sonīpat|Sonipat|IN|2899|7702
Machala||EC|-326|-7996
Wiesbaden||DE|5009|824
Meads||US|3841|-8271
Kabwe||ZM|-1445|2845
Sinŭiju|Sinuiju|KP|4010|12440
Ibaraki||JP|3482|13557
Bắc Ninh|Bac Ninh|VN|2119|10608
Ichalkaranji||IN|1669|7446
Phú Mỹ|Phu My|VN|1063|10707
Ceilândia|Ceilandia|BR|-1581|-4813
Katowice||PL|5026|1902
Adapazarı|Adapazari|TR|4078|3040
Cluj-Napoca||RO|4677|2360
Gunpo||KR|3737|12695
Songea||TZ|-1068|3565
Butembo||CD|14|2929
Tacna||PE|-1801|-7025
Tin Shui Wai||HK|2246|11400
Long Xuyên|Long Xuyen|VN|1039|10544
Bathinda||IN|3021|7494
Henderson||US|3604|-11498|Nevada
Jālna|Jalna|IN|1984|7589
Sekondi||GH|493|-171
São Gonçalo|Sao Goncalo|BR|-2283|-4305
Kyengera||UG|30|3250
Greensboro||US|3607|-7979
Haifa||IL|3281|3500
Århus|Arhus|DK|5616|1021
Dengzhou||CN|3268|11209|Henan
Artux||CN|3971|7618
Chuncheon||KR|3788|12773
Alto Barinas||VE|859|-7023
Mbour||SN|1442|-1696
Brighton||GB|5083|-14
Karlsruhe||DE|4901|840
Port Moresby||PG|-948|14715
Minya||EG|2809|3076
Plano||US|3302|-9670
Marabá|Maraba|BR|-538|-4913
Ichihara||JP|3552|14008
Qibao||CN|3115|12136
Kirāri Sulemānnagar|Kirari Sulemannagar|IN|2870|7706
Cainta||PH|1458|12112
Satna||IN|2458|8083
Geelong||AU|-3815|14436
Chernihiv||UA|5151|3129
Xinyuan||CN|4343|8325
Chapecó|Chapeco|BR|-2710|-5262
Ba Vì|Ba Vi|VN|2108|10538
Valparaíso|Valparaiso|CL|-3304|-7163
Ica||PE|-1408|-7573
Purnia||IN|2578|8747
Newark||US|4074|-7417|New Jersey
Itagüí|Itaguei|CO|618|-7560
Villa Nicolás Romero|Villa Nicolas Romero|MX|1963|-9932
Gebze||TR|4080|2943
Lichinga||MZ|-1331|3524
Narsingdi||BD|2392|9072
Zeytinburnu||TR|4099|2890
Ostrava||CZ|4983|1828
Sfax||TN|3474|1076
Zumpango||MX|1980|-9910
Merkezefendi||TR|3781|2904
Madison||US|4307|-8940|Wisconsin
Bukhara||UZ|3977|6443
Wollongong||AU|-3442|15089
Volta Redonda||BR|-2252|-4410
St. Louis||US|3863|-9020
Poltava||UA|4959|3455
Sumaré|Sumare|BR|-2282|-4727
Brāhmanbāria|Brahmanbaria|BD|2397|9111
Efon-Alaaye||NG|766|492
Binjai||ID|360|9849
Pematangsiantar||ID|296|9907
Petrozavodsk||RU|6178|3435
Enshi||CN|3030|10948
Taganrog||RU|4724|3891
Santa Teresa del Tuy||VE|1023|-6666
Quảng Ngãi|Quang Ngai|VN|1512|10879
Qarshi||UZ|3886|6579
Tanghe||CN|3269|11283
San Francisco Coacalco||MX|1963|-9910
Sincelejo||CO|930|-7539
Kasangati||UG|44|3260
Khomeynī Shahr|Khomeyni Shahr|IR|3269|5154
Kostroma||RU|5777|4093
Imphal||IN|2481|9394
Gagnoa||CI|613|-595
Ulu Bedok||SG|133|10393
Bedok New Town||SG|133|10394
Owo||NG|720|559
Suncheon||KR|3495|12749
Fangchenggang||CN|2177|10836
Komsomolsk-on-Amur||RU|5055|13701
Abbottabad||PK|3415|7321
Kaili||CN|2659|10798
Hakodate||JP|4178|14074
Yamoussoukro||CI|682|-528
Bab Ezzouar||DZ|3673|318
Strasbourg||FR|4858|775
Klein||US|3005|-9553
Saugor||IN|2384|7874
Neihu||TW|2508|12159
Tsu||JP|3473|13652
Xingning||CN|2415|11572
Linxia Chengguanzhen||CN|3560|10321
Khmelnytskyi||UA|4942|2698
Kushinagar||IN|2674|8389
Saddiqabad||PK|2831|7013
Loja||EC|-399|-7920
Tai Po||HK|2245|11417
Isfara||TJ|4013|7063
Luena||AO|-1178|1992
Taboão da Serra|Taboao da Serra|BR|-2363|-4679
Istaravshan||TJ|3991|6900
Turpan||CN|4295|8918
Rourkela||IN|2222|8486
Yao||JP|3462|13560
Banī Suwayf|Bani Suwayf|EG|2907|3110
Imperatriz||BR|-553|-4749
Nagar Naluākot|Nagar Naluakot|BD|2416|9077
Guantánamo|Guantanamo|CU|2014|-7521
Baguio||PH|1642|12059
Ar Rayyān|Ar Rayyan|QA|2529|5142
Polokwane||ZA|-2390|2947
Ljubljana||SI|4605|1451
Jalālābād|Jalalabad|AF|3443|7045
Deir ez-Zor||SY|3534|4014
Gijón|Gijon|ES|4354|-566
Santa Maria||BR|-2968|-5381|Rio Grande do Sul
Parnamirim||BR|-592|-3526|Rio Grande do Norte
Hafar Al-Batin||SA|2843|4597
Kakogawachō-honmachi|Kakogawacho-honmachi|JP|3477|13483
Quận Sáu|Quan Sau|VN|1075|10665
Mỹ Tho|My Tho|VN|1036|10636
Mito||JP|3635|14045
Derby||GB|5292|-148
Petaẖ Tiqva|Petah Tiqva|IL|3209|3489
Dessie||ET|1113|3963
Hạ Long|Ha Long|VN|2095|10707
Gelsenkirchen||DE|5151|710
Longling County||CN|2459|9869
Cherkasy||UA|4944|3206
Malolos||PH|1484|12081
Southampton||GB|5090|-140
Kapar||MY|313|10138
Çorum|Corum|TR|4055|3495
Ghulja||CN|4392|8132
Merlo||AR|-3467|-5873
Yeosu||KR|3476|12766
Durg||IN|2119|8128
Fuling||CN|2971|10739
Mokpo||KR|3481|12639
Birgañj|Birganj|NP|2702|8488
Yoshkar-Ola||RU|5664|4789
Russeifa||JO|3202|3605
Banda Aceh||ID|554|9533
Shibīn al Kawm|Shibin al Kawm|EG|3055|3101
Mirpur Khas||PK|2553|6901
Sengkang New Town||SG|139|10389
Floridablanca||CO|706|-7309
Tokushima||JP|3407|13457
Sterlitamak||RU|5364|5595
Anantapur||IN|1468|7761
Gyeongsan-si||KR|3582|12874
Sohag||EG|2656|3169
Nagaoka||JP|3745|13885
Saint-Marc||HT|1911|-7270
Governador Valadares||BR|-1885|-4195
São Carlos|Sao Carlos|BR|-2202|-4789
Bagerhat||BD|2266|8979
Az-Zuhūr|Az-Zuhur|EG|3127|3226
Hà Tĩnh|Ha Tinh|VN|1834|10591
Saskatoon||CA|5213|-10667
Chengzhong||CN|3094|11355
Djelfa||DZ|3467|326
Chula Vista||US|3264|-11708
Shimonoseki||JP|3396|13094
Toledo||US|4166|-8356
Ulanhot||CN|4608|12208
Kibaha||TZ|-677|3892
Hulan Ergi||CN|4720|12363
Bordeaux||FR|4484|-58
Aachen||DE|5078|608
Gent||BE|5105|372
Gravataí|Gravatai|BR|-2994|-5099
Cité Soleil|Cite Soleil|HT|1858|-7234
Mantampay||PH|817|12422
Ratlām|Ratlam|IN|2333|7504
Nogales||MX|3131|-11094|Sonora
El Daein||SD|1146|2613
Donghai||CN|2295|11564
Dezful||IR|3238|4841
Gunsan||KR|3598|12671
Mossoró|Mossoro|BR|-519|-3734
Macaé|Macae|BR|-2238|-4178
Rānipet|Ranipet|IN|1292|7933
Porto-Novo||BJ|650|260
Chernivtsi||UA|4829|2593
Jersey City||US|4073|-7408
Manta||EC|-95|-8073
Reno||US|3953|-11981
Bégoua|Begoua|CF|445|1853
Riobamba||EC|-167|-7866
Sivas||TR|3975|3702
Dourados||BR|-2222|-5481
Rondonópolis|Rondonopolis|BR|-1647|-5464
Wolverhampton||GB|5259|-212
Huayin||CN|3457|11007
Pasarkemis||ID|-617|10653
Fanling||HK|2249|11414
Chiayi City||TW|2348|12045
Dongtai||CN|3285|12031
Fuchū|Fuchu|JP|3567|13948|Tokyo
Jurong Town||SG|133|10372
Marāgheh|Maragheh|IR|3739|4624|East Azerbaijan
Marāgheh|Maragheh|IR|3583|5963|Razavi Khorasan
Quilmes||AR|-3472|-5825
Fukui-shi||JP|3606|13622
Lal Bahadur Nagar||IN|1735|7856
Mönchengladbach|Moenchengladbach|DE|5119|644
Bagong Silang||PH|1478|12104
Zhytomyr||UA|5026|2868
Karamay||CN|4558|8489
Arrah||IN|2556|8466
Tongliao||CN|4361|12227
Bariadi||TZ|-280|3398
Antsirabe||MG|-1987|4703
Chandler||US|3331|-11184
Yei||SS|409|3068
Tampere||FI|6150|2379
Mahajanga||MG|-1572|4632
Minato City||JP|3566|13975
Fort Wayne||US|4113|-8513
Plymouth||GB|5037|-414
Nianbo||CN|3648|10242
Skardu||PK|3530|7563
Marawi City||PH|800|12428
Embu das Artes||BR|-2365|-4685
Qo‘qon|Qo'qon|UZ|4053|7094
Tacloban||PH|1124|12500
Rishon LeTsiyyon||IL|3197|3479
São José de Ribamar|Sao Jose de Ribamar|BR|-256|-4406
Changle||CN|3671|11883|Shandong
Gajuwaka||IN|1770|8322
Srīpur|Sripur|BD|2420|9047
Jining||CN|4103|11311|Inner Mongolia
Hiratsuka||JP|3533|13934
Stoke-on-Trent||GB|5300|-219
Buffalo||US|4289|-7888|New York
Verona||IT|4544|1099
Ðà Lạt|Da Lat|VN|1195|10844
San Salvador de Jujuy||AR|-2419|-6529
Durham||US|3599|-7890
Etāwah|Etawah|IN|2678|7902
Gasteiz / Vitoria||ES|4285|-267
Rugao||CN|3237|12058
Gómez Palacio|Gomez Palacio|MX|2557|-10350
St. Petersburg||US|2777|-8268
L'Hospitalet de Llobregat||ES|4136|210
Gdynia||PL|5452|1853
Cilacap||ID|-773|10901
Irvine||US|3367|-11782
Kitchener||CA|4343|-8051
Suicheng||CN|3390|11793
Nada||CN|1952|10958
Los Mochis||MX|2579|-10900
Bratsk||RU|5613|10161
Pachuca de Soto||MX|2012|-9873
Chingola||ZM|-1253|2788
Sumy||UA|5092|3480
Milton Keynes||GB|5204|-76
Indaiatuba||BR|-2309|-4721
Laredo||US|2751|-9951
Juazeiro||BR|-941|-4050
Vila Flor||AO|-898|1331
Germiston||ZA|-2622|2816
Parakou||BJ|934|263
Isiro||CD|277|2762
Sari||IR|3656|5306
Tarakan||ID|331|11759
Kenema||SL|788|-1119
Oaxaca||MX|1706|-9673
Mossamedes||AO|-1520|1215
Al Madīnah|Al Madinah|IQ|3096|4727
Hobart||AU|-4288|14733
Ikot Ekpene||NG|518|771
Woodlands||SG|144|10379
Hanam||KR|3754|12721
Mueang Nonthaburi||TH|1386|10051
Muridke||PK|3180|7426
Saint-Louis||SN|1602|-1649
Batu Caves||MY|324|10168
Novo Hamburgo||BR|-2968|-5113
Jurong West||SG|135|10372
Singkawang||ID|91|10898
Cox’s Bāzār|Cox's Bazar|BD|2144|9201
Cotia||BR|-2360|-4692
Marg‘ilon|Marg'ilon|UZ|4047|7172
Ambarnath||IN|1920|7317
Godomè|Godome|BJ|639|235
Naihāti|Naihati|IN|2289|8842
Braşov|Brasov|RO|4565|2561
Xuân Lộc|Xuan Loc|VN|1093|10723
Richards Bay||ZA|-2878|3204
Qina||EG|2616|3273
Bharatpur||IN|2722|7749
Vantaa||FI|6029|2504
Porto||PT|4115|-861
Kiel||DE|5432|1013
El Fasher||SD|1363|2535
Thiès Nones|Thies Nones|SN|1478|-1697
Suihua||CN|4665|12697
Los Teques||VE|1035|-6704
Santiago del Estero||AR|-2780|-6426
Sétif|Setif|DZ|3619|541
Begusarai||IN|2542|8613
Borūjerd|Borujerd|IR|3390|4875
Qarchak||IR|3543|5158
Afyonkarahisar||TR|3876|3054
İskenderun|Iskenderun|TR|3659|3617
Maracanaú|Maracanau|BR|-388|-3863
Ota||NG|669|323
Thika||KE|-103|3707
San Fernando||PH|1503|12068|Central Luzon
Menongue||AO|-1466|1769
Jacareí|Jacarei|BR|-2331|-4597
Jimma||ET|767|3683
Timişoara|Timisoara|RO|4575|2123
Santa Clara||CU|2241|-7997
Iwo||NG|764|418
A Coruña|A Coruna|ES|4337|-840
Libertad||PH|894|12550
La Paz||MX|2414|-11031
Kelar||IQ|3463|4532
Niš|Nis|RS|4332|2190
Singa||SD|1315|3393
San Bernardo||CL|-3359|-7070
Sōka|Soka|JP|3584|13980
Mzuzu||MW|-1147|3402
Navotas||PH|1467|12095
Tiruvottiyūr|Tiruvottiyur|IN|1316|8030
Burnaby||CA|4927|-12295
Lubbock||US|3358|-10186
Thị Trấn Đông Triều|Thi Tran GJong Trieu|VN|2108|10651
Yamagata||JP|3823|14037|Yamagata
Tehuacán|Tehuacan|MX|1846|-9740
Guarenas||VE|1047|-6662
Laferrere||AR|-3475|-5858
Montpellier||FR|4361|388
Jimeta||NG|928|1246
Częstochowa|Czestochowa|PL|5080|1912
Gāndhīdhām|Gandhidham|IN|2308|7013
Beibei||CN|2983|10644
Insein||MM|1689|9610
City of Westminster||GB|5150|-14
Gilbert||US|3335|-11179
Chemnitz||DE|5084|1293
Paraná|Parana|AR|-3173|-6053
San Miguel||SV|1348|-8818
Shijie||CN|2310|11379
Chitato||AO|-730|2073
Orsk||RU|5123|5849
Beykoz||TR|4114|2909
Vanderbijlpark||ZA|-2671|2784
Coro||VE|1141|-6968
Americana||BR|-2274|-4733
Hami||CN|4283|9351
Gaborone||BW|-2465|2591
Al ‘Āshir min Ramaḑān|Al 'Ashir min Ramadan|EG|3030|3175
Mau||IN|2594|8356|Uttar Pradesh
Puerto Montt||CL|-4147|-7294
Northampton||GB|5225|-88
Juliaca||PE|-1550|-7013
Fuji||JP|3517|13868
Gyeongju||KR|3584|12921
Águas Lindas de Goiás|Aguas Lindas de Goias|BR|-1576|-4828
Sinfra||CI|662|-591
Kaliakair||BD|2407|9022
Syktyvkar||RU|6166|5082
Gorgān|Gorgan|IR|3684|5444
Nizhnevartovsk||RU|6093|7655
Shahkot||PK|3157|7349
Groningen||NL|5322|657
Biratnagar||NP|2646|8727
Braunschweig||DE|5227|1053
Valera||VE|932|-7060
Sīkar|Sikar|IN|2761|7514
Bago||MM|1734|9648
Magdeburg||DE|5213|1163
Baruta||VE|1043|-6688
Magé|Mage|BR|-2265|-4304
Trabzon||TR|4100|3973
Tri-Cities||US|4625|-11920
Jessore||BD|2317|8921
Manisa||TR|3861|2743
Arapiraca||BR|-975|-3666
Rivne||UA|5062|2624
Padangsidempuan||ID|138|9927
Probolinggo||ID|-775|11322
Sabzevar||IR|3621|5768
Musaffah||AE|2436|5448
Sasebo||JP|3317|12973
Angarsk||RU|5256|10391
Ramagundam||IN|1876|7947
Hāpur|Hapur|IN|2873|7778
Chigasaki||JP|3534|13940
Toli-Toli||ID|104|12082
Chōfu|Chofu|JP|3566|13955
Berbera||SO|1044|4501
Jiyuan||CN|3509|11259
Yamato||JP|3547|13945
Man||CI|741|-755
Bahawalnagar||PK|3000|7325|Punjab
Bahawalnagar||PK|3055|7339|Punjab
Novorossiysk||RU|4473|3776
Tsukuba||JP|3608|14012
Arica||CL|-1848|-7030
Peñalolén|Penalolen|CL|-3347|-7053
Rio Verde||BR|-1780|-5093
Laohekou||CN|3239|11167
Hải Dương|Hai Duong|VN|2094|10633
Winston-Salem||US|3610|-8024
Farrukhābād|Farrukhabad|IN|2739|7958
Matsumoto||JP|3623|13797
Alappuzha||IN|949|7633
Itapevi||BR|-2355|-4693
Katihar||IN|2554|8757
Buenaventura||CO|388|-7703|Valle del Cauca Department
Ciudad Ojeda||VE|1020|-7131
Gucun||CN|3135|12139
Glendale||US|3354|-11219|Arizona
Xiulin||CN|2972|11240
Navegantes||AO|-1259|1339
Itaboraí|Itaborai|BR|-2274|-4286
Klang||MY|304|10144
Golestān|Golestan|IR|3552|5118
Khimki||RU|5590|3743
Horlivka||UA|4830|3802
Nacala||MZ|-1456|4069
Xiantao||CN|3037|11344
Nalchik||RU|4350|4362
Hachinohe||JP|4050|14150
Sete Lagoas||BR|-1947|-4425
Osan||KR|3715|12707
Lille||FR|5063|306
Neyagawa||JP|3477|13563
Ormoc||PH|1101|12461
Cabo Frio||BR|-2289|-4203
Magdalena Contreras||MX|1933|-9921
Nāgarpur|Nagarpur|BD|2406|8988
Kasulu||TZ|-458|3010
Ngaoundéré|Ngaoundere|CM|733|1358
Ivano-Frankivsk||UA|4892|2471
Balıkesir|Balikesir|TR|3965|2789
Temuco||CL|-3874|-7260
Norfolk||US|3685|-7629|Virginia
Krefeld||DE|5134|655
Halle (Saale)||DE|5148|1198
Sri Ganganagar||IN|2992|7387
Marília|Marilia|BR|-2221|-4995
Amarapura||MM|2191|9605
Kilamba||AO|-885|1328
Āmol|Amol|IR|3647|5235
Freiburg||DE|4800|785
Batangas||PH|1376|12106
Al Jubayl||SA|2702|4962
Tŏkch’ŏn|Tokch'on|KP|3975|12626
Oldham||GB|5354|-212
Pathein||MM|1678|9473
Hialeah||US|2586|-8028
Kunri||PK|2518|6957
Sylhet||BD|2490|9187
Paarl||ZA|-3373|1898
Garland||US|3291|-9664
Podgorica||ME|4244|1926
Scottsdale||US|3351|-11190
Hortolândia|Hortolandia|BR|-2286|-4722
Irving||US|3281|-9695
Centurion||ZA|-2586|2819
Qingzhou||CN|3670|11848
Pākdasht|Pakdasht|IR|3548|5168
Kajang||MY|299|10179
Eindhoven||NL|5144|548
Boise||US|4361|-11620
Batumi||GE|4164|4163
Rewa||IN|2453|8129
Sahiwal||PK|3197|7233|Punjab
Yakutsk||RU|6203|12972
Bole||CN|4489|8207
Muzaffargarh||PK|3007|7119
Chesapeake||US|3682|-7627
Uluberiya||IN|2248|8810
Ipatinga||BR|-1947|-4254
Dali||CN|2558|10021
Najafābād|Najafabad|IR|3263|5137
Thành Phố Bà Rịa|Thanh Pho Ba Ria|VN|1050|10717
Georgetown||GY|680|-5816
Xiangxiang||CN|2773|11253
Kismayo||SO|-36|4255
North Las Vegas||US|3620|-11512
Elche||ES|3826|-70
Presidente Prudente||BR|-2213|-5139
Sivakasi||IN|945|7780
Kindu||CD|-294|2592
Digri||PK|2516|6911
Nizhnekamsk||RU|5564|5182
Karur||IN|1096|7808
Lubuklinggau||ID|-329|10286
Craiova||RO|4432|2380
Rāichūr|Raichur|IN|1621|7736
Pallāvaram|Pallavaram|IN|1297|8015
Danlí|Danli|HN|1403|-8658
Yongkang||TW|2302|12026
Bo||SL|796|-1174
Granada||ES|3719|-361
Ooty||IN|1141|7670
Saga||JP|3323|13030
Magugpo Poblacion||PH|745|12580
Dzerzhinsk||RU|5624|4346
Pemba||MZ|-1297|4052
Geoje||KR|3481|12871
Teluk Intan||MY|402|10102
Singida||TZ|-482|3474
Kigoma||TZ|-488|2963
Colombo||BR|-2529|-4922
Fremont||US|3755|-12199|California
Viamão|Viamao|BR|-3008|-5102
Jiayuguan||CN|3981|9829
Abadan||IR|3034|4830
Taytay||PH|1456|12113
Phổ Yên|Pho Yen|VN|2142|10589
Neuquén|Neuquen|AR|-3895|-6806
Divinópolis|Divinopolis|BR|-2014|-4489
Türkmenabat|Tuerkmenabat|TM|3907|6358
Sơn Tây|Son Tay|VN|2114|10551
Ninh Hòa|Ninh Hoa|VN|1249|10912
Pasir Mas||MY|605|10214
Purwokerto||ID|-742|10923
José C. Paz|Jose C. Paz|AR|-3452|-5877
Marka||SO|172|4477
Pāli|Pali|IN|2577|7332|Rajasthan
Ḩalwān|Halwan|EG|2984|3130
Atani||NG|601|675
Mariupol||UA|4710|3754
Bnei Brak||IL|3208|3483
Huanren||CN|4126|12537
Changzheng||CN|3124|12137
Kasukabe||JP|3598|13975
Paris 15 Vaugirard||FR|4884|230
Windsor||CA|4230|-8302
Hosūr|Hosur|IN|1274|7783
Spokane||US|4766|-11743
Tripoli||LB|3443|3584
Longueuil||CA|4552|-7347
Ordu||TR|4098|3789
San Fernando de Apure||VE|789|-6747
Croix-des-Bouquets||HT|1858|-7223
Lucena||PH|1393|12162
Yishun New Town||SG|143|10383
Vizianagaram||IN|1812|8341
Ashdod||IL|3179|3465
Jinchang||CN|3850|10219
Phan Thiết|Phan Thiet|VN|1093|10810
Şabyā|Sabya|SA|1715|4263
Netanya||IL|3233|3486
Ciudad Lineal||ES|4045|-365
Meycauayan||PH|1474|12096
Bexley||GB|5144|15
Aliayabiagba||NG|645|333
Nassau||BS|2506|-7734
San Lorenzo||PY|-2534|-5751
Rennes||FR|4811|-167
Mohammedia||MA|3369|-738
Guatire||VE|1047|-6654
Tanjung Pinang||ID|92|10446
Baton Rouge||US|3044|-9119
Criciúma|Criciuma|BR|-2868|-4937
Sosnowiec||PL|5029|1910
Turkistan||KZ|4329|6826
Klerksdorp||ZA|-2685|2667
Staryy Oskol||RU|5130|3785
Ageo||JP|3597|13961
Gusau||NG|1217|666
Kamyanske||UA|4852|3461
Radom||PL|5140|2115
Paya Terubong||MY|537|10028
Richmond||US|3755|-7746|Virginia
Chang-hua||TW|2407|12056
Changhua||TW|2407|12055
Điện Bàn|GJien Ban|VN|1589|10825
Takarazuka||JP|3480|13536
Nzérékoré|Nzerekore|GN|776|-882
Regina||CA|5045|-10462
Cà Mau|Ca Mau|VN|918|10515
Shrīrāmpur|Shrirampur|IN|2275|8834|West Bengal
Pangkalpinang||ID|-213|10611
Huanggang||CN|2368|11700|Guangdong
Quthbullapur||IN|1750|7846
Mubi||NG|1027|1327
Varāmīn|Varamin|IR|3532|5165
Batu||ID|-787|11253
Somerset West||ZA|-3408|1882
Luton||GB|5188|-42
Ternopil||UA|4955|2559
Bitung||ID|144|12513
Mymensingh||BD|2476|9041
Blagoveshchensk||RU|5028|12753|Amur Oblast
Nadiād|Nadiad|IN|2269|7286
Kumba||CM|464|945
Košice|Kosice|SK|4871|2126
Kremenchuk||UA|4906|3340
Jingling||CN|3065|11310
Nāgercoil|Nagercoil|IN|818|7743
Sucre||BO|-1903|-6526
Mutare||ZW|-1897|3267
Ōta|Ota|JP|3630|13937|Gunma
Puerto Vallarta||MX|2062|-10523
Minamirinkan||JP|3550|13944
Cork||IE|5190|-847
Atsugi||JP|3544|13937
Heihe||CN|5024|12749
Mango||IN|2283|8622
Sinop||BR|-1186|-5550
Paramaribo||SR|587|-5517
Klungkung||ID|-853|11540
Narayanganj||BD|2361|9050
NIA Valencia||PH|791|12509
Tongchuanshi||CN|3507|10908
Concepción|Concepcion|CL|-3683|-7305
Ramadi||IQ|3342|4331
Paradise||US|3610|-11515|Nevada
Tacoma||US|4725|-12244
Mainz||DE|4998|828
Velikiy Novgorod||RU|5852|3127
Sungai Buloh||MY|321|10156
Puerto Princesa||PH|974|11874
Palhoça|Palhoca|BR|-2765|-4867
Xintai||CN|3590|11775
El Tigre||VE|889|-6425
Haeju||KP|3804|12571
Formosa||AR|-2618|-5817
Ikire||NG|737|419
Jiexiu||CN|3702|11191
La Ceiba||HN|1576|-8678|Atlántida Department
Tilburg||NL|5156|509
Ba Dinh||VN|2104|10584
Murwāra|Murwara|IN|2384|8039
Moshi||TZ|-335|3733
Kanchipuram||IN|1284|7970
Sousse||TN|3583|1064
Tuluá|Tulua|CO|408|-7620
Soyo||AO|-613|1237
Sóc Trăng|Soc Trang|VN|960|10597
Kankan||GN|1039|-931
Shakhty||RU|4772|4022
Mbarara||UG|-60|3065
Luziânia|Luziania|BR|-1625|-4795
Olongapo||PH|1483|12028
Ibarra||EC|35|-7812
Banja Luka||BA|4478|1721
Neyshābūr|Neyshabur|IR|3621|5880
Sāveh|Saveh|IR|3502|5036
Wuxue||CN|2985|11555
Chí Linh|Chi Linh|VN|2107|10632
Campeche||MX|1984|-9052
Quận Ba|Quan Ba|VN|1077|10669
Singrauli||IN|2420|8268
Mirzāpur|Mirzapur|IN|2514|8257
Oviedo||ES|4336|-584
Bandar Seri Alam||MY|150|10388
Sorong||ID|-88|13126
Messina||IT|3819|1555
Dehiwala-Mount Lavinia||LK|684|7987
Kropyvnytskyi||UA|4851|3227
Kharagpur||IN|2234|8733|West Bengal
Kabinda||CD|-614|2448
Jacobabad||PK|2828|6844
Tunduma||TZ|-930|3277
Binangonan||PH|1446|12119
Oberhausen||DE|5148|686
Chon Buri||TH|1336|10098
Santa Luzia||BR|-1977|-4385|Minas Gerais
Prokop’yevsk|Prokop'yevsk|RU|5392|8672
Samambaia||BR|-1588|-4810
Erfurt||DE|5098|1104
Esmeraldas||EC|96|-7965
Terrassa||ES|4157|202
Barking||GB|5153|8
Wuhai||CN|3968|10682
Valparaíso de Goiás|Valparaiso de Goias|BR|-1607|-4798
Khuzdar||PK|2781|6661
Koutiala||ML|1239|-547
Eluru||IN|1671|8110
San Pedro de Macorís|San Pedro de Macoris|DO|1845|-6931
Galaţi|Galati|RO|4544|2805
Badalona||ES|4145|225
Mokotów|Mokotow|PL|5219|2103
Taiping||MY|485|10073
Yintai||CN|3512|10910
Yamuna Nagar||IN|3013|7728
Cabo de Santo Agostinho||BR|-829|-3503
Buenavista||MX|1961|-9917
Gilgit||PK|3592|7431
Rybinsk||RU|5805|3884
Santa Rosa||PH|1431|12111
Sobral||BR|-369|-4035
Trondheim||NO|6343|1040
Raurkela Industrial Township||IN|2220|8486
Porlamar||VE|1096|-6387
San Bernardino||US|3411|-11729
Ciudad Acuña|Ciudad Acuna|MX|2932|-10095
Oulu||FI|6501|2547
Bidar||IN|1791|7752
Lutsk||UA|5076|2535
La Ceiba||HN|1577|-8683|Atlántida Department
San Cristóbal de las Casas|San Cristobal de las Casas|MX|1673|-9264
Zelenograd||RU|5598|3718
Archway||GB|5157|-13
Wangsa Maju||MY|320|10174
Salt Lake City||US|4076|-11189
Biysk||RU|5253|8520
Novi Sad||RS|4525|1984
Jinzhou||CN|3910|12172|Liaoning
Jiutepec||MX|1888|-9918
Longgang||CN|2272|11426|Guangdong
Monclova||MX|2691|-10142
Tân An|Tan An|VN|1054|10641
Ma On Shan||HK|2241|11424
Commonwealth||PH|1470|12108
Huntsville||US|3473|-8659|Alabama
Ziguinchor||SN|1257|-1627
Passo Fundo||BR|-2826|-5241
Kŭlob|Kulob|TJ|3791|6978
Citeureup||ID|-649|10688
Sa Dec||VN|1029|10576
Kure||JP|3423|13257
Shagamu||NG|685|365
Linz||AT|4831|1429
Khouribga||MA|3288|-691
Yingtan||CN|2823|11700
Des Moines||US|4160|-9361|Iowa
Çiğli|Cigli|TR|3850|2707
Marcory||CI|531|-399
Gojra||PK|3115|7268
Cartagena||ES|3760|-98
Quevedo||EC|-103|-7946
Oakville||CA|4345|-7968
Pasuruan||ID|-765|11291
Naz̧arābād|Nazarabad|IR|3595|5061
Munger||IN|2537|8647
Xilin Hot||CN|4397|11603
Jerez de la Frontera||ES|3669|-614
El Jadida||MA|3326|-851
Zitong||CN|3018|10583
Loa Janan||ID|-58|11710
Târgu Mureş|Targu Mures|RO|4654|2456
Fontana||US|3409|-11744
Rancagua||CL|-3417|-7074
Zhubei||TW|2484|12101
Mallawī|Mallawi|EG|2773|3084
Cape Coast||GH|511|-125
Bukit Mertajam||MY|536|10047
Lipa City||PH|1394|12116
Lanús|Lanus|AR|-3471|-5839
Lübeck|Luebeck|DE|5387|1069
Chāndpur|Chandpur|BD|2323|9065
Luojiang||CN|3130|10450
Sepang||MY|269|10175
Cobán|Coban|GT|1547|-9037
Maricá|Marica|BR|-2292|-4282
Cao Lãnh|Cao Lanh|VN|1046|10563
Isesaki||JP|3632|13920
Sabadell||ES|4154|211
Nandyāl|Nandyal|IN|1548|7848
Santa Cruz de Tenerife||ES|2847|-1625
Panchkula||IN|3069|7685
Modesto||US|3764|-12100
Panabo||PH|731|12568
Lijiang||CN|2687|10022
Konibodom||TJ|4029|7043
Hailar||CN|4920|11970
Kabankalan||PH|998|12281
Burhānpur|Burhanpur|IN|2131|7623
Abha||SA|1822|4251
Ternate||ID|79|12738
Burgas||BG|4251|2747
Pskov||RU|5782|2833
Morvi||IN|2282|7084
Daliang||CN|2284|11325
Quilicura||CL|-3337|-7071
Beni Mellal||MA|3234|-635
Ashuganj City||BD|2404|9101
Sidi Bel Abbes||DZ|3519|-63
Arroyo Naranjo||CU|2304|-8238
Kostanay||KZ|5321|6362
Richmond||CA|4917|-12314
Rochester||US|4315|-7762|New York
Banjar||ID|-720|10743|West Java
Novi Beograd||RS|4481|2042
Kanggye||KP|4097|12659
Chungju||KR|3698|12793
Anand||IN|2255|7296
São Leopoldo|Sao Leopoldo|BR|-2976|-5115
Bade||TW|2493|12128
Oruro||BO|-1797|-6709
Bachuan||CN|2985|10605
La Romana||DO|1842|-6897
Araçatuba|Aracatuba|BR|-2121|-5043
Shashamane||ET|720|3860
Hangu||CN|3925|11779
Ongole||IN|1550|8004
Pamplona||ES|4282|-164
Gangneung||KR|3775|12887
Portsmouth||GB|5080|-109
Gandajika||CD|-675|2395
Gunan||CN|2902|10665
Phan Rang-Tháp Chàm|Phan Rang-Thap Cham|VN|1156|10899
Ciputat||ID|-624|10670
Arlington||US|3888|-7710|Virginia
Bishoftu||ET|875|3898
Nishi-Tokyo-shi||JP|3573|13954
Changam-ch’on|Changam-ch'on|KP|4061|12878
Bila Tserkva||UA|4980|3012
Oxnard||US|3420|-11918
Ciampea||ID|-655|10670
Hurghada||EG|2726|3381
Móstoles|Mostoles|ES|4032|-386
Columbus||US|3246|-8499|Georgia
Dosquebradas||CO|484|-7567
Toledo||PH|1038|12364
Turku||FI|6045|2227
Worcester||US|4226|-7180
Pagadian||PH|783|12344
San Felipe||VE|1034|-6874
Dinajpur||BD|2563|8864
Hosapete||IN|1527|7639
Việt Yên|Viet Yen|VN|2127|10613
Ifakara||TZ|-813|3668
Sumbe||AO|-1121|1384
Ségou|Segou|ML|1344|-626
Kon Tum||VN|1435|10801
Latacunga||EC|-93|-7862
Nāngloi Jāt|Nangloi Jat|IN|2868|7707
Kishiwada||JP|3447|13537
Yunjinghong||CN|2201|10080
Mdantsane||ZA|-3293|2778
Bobruysk||BY|5315|2921
Gorontalo||ID|54|12306
Qā’em Shahr|Qa'em Shahr|IR|3647|5287
Shikarpur||PK|2796|6864
Gongheyong||CN|2276|11379
Dhangaḍhi̇̄|Dhangadhi|NP|2870|8059
Nanchuan||CN|2915|10710
Córdoba|Cordoba|MX|1888|-9693
Bishan||CN|2959|10622|Chongqing
Biskra||DZ|3485|573
Xizhi||TW|2507|12166
Yanghang||CN|3137|12144
Gaoping||CN|3078|10610
Trieste||IT|4565|1378
Mpanda||TZ|-634|3107
Moreno Valley||US|3394|-11723
Secunderabad||IN|1750|7854
Punggol||SG|141|10391
Sodo||ET|686|3776
Nossa Senhora do Socorro||BR|-1086|-3713
Zliten||LY|3247|1457
Padua||IT|4541|1189
Karnaphuli||BD|2269|9223
Las Tunas||CU|2096|-7695
Matsue||JP|3548|13305
Bayamón|Bayamon|PR|1840|-6616
Gimpo-si||KR|3762|12671
Lauro de Freitas||BR|-1289|-3833
Deoghar||IN|2449|8670
Fianarantsoa||MG|-2145|4709
Atsiaman||GH|570|-33
Bandundu Province||CD|-332|1738
Osmaniye||TR|3707|3625
Bābol|Babol|IR|3655|5268
Cabo San Lucas||MX|2289|-10991
Little Rock||US|3475|-9229
Çorlu|Corlu|TR|4116|2780
Madiun||ID|-763|11152
Iringa||TZ|-777|3570
Debrecen||HU|4753|2162
Chāpra|Chapra|IN|2578|8475
Motijheel||BD|2373|9042
Barishal||BD|2270|9037
Richmond Hill||CA|4387|-7944
Fayetteville||US|3505|-7888|North Carolina
Al Khums||LY|3265|1426
Huntington Beach||US|3366|-11800
Koronadal||PH|650|12485
Geneva||CH|4620|615
Tallahassee||US|3044|-8428
Swindon||GB|5156|-178
Njeru||UG|44|3318
Rengasdengklok||ID|-616|10730
Rio Claro||BR|-2241|-4756|São Paulo
Cajamarca||PE|-716|-7850
Townsville||AU|-1927|14681
Thanh Khê|Thanh Khe|VN|1607|10819
La Pintana||CL|-3358|-7063
Daşoguz|Dasoguz|TM|4184|5997
Yonkers||US|4093|-7390
Nawābganj|Nawabganj|BD|2459|8827
Glendale||US|3414|-11826|California
Dadu||PK|2673|6778
Arba Minch||ET|603|3755
Petropavl||KZ|5487|6915
Lhokseumawe||ID|518|9715
Cypress||US|2997|-9570|Texas
Khandwa||IN|2182|7635
Aurora||US|4176|-8832|Illinois
Puri||IN|1980|8582
Morena||IN|2650|7800
Nicosia||CY|3517|3335
Brescia||IT|4554|1021
Nasimshahr||IR|3557|5116
Ugep||NG|581|808
Kamina||CD|-874|2500
Yanbu||SA|2409|3806
Nagareyama||JP|3586|13990
Charleroi||BE|5041|444
Lạng Sơn|Lang Son|VN|2185|10676
Talhar||PK|2488|6881
São José|Sao Jose|BR|-2821|-4916|Santa Catarina
Nyingchi||CN|2965|9436
Yuen Long San Hui||HK|2243|11403
Yuen Long||HK|2245|11403
Sumedang||ID|-686|10792
Gyānpur|Gyanpur|IN|2533|8247
Az Zāwīyah|Az Zawiyah|LY|3276|1273
Salé Al Jadida|Sale Al Jadida|MA|3400|-674
Bandar Utama||MY|315|10161
Bukit Jalil||MY|305|10168
Chakwama||NG|1156|966
Qadirpur Ran||PK|3029|7167
Dajal||PK|2956|7038
El Dibir||SO|1177|5122
Beiliu||CN|2271|11035
Sirjan||IR|2945|5568
Iquique||CL|-2021|-7015
Thuận Thanh|Thuan Thanh|VN|2105|10608
Balakovo||RU|5203|4780
Armavir||RU|4500|4111
Jaraguá do Sul|Jaragua do Sul|BR|-2649|-4907
Yachiyo||JP|3574|14012|Chiba
Saidpur||BD|2578|8889
Quận Bốn|Quan Bon|VN|1077|10671
Arīsh|Arish|EG|3113|3380
Rawang||MY|332|10158
Dudley||GB|5250|-208
Mushin||NG|653|335
Yuzhno-Sakhalinsk||RU|4695|14274
Hagen||DE|5136|747
Salatiga||ID|-733|11049
Rio Grande||BR|-3203|-5210
Guacara||VE|1023|-6788
Khūy|Khuy|IR|3855|4495
Gliwice||PL|5030|1868
Changji||CN|4401|8730
Kodaira||JP|3573|13949
Plano Piloto||BR|-1579|-4788
Amarillo||US|3522|-10183
Bulandshahr||IN|2840|7786
Lusail||QA|2542|5151
Aberdeen||GB|5714|-210
Taranto||IT|4046|1725
Capiatá|Capiata|PY|-2536|-5745
Zango||AO|-901|1338
Duyun||CN|2627|10752
Naivasha||KE|-71|3643
Kaiyuan||CN|2370|10330|Yunnan
Cachoeiro de Itapemirim||BR|-2085|-4111
Rzeszów|Rzeszow|PL|5004|2200
Lengshuijiang||CN|2769|11143
Rostock||DE|5409|1214
Parma||IT|4480|1033
Sibu||MY|230|11182
Arnavutköy|Arnavutkoey|TR|4118|2874
Itami||JP|3478|13540
Mentougou||CN|3994|11609
Bhind||IN|2657|7879
Akron||US|4108|-8152
Talca||CL|-3542|-7165
Kassel||DE|5132|950
Ciudad Madero||MX|2225|-9784
Sawangan||ID|-640|10677
Gemena||CD|326|1977
Bhālswa Jahangirpur|Bhalswa Jahangirpur|IN|2874|7717
Lushui||CN|2582|9886
Bīrjand|Birjand|IR|3287|5922
Toruń|Torun|PL|5301|1860
Almería|Almeria|ES|3684|-246
Jijiang||CN|2929|10625
Ahmadpur East||PK|2914|7126
Huánuco|Huanuco|PE|-993|-7624
Higashihiroshima||JP|3441|13274
İzmit|Izmit|TR|4076|2993
Reims||FR|4927|403
Hanfeng||CN|3117|10840
Vancouver||US|4564|-12266
Birmingham||US|3352|-8680|Alabama
Itabuna||BR|-1479|-3928
Laayoune||EH|2714|-1319
Khammam||IN|1725|8014
Middelburg||ZA|-2578|2946|Mpumalanga
Icheon-si||KR|3728|12744
Khirdalan||AZ|4045|4976
Phra Pradaeng||TH|1366|10053
Moundou||TD|857|1608
Sambhal||IN|2858|7857
Bhiwāni|Bhiwani|IN|2879|7614
Engels||RU|5148|4611
Ciudad Lázaro Cárdenas|Ciudad Lazaro Cardenas|MX|1796|-10220
Mocuba||MZ|-1684|3699
Hetauda||NP|2743|8503
Durrës|Durres|AL|4132|1945
Fengcheng||CN|4045|12407|Liaoning
Suzuka||JP|3488|13658
Hub||PK|2503|6689
La Plata||AR|-3492|-5795
Janakpur||NP|2673|8593
Panvel||IN|1899|7311
Peicheng||CN|3474|11692
Maharagama||LK|685|7993
Montgomery||US|3237|-8630|Alabama
Liège|Liege|BE|5063|557
Kumagaya||JP|3613|13939
Guri-si||KR|3760|12714
Ambāla|Ambala|IN|3036|7680
Grand Rapids||US|4296|-8567
Prato||IT|4388|1110
Kumarapalayam||IN|1144|7771
Butwāl|Butwal|NP|2769|8345
Dhirkot||PK|3404|7358
Kayes||ML|1445|-1144
Bontang||ID|13|11749
Kafr ash Shaykh||EG|3111|3094
Tébessa|Tebessa|DZ|3540|812
Kuala Kubu Baharu||MY|356|10166
Karuri||KE|-118|3676|Kiambu County
Karuri||KE|-70|3718|Murang'A
Manéah|Maneah|GN|973|-1342
Severodvinsk||RU|6456|3983
Matuga||KE|-417|3957
Düzce|Duezce|TR|4084|3116
Nnewi||NG|602|692
Yamaguchi||JP|3418|13147
Alcalá de Henares|Alcala de Henares|ES|4048|-336
Başakşehir|Basaksehir|TR|4111|2879
Ezhou||CN|3040|11483
Zhengding||CN|3815|11457
Būkān|Bukan|IR|3652|4621
Braga||PT|4155|-842
Garhi Khairo||PK|2806|6798
Luanshya||ZM|-1314|2842
Padalarang||ID|-684|10747
Bang Khae||TH|1369|10041
Bago City||PH|1053|12283
Yongchuan||CN|2935|10589
Uji||JP|3489|13580
Machilīpatnam|Machilipatnam|IN|1619|8114
Hepu||CN|2166|10920
Aihui||CN|4998|12748
Hyesan||KP|4140|12818
Bayamo||CU|2037|-7664
Kielce||PL|5087|2063
Pār Naogaon|Par Naogaon|BD|2480|8895
Fuding||CN|2733|12021
Castanhal||BR|-129|-4793
Zabrze||PL|5032|1879
Hamilton||NZ|-3778|17528
Bojnūrd|Bojnurd|IR|3747|5733
Surulere||NG|650|336
Humen||CN|2282|11367
H̱olon|Holon|IL|3201|3478
Benfica||AO|-894|1316
Hat Yai||TH|701|10048
Haicheng||CN|4085|12275
Curug||ID|-627|10656
Barrancabermeja||CO|707|-7385
Zlatoust||RU|5517|5965
Mukono||UG|35|3276
Angren||UZ|4102|7014
Ciudad del Carmen||MX|1865|-9183
Khairpur Mir’s|Khairpur Mir's|PK|2753|6876
Khujand||TJ|4028|6962
Peoria||US|3358|-11224|Arizona
Ashaiman||GH|570|-3
Tanjungbalai||ID|297|9980
Providence||US|4182|-7141
Mahesāna|Mahesana|IN|2360|7238
Knoxville||US|3596|-8392
Rangel||AO|-883|1326
Fuenlabrada||ES|4028|-379
Hino||JP|3567|13940|Tokyo
Jhelum||PK|3293|7373
Mahbūbnagar|Mahbubnagar|IN|1674|7799
Beipiao||CN|4179|12078
Pak Kret||TH|1391|10050
Cẩm Phả|Cam Pha|VN|2101|10727
Al Fallūjah|Al Fallujah|IQ|3335|4379
Jinshanlu||CN|4785|8813
Ise-Ekiti||NG|746|542
Nova Friburgo||BR|-2228|-4253
Guarapuava||BR|-2539|-5147
Kofu||JP|3567|13857
Numazu||JP|3510|13887
Santa Bárbara d'Oeste|Santa Barbara d'Oeste|BR|-2275|-4741
Jōetsu|Joetsu|JP|3715|13824
Planaltina||BR|-1562|-4765|Federal District
Sunrise Manor||US|3621|-11507
Sambalpur||IN|2147|8398
Syzran||RU|5316|4847
Danshui||TW|2517|12144
Bytom||PL|5035|1893
Mwene-Ditu||CD|-701|2345
Ilhéus|Ilheus|BR|-1480|-3903
Panalanoy||PH|1125|12501
Guixi||CN|3033|10735
Odawara||JP|3526|13916
Labuan Bajo||ID|-850|11989
Anjō|Anjo|JP|3496|13708
George||ZA|-3396|2246
Tottori-shi||JP|3550|13423
Leganés|Leganes|ES|4033|-376
Acarigua||VE|955|-6920
Hosa’ina|Hosa'ina|ET|755|3785
Sai Mai||TH|1392|10065
Yawnghwe||MM|2066|9693
Mabalacat City||PH|1522|12057
Riohacha||CO|1154|-7291
Laizhou||CN|3718|11994
Pilsen||CZ|4975|1338
Grand Prairie||US|3275|-9700
Sorsogon||PH|1297|12399
Ait Melloul||MA|3034|-950
Sutton||GB|5135|-20
Shreveport||US|3253|-9375
Choa Chu Kang New Town||SG|138|10375
Getafe||ES|4031|-373
Quận Năm|Quan Nam|VN|1076|10667
Bhusawal||IN|2104|7579
Alvorada||BR|-3000|-5108
Chilpancingo||MX|1755|-9950
Pinar del Río|Pinar del Rio|CU|2242|-8370
Huixing||CN|2968|10661
Kırıkkale|Kirikkale|TR|3985|3351
Burlington||CA|4339|-7984
Pābna|Pabna|BD|2401|8924
Brownsville||US|2590|-9750|Texas
Changyuan||CN|2940|10559
Cienfuegos||CU|2215|-8045
Beersheba||IL|3125|3479
Dixinn||GN|955|-1367
El Oued||DZ|3336|686
Overland Park||US|3898|-9467
Raebareli||IN|2623|8123
Shangri-La||CN|2783|9971
Newport News||US|3698|-7643
Yangcheng||CN|3000|10626
Mopti||ML|1448|-418
Khuraybat as Sūq|Khuraybat as Suq|JO|3188|3592
Zawiya||LY|3275|1273
Zamora de Hidalgo||MX|1998|-10229
Haridwar||IN|2995|7816
Ad-Damazin||SD|1179|3436
Dunhuang||CN|4017|9468
Jing’an|Jing'an|CN|2221|11329|Guangdong
Le Havre||FR|4949|11
Phusro||IN|2376|8601
Donostia / San Sebastián|San Sebastian|ES|4331|-197
Poza Rica de Hidalgo||MX|2053|-9746
Bilbeis||EG|3042|3156
Roxas City||PH|1159|12275
Paris 20 Ménilmontant|Paris 20 Menilmontant|FR|4886|240
Kütahya|Kuetahya|TR|3942|2998
Palopo||ID|-299|12020
Potsdam||DE|5240|1307
Modena||IT|4465|1093
Bolu||TR|4074|3161
Sopāra|Sopara|IN|1942|7280
Toyokawa||JP|3482|13740
Adoni||IN|1563|7727
Izumi||JP|3448|13543|Osaka
Santa Anita - Los Ficus||PE|-1205|-7697
Paltan||BD|2374|9041
Al Qāmishlī|Al Qamishli|SY|3705|4123
Abakan||RU|5372|9143
Pemalang||ID|-689|10938
Breda||NL|5159|478
Langsa||ID|447|9797
Vĩnh Châu|Vinh Chau|VN|932|10598
Baishan||CN|4194|12642
Sūjāngarh|Sujangarh|IN|2770|7447
Linhares||BR|-1939|-4007
Castelló de la Plana|Castello de la Plana|ES|3999|-5
Tachikawa||JP|3571|13942
Cergy-Pontoise||FR|4904|208
Unaizah||SA|2610|4400
Mobile||US|3069|-8804
St Helens||GB|5345|-273
Fort Lauderdale||US|2612|-8014
Lembang||ID|-681|10762
Paris 18 Buttes-Montmartre||FR|4889|234
Oradea||RO|4705|2192
Araguaína|Araguaina|BR|-719|-4821
Saarbrücken|Saarbruecken|DE|4923|701
Bunda||TZ|-202|3387
Skikda||DZ|3688|691
Tirmiz||UZ|3722|6728
Singosari||ID|-789|11267
Porto Seguro||BR|-1645|-3906
Cúa|Cua|VE|1016|-6688
Sirsa||IN|2953|7503
Kamensk-Ural’skiy|Kamensk-Ural'skiy|RU|5641|6193
Reggio Calabria||IT|3811|1566
Dinapur Nizamat||IN|2564|8505
Santa Clarita||US|3439|-11854
Carletonville||ZA|-2636|2740
Dubréka|Dubreka|GN|979|-1352
Metro||ID|-511|10531
Banhā|Banha|EG|3046|3118
Bahraigh||IN|2757|8159
Ash Shaţrah|Ash Shatrah|IQ|3141|4617
Tsing Yi Town||HK|2235|11410
Monywa||MM|2211|9514
Dessalines||HT|1926|-7252
Mwala||KE|-135|3745
Kāraikkudi|Karaikkudi|IN|1007|7877
Araure||VE|958|-6924
Barra Mansa||BR|-2254|-4417
Sultan Pur Majra||IN|2869|7708
Zhenping||CN|3303|11223
Anda||CN|4645|12530
Paris 13 Gobelins||FR|4883|236
Petropavlovsk-Kamchatsky||RU|5306|15863
Wādī as Sīr|Wadi as Sir|JO|3195|3582
Fardīs|Fardis|IR|3576|5100
Chattanooga||US|3505|-8531
Guna||IN|2465|7731
Odense||DK|5540|1039
Sacaba||BO|-1740|-6604
Quetzaltenango||GT|1484|-9152
Gongzhuling||CN|4350|12482
Chandannagar||IN|2286|8837
Baharampur||IN|2410|8825
Ploieşti|Ploiesti|RO|4495|2602
Berazategui||AR|-3477|-5821
Shahuwadi||IN|1691|7395
Madanapalle||IN|1355|7850
Tangail||BD|2425|8992
Shulin||TW|2499|12142
Edirne||TR|4168|2656
Nepean||CA|4534|-7572
Pingwu County||CN|3241|10453
Kyaukpyu||MM|1943|9355
Phúc Yên|Phuc Yen|VN|2124|10570
Shivpuri||IN|2542|7766
Yangju||KR|3783|12706
Praga Południe|Praga Poludnie|PL|5224|2109
Kasama||ZM|-1021|3118
Surendranagar||IN|2273|7165
Obuase||GH|620|-167
Ibirité|Ibirite|BR|-2002|-4406
Legaspi||PH|1314|12374
Phú Quốc|Phu Quoc|VN|1029|10401|An Giang
Podolsk||RU|5542|3755
Purwakarta||ID|-656|10744
Jizzax||UZ|4013|6783
Ferraz de Vasconcelos||BR|-2354|-4637
Ila Orangun||NG|802|490
Thị Trấn Đại Từ|Thi Tran GJai Tu|VN|2163|10564
Neyveli||IN|1161|7950
Angra dos Reis||BR|-2301|-4432
Qianjiang||CN|3042|11289|Hubei
Hamm||DE|5168|782
Si Racha||TH|1317|10093
Tiaret||DZ|3537|132
La Rioja||AR|-2941|-6686
Silchar||IN|2483|9280
Amadora||PT|3875|-923
Cuautitlán|Cuautitlan|MX|1967|-9918
Ipswich||GB|5206|116
Toliara||MG|-2335|4367
Paris 19 Buttes-Chaumont||FR|4888|238
Saki||NG|867|339
Chlef||DZ|3617|133
Fontanar||CU|2302|-8241
Seogwipo||KR|3325|12656
Concepcion||PH|1533|12066
Spring Valley||US|3611|-11524|Nevada
Livingstone||ZM|-1784|2585
Potchefstroom||ZA|-2672|2710
Santa Rosa||US|3844|-12271
Sambizanga||AO|-879|1328
Proddatūr|Proddatur|IN|1475|7855
Sittwe||MM|2015|9290
Dundo||AO|-737|2082
Basel||CH|4756|757
Meiktila||MM|2088|9586
Gulu||UG|277|3230
Nijmegen||NL|5184|585
Idkū|Idku|EG|3131|3030
Uppsala||SE|5986|1764
Hugli||IN|2291|8840
Hashtsāl|Hashtsal|IN|2863|7706
Bragança Paulista|Braganca Paulista|BR|-2295|-4654
Bet Shemesh||IL|3173|3499
Teresópolis|Teresopolis|BR|-2242|-4298
San Luis Río Colorado|San Luis Rio Colorado|MX|3246|-11477
Santa Ana||SV|1399|-8956
Eugene||US|4405|-12309
Nador||MA|3517|-293
Al Muharraq||BH|2626|5061
Bielsko-Biala||PL|4982|1905
Marsá Maţrūḩ|Marsa Matruh|EG|3135|2724
Almere Stad||NL|5237|521
Burgos||ES|4234|-370
Gijang||KR|3524|12921
Lander||VE|1018|-6670
Saint-Étienne|Saint-Etienne|FR|4543|439
Amroha||IN|2890|7847
Narashino||JP|3568|14004
Béjaïa|Bejaia|DZ|3676|508
Zhenzhou||CN|3228|11917
Tempe||US|3341|-11191
Xindi||CN|2982|11347
Oceanside||US|3320|-11738|California
Fengcheng||CN|2983|10706|Chongqing
Salem||US|4494|-12304|Oregon
Wigan||GB|5354|-264
Garden Grove||US|3377|-11794
Karaman||TR|3718|3322
Oshawa||CA|4390|-7885
Siverek||TR|3776|3932
Rancho Cucamonga||US|3411|-11759
Cape Coral||US|2656|-8195
Tân Châu|Tan Chau|VN|1080|10524
Teluknaga||ID|-610|10664
Jiutai||CN|4415|12583
Chhindwāra|Chhindwara|IN|2206|7894
Itu||BR|-2326|-4730
Senador Canedo||BR|-1671|-4909
Khānaqīn|Khanaqin|IQ|3435|4539
Naga||PH|1362|12318|Bicol Region
Tomakomai||JP|4264|14160
Tambaram||IN|1292|8013
San Miguel de Allende||MX|2092|-10074
Cianjur||ID|-682|10714
Pamulang||ID|-634|10674
Hitachi||JP|3660|14065
Timon||BR|-509|-4284
Bhetia||IN|2279|8614
Pathānkot|Pathankot|IN|3227|7565
Tando Adam||PK|2577|6866
Badlapur||IN|1916|7327
Cikupa||ID|-624|10651
Puerto Cabello||VE|1047|-6801
Sakura||JP|3572|14023|Chiba
Ube||JP|3394|13125
Daule||EC|-186|-7998
Bayjī|Bayji|IQ|3493|4349
Cuddalore||IN|1176|7977
Santander||ES|4347|-380
Tlemcen||DZ|3488|-132
Shimla||IN|3110|7717
Shāhīn Shahr|Shahin Shahr|IR|3286|5155
Croydon||GB|5138|-10
Myeik||MM|1244|9860
Khān Yūnis|Khan Yunis|PS|3134|3431
Dharān|Dharan|NP|2681|8728
Mülheim|Muelheim|DE|5143|688
Albacete||ES|3899|-186
Bata||GQ|186|977
Kamakura||JP|3531|13955
Chicoloapan de Juárez|Chicoloapan de Juarez|MX|1942|-9890
Gadag-Betageri||IN|1542|7562
Licheng||CN|2330|11382|Guangdong
Izumo||JP|3537|13277
São Caetano do Sul|Sao Caetano do Sul|BR|-2362|-4655
Pindamonhangaba||BR|-2292|-4546
Gadag||IN|1543|7563
Ongata Rongai||KE|-140|3676
Tunja||CO|554|-7336
Lages||BR|-2782|-5033
Quillacollo||BO|-1739|-6628
Alcorcón|Alcorcon|ES|4035|-382
Gisenyi||RW|-170|2926
Poços de Caldas|Pocos de Caldas|BR|-2179|-4656
Isparta||TR|3776|3055
Warrington||GB|5339|-258
Klaipėda|Klaipeda|LT|5571|2114
Ramat Gan||IL|3208|3481
Walsall||GB|5259|-198
Herne||DE|5154|723
Mansfield||GB|5313|-120
Reggio nell'Emilia||IT|4470|1063
Barreiras||BR|-1215|-4499
Kēng Tung|Keng Tung|MM|2163|9993
Sioux Falls||US|4354|-9673
Prizren||XK|4221|2074
Dongling||CN|4181|12358
Ungaran||ID|-714|11040
Urayasu||JP|3566|13990
Long Khánh|Long Khanh|VN|1093|10725
Dagupan||PH|1604|12033
Ontario||US|3406|-11765
Watthana||TH|1373|10059
Verāval|Veraval|IN|2091|7037
Navsari||IN|2094|7292
Imabari||JP|3407|13300
Mansa||ZM|-1120|2889
Fort Collins||US|4059|-10508
Bảo Lộc|Bao Loc|VN|1155|10781
Kulim||MY|536|10056
Oshodi||NG|656|334
Bahadurgarh||IN|2869|7694
Haldia||IN|2206|8811
Temirtau||KZ|5005|7295
Parnaíba|Parnaiba|BR|-290|-4178
Carolina||PR|1838|-6596
Rāiganj|Raiganj|IN|2561|8812
Malāyer|Malayer|IR|3430|4882
Springfield||US|3722|-9330|Missouri
Sunderland||GB|5490|-138
Takaoka||JP|3675|13702
Baranovichi||BY|5313|2601
Malda||IN|2500|8815
Guadalupe||MX|2275|-10252|Zacatecas
Nishio||JP|3487|13705
San Luis||AR|-3329|-6632
Ouargla||DZ|3195|533
Olsztyn||PL|5378|2049
Kipushi||CD|-1176|2725
Yuen Long Kau Hui||HK|2245|11403
Jaunpur||IN|2575|8269
Khlong Sam Wa||TH|1387|10074
Chūō|Chuo|JP|3567|13978|Tokyo
Mufulira||ZM|-1255|2824
Deoli||IN|2850|7723|Delhi
Jaffna||LK|967|8001
Arad||RO|4618|2132
Chetumal||MX|1852|-8830
Bharūch|Bharuch|IN|2169|7298
Gurúè|Gurue|MZ|-1547|3698
San Miguel||AR|-3454|-5871
Hirosaki||JP|4059|14047
Chalco de Díaz Covarrubias|Chalco de Diaz Covarrubias|MX|1926|-9890
Toulon||FR|4312|593
Hoshiārpur|Hoshiarpur|IN|3154|7591
Calabozo||VE|892|-6743
Jabālyā|Jabalya|PS|3153|3448
Cuauhtémoc|Cuauhtemoc|MX|2841|-10687|Chihuahua
Araraquara||BR|-2179|-4818
Yopal||CO|534|-7239
Ituzaingó|Ituzaingo|AR|-2759|-5669
Piranshahr||IR|3670|4514
Mahābād|Mahabad|IR|3676|4572
Florencia||CO|162|-7560
Tây Hồ|Tay Ho|VN|2107|10581
Moratuwa||LK|677|7988
Angers||FR|4747|-55
Ilford||GB|5156|7
Hasilpur||PK|2969|7255
Rio das Ostras||BR|-2253|-4194
Pátra|Patra|GR|3825|2174
Đồng Xoài|GJong Xoai|VN|1153|10688
Jamālpur|Jamalpur|BD|2492|8995
Kushiro||JP|4298|14437
Berezniki||RU|5941|5682
Awka||NG|621|707
Volgodonsk||RU|4751|4215
Oyama||JP|3630|13980|Tochigi
Ijero-Ekiti||NG|782|507
Jīnd|Jind|IN|2932|7632
Miass||RU|5505|6011
Tuguegarao||PH|1762|12172
Carúpano|Carupano|VE|1067|-6325
Kumbakonam||IN|1096|7939
Plumbon||ID|-670|10847
Darmstadt||DE|4987|865
Mary||TM|3759|6183
Novocherkassk||RU|4742|4009
Elk Grove||US|3841|-12137
Reẖovot|Rehovot|IL|3189|3481
Ashkelon||IL|3167|3457
Mohali||IN|3068|7672
Sampit||ID|-253|11295
Clarksville||US|3653|-8736|Tennessee
Wan Chai||HK|2228|11417
Linköping|Linkoeping|SE|5841|1562
Iwata||JP|3470|13785
Kamalia||PK|3073|7265
Pembroke Pines||US|2600|-8022
Maicao||CO|1138|-7224
Obihiro||JP|4292|14320
Fatehpur||IN|2593|8081|Uttar Pradesh
Osnabrück|Osnabrueck|DE|5227|805
Calama||CL|-2246|-6892
Nepalgunj||NP|2805|8162
Comitán|Comitan|MX|1624|-9214
Ocumare del Tuy||VE|1012|-6678
Niiza||JP|3582|13956
Greater Sudbury||CA|4649|-8099
Khobar||SA|2628|5021
Songcheng||CN|2688|12000
Bang Khun Thian||TH|1366|10043
Murfreesboro||US|3585|-8639
Bushehr||IR|2897|5084
Dar Bouazza||MA|3352|-782
Tonk||IN|2617|7579
Saqqez||IR|3625|4627
Béchar|Bechar|DZ|3162|-222
Tam Kỳ|Tam Ky|VN|1557|10847
Gölbaşı|Goelbasi|TR|3979|3281|Ankara
Francisco Morato||BR|-2328|-4675
Bima||ID|-846|11873
Mu-se||MM|2400|9790
Udupi||IN|1333|7475
Shahrud||IR|3642|5498
Banjaran||ID|-705|10759
Thenali||IN|1624|8064
Mthatha||ZA|-3159|2878
Hengshan||CN|4521|13090
Slough||GB|5151|-60
Bocoio||AO|-1247|1414
Port Saint Lucie||US|2729|-8035
Sītāpur|Sitapur|IN|2756|8068
Zenica||BA|4420|1790
Solingen||DE|5117|708
Itapetininga||BR|-2359|-4805
Ðông Hà|Dong Ha|VN|1682|10710
Corona||US|3388|-11757
Ḩawallī|Hawalli|KW|2933|4803
Musoma||TZ|-150|3380
Inisa||NG|785|433
Nazran||RU|4323|4477
Ilagan||PH|1715|12189
Port-Gentil||GA|-72|878
Bhadrāvati|Bhadravati|IN|1385|7571|Karnataka
Santana de Parnaíba|Santana de Parnaiba|BR|-2344|-4692
Hadano||JP|3537|13922
Piraeus||GR|3794|2365
Vapi||IN|2037|7290
Bournemouth||GB|5072|-188
Sidon||LB|3356|3537
Caxias||BR|-486|-4336
‘Ibrī|'Ibri|OM|2323|5652
Jomvu||KE|-399|3961
Garissa||KE|-45|3965
Moga||IN|3081|7517
Peterborough||GB|5257|-25
Piedecuesta||CO|699|-7305
Tongzhou||CN|3990|11666
Ludwigshafen am Rhein||DE|4948|845
Lat Krabang||TH|1372|10078
Şalālah|Salalah|OM|1702|5409
Büyükçekmece|Bueyuekcekmece|TR|4102|2859
Rāj-Nāndgaon|Raj-Nandgaon|IN|2110|8103
Aydın|Aydin|TR|3785|2784
Envigado||CO|618|-7559
Itapecerica da Serra||BR|-2372|-4685
Al-Junaynah||SD|1345|2245
Anbu||CN|2345|11668
McKinney||US|3320|-9662
Mostaganem||DZ|3593|9
Chirchiq||UZ|4147|6958
Bandar-e Māhshahr|Bandar-e Mahshahr|IR|3056|4919
Leverkusen||DE|5103|698
Pandi||PH|1486|12096
Capas||PH|1533|12059
Ning’er|Ning'er|CN|2304|10104
Haarlem||NL|5238|464
Arnhem||NL|5198|591
Nkongsamba||CM|495|994
El Vigía|El Vigia|VE|861|-7166
Araucária|Araucaria|BR|-2559|-4941
Robertsonpet||IN|1296|7828
Kitale||KE|102|3501
Suleja||NG|918|718
Pouso Alegre||BR|-2223|-4594
Taza||MA|3421|-401
Oxford||GB|5175|-126
Al Maţarīyah|Al Matariyah|EG|3118|3203
Kunduz||AF|3673|6886
Fengcheng||CN|3470|11659|Jiangsu
Trảng Bàng|Trang Bang|VN|1103|10636
Unnāo|Unnao|IN|2655|8049
N'dalatando||AO|-930|1491
Budaun||IN|2804|7913
Ōgaki|Ogaki|JP|3535|13662
Newport||GB|5159|-300|Wales
Coquimbo||CL|-2995|-7134
Baubau||ID|-546|12260
Đưc Trọng|GJuc Trong|VN|1174|10837
Blitar||ID|-810|11217
Alagoinhas||BR|-1214|-3842
KwaDukuza||ZA|-2933|3129
Miyakonojō|Miyakonojo|JP|3173|13107
Madhyamgram||IN|2269|8845
Lancaster||US|3470|-11814|California
Rubtsovsk||RU|5151|8121
Tacheng||CN|4675|8296
Kindia||GN|1006|-1287
Tauranga||NZ|-3769|17617
Kalemie||CD|-595|2919
Chatuchak||TH|1383|10056
San Juan de los Morros||VE|991|-6735
Sayama||JP|3585|13941|Saitama
Sullana||PE|-490|-8069
's-Hertogenbosch||NL|5170|530
Szeged||HU|4625|2015
Malakal||SS|953|3166
Chittoor||IN|1321|7910
Toledo||BR|-2471|-5374
Salamanca||MX|2057|-10120
Ban Khlong Prawet||TH|1372|10068
La Gi||VN|1066|10777
Anderlecht||BE|5084|431
Mytishchi||RU|5591|3773
Delegación Cuajimalpa de Morelos|Delegacion Cuajimalpa de Morelos|MX|1937|-9929
Hebron||PS|3153|3509
Camaragibe||BR|-802|-3498
Mogi Guaçu|Mogi Guacu|BR|-2237|-4695
Mejicanos||SV|1372|-8919
Trà Vinh|Tra Vinh|VN|995|10634
Parepare||ID|-401|11963
Jāmuria|Jamuria|IN|2370|8708
Koudougou||BF|1225|-237
Taunggyi||MM|2079|9704
Dhamār|Dhamar|YE|1454|4441
Ash Sharqāt|Ash Sharqat|IQ|3552|4323
Uzhhorod||UA|4862|2229
Dijon||FR|4731|501
Salavat||RU|5338|5591
Ede||NG|774|444
Sukrah||TN|3688|1025
Manzanillo||MX|1912|-10434
Jalapa||GT|1464|-8999
Paech’ŏn-ŭp|Paech'on-up|KP|3799|12630
Cary||US|3579|-7878|North Carolina
Tahoua||NE|1489|527
Alexandria||US|3880|-7705|Virginia
Tuxtepec||MX|1809|-9613
Puthia||BD|2437|8883
Paris 16 Passy||FR|4886|228
Zhicheng||CN|3030|11150|Hubei
Ang Mo Kio New Town||SG|138|10384
Limuru||KE|-111|3664
San Miguel del Padrón|San Miguel del Padron|CU|2310|-8233
Tarija||BO|-2154|-6473
Patos de Minas||BR|-1858|-4652
Oldenburg||DE|5314|821
Paris 17 Batignolles-Monceau||FR|4888|232
Matsusaka||JP|3458|13654
Catamarca||AR|-2847|-6579
Tochigi||JP|3638|13973
Bordj Bou Arreridj||DZ|3607|476
Dīla|Dila|ET|642|3832
Jaigaon||IN|2685|8938
Atibaia||BR|-2312|-4655
Batāla|Batala|IN|3181|7520
Grenoble||FR|4518|571
Sāmarrā’|Samarra'|IQ|3420|4389
Tempe Junction||US|3341|-11194
Palmdale||US|3458|-11812
George Town||MY|541|10034
El Achir||DZ|3606|463
Hayward||US|3767|-12208
Orai||IN|2599|7945
Thốt Nốt|Thot Not|VN|1027|10553
Gweru||ZW|-1945|2982
Abaetetuba||BR|-172|-4888
Panguíla|Panguila|AO|-869|1345
Chom Thong||TH|1368|10048
Sunggal||ID|358|9862
Salzburg||AT|4780|1304
Diourbel||SN|1465|-1624
Ueda||JP|3640|13828
Aberdeen||HK|2225|11415
Salinas||US|3668|-12166
Cuautla||MX|1881|-9896
Perbaungan||ID|357|9896
Nong Chok||TH|1386|10086
Ussuriysk||RU|4380|13196
Arif Wala||PK|2632|6630
Nanpiao||CN|4110|12075
Livorno||IT|4354|1033
Río Cuarto|Rio Cuarto|AR|-3313|-6435
Harar||ET|931|4212
Tiraspol||MD|4684|2963
Enfield Town||GB|5165|-8
Westonaria||ZA|-2632|2765
Lizhi||CN|2970|10740
Hitachi-Naka||JP|3640|14053
Saharsa||IN|2587|8660
Qalyub||EG|3018|3121
Escuintla||GT|1430|-9079
Marbella||ES|3652|-489
Ereğli|Eregli|TR|3751|3405|Konya
Batu Pahat||MY|185|10293
Sitiawan||MY|422|10070
Mariveles||PH|1443|12049
San Pablo de las Salinas||MX|1967|-9909
Lampang||TH|1829|9949
York||GB|5396|-108
Bạc Liêu|Bac Lieu|VN|929|10573
Juja||KE|-110|3701
Nek’emtē|Nek'emte|ET|908|3655
Örebro|OErebro|SE|5927|1521
Al Miqdādīyah|Al Miqdadiyah|IQ|3398|4494
Katsuta||JP|3638|14053
Malabo||GQ|376|878
Vidisha||IN|2353|7781
Tuy Hòa|Tuy Hoa|VN|1310|10932
Yizhou||CN|2450|10867
Xinqiao||CN|3106|12131
Sunnyvale||US|3737|-12204
Tema||GH|567|-2
Yichun||CN|4772|12888|Heilongjiang
Đức Phổ|GJuc Pho|VN|1481|10896
San Martin Texmelucan de Labastida||MX|1928|-9844
Ar Ramthā|Ar Ramtha|JO|3256|3601
Hanumāngarh|Hanumangarh|IN|2958|7433
Zemun||RS|4485|2040
Telford||GB|5268|-245
Kisi||NG|908|385
Nilópolis|Nilopolis|BR|-2281|-4341
Villa Canales||GT|1448|-9053
Guyong||PH|1484|12098
Settat||MA|3300|-762
Brusque||BR|-2710|-4891
Paço do Lumiar|Paco do Lumiar|BR|-253|-4411
Jampur||PK|2964|7060
Port Louis||MU|-2016|5750
Kawanishi||JP|3482|13542
Thānesar|Thanesar|IN|2997|7683
Kajansi||UG|22|3253
Al Ḩawāmidīyah|Al Hawamidiyah|EG|2990|3125
Hassan||IN|1301|7610
Lianghu||CN|2999|12090
Kishangarh||IN|2659|7485
Birendranagar||NP|2860|8162
Dalūpura|Dalupura|IN|2861|7732
Guangshui||CN|3162|11400
Saint-Denis||RE|-2088|5545
Brăila|Braila|RO|4527|2797
Lyubertsy||RU|5568|3789
Bumba||CD|219|2247
Rudrapur||IN|2898|7940
La Serena||CL|-2991|-7125
Miskolc||HU|4810|2078
Abū Kabīr|Abu Kabir|EG|3073|3167
Fu’an|Fu'an|CN|2709|11964
Kitengela||KE|-148|3696
Frisco||US|3315|-9682
Zhaodong||CN|4605|12596
Wujiaqu||CN|4416|8752
Shomolu||NG|654|337
Janzūr|Janzur|LY|3282|1302
Xai-Xai||MZ|-2505|3364
Springfield||US|4210|-7259|Massachusetts
Nalgonda||IN|1705|7927
Katabi||UG|8|3247
Gwangyang||KR|3494|12770
Kovrov||RU|5636|4132
Viranşehir|Viransehir|TR|3722|3976
Noda||JP|3595|13987
San Cristóbal|San Cristobal|DO|1842|-7011
East Chattanooga||US|3507|-8525
Limassol||CY|3468|3304
Kariya||JP|3498|13698|Aichi
Pasadena||US|2969|-9521|Texas
Mīt Ghamr|Mit Ghamr|EG|3072|3126
Sanshui||CN|2315|11289
Jackson||US|3230|-9018|Mississippi
Enschede||NL|5222|690
Boshan||CN|3648|11783
Hazāribāgh|Hazaribagh|IN|2399|8536
Yangchun||CN|2217|11178
Souk Ahras||DZ|3629|795
Musanze||RW|-150|2963
Medinīpur|Medinipur|IN|2242|8732
Andong||KR|3657|12873
Bālurghāt|Balurghat|IN|2522|8878
Pomona||US|3406|-11775
Valle de La Pascua||VE|922|-6601
Chincha Alta||PE|-1341|-7613
Cairns||AU|-1692|14577
Fyzābād|Fyzabad|IN|2678|8215
Thị Trấn Thuận Châu|Thi Tran Thuan Chau|VN|2144|10369
Dinapore||IN|2564|8505
Dingzhou||CN|3851|11499
Kansas City||US|3911|-9463|Kansas
As Samawah||IQ|3133|4529
Porbandar||IN|2164|6961
Sinp’o|Sinp'o|KP|4004|12819
Pengpu||CN|3129|12144
Wazirabad||PK|3244|7412
Lakewood||US|3970|-10508|Colorado
Baqubah||IQ|3375|4461
Sumayl||IQ|3686|4285
Simele||IQ|3686|4285
Neuss||DE|5120|669
Chenghua||CN|2346|11677
Songnim-ni||KP|3876|12564
Bānda|Banda|IN|2548|8033|Uttar Pradesh
Cần Giuộc|Can Giuoc|VN|1061|10667
Longfeng||CN|4653|12510|Heilongjiang
Beining||CN|4160|12179
Gonbad-e Kāvūs|Gonbad-e Kavus|IR|3725|5517
Etwatwa||ZA|-2613|2845
Higashimurayama||JP|3575|13947
Garanhuns||BR|-888|-3650
Hindupur||IN|1383|7749
Stavanger||NO|5897|573
Bintulu||MY|317|11303
Poole||GB|5071|-198
Akhmīm|Akhmim|EG|2656|3175
Kohat||PK|3358|7145
Regensburg||DE|4902|1210
Layyah||PK|3096|7094
Girga||EG|2634|3189
Koforidua||GH|609|-26
Logroño|Logrono|ES|4247|-245
Beāwar|Beawar|IN|2610|7432
Shujaabad||PK|2988|7129
Escondido||US|3312|-11709
Ṣuwayliḥ|Suwaylih|JO|3202|3584
Erzincan||TR|3974|3949
Kırşehir|Kirsehir|TR|3915|3416
La Laguna||ES|2849|-1632
Kokshetau||KZ|5328|6939
Eminabad||PK|3204|7426
Anantnag||IN|3373|7515
Kukichūō|Kukichuo|JP|3607|13967
Badajoz||ES|3888|-697
Serilingampalle||IN|1749|7830
Talcahuano||CL|-3672|-7312
Chillán|Chillan|CL|-3661|-7210
Jaranwala||PK|3133|7342
Kỳ Anh|Ky Anh|VN|1806|10630
Nong Khaem||TH|1371|10035
Piedras Negras||MX|2870|-10052
Kızıltepe|Kiziltepe|TR|3719|4058
Musashino||JP|3571|13956
Paranaguá|Paranagua|BR|-2552|-4853
Balashikha||RU|5579|3795
Raigarh||IN|2190|8340
Gloucester||CA|4535|-7563
Vryheid||ZA|-2777|3079
Malkajgiri||IN|1745|7853
Gimcheon||KR|3612|12812
Bercham||MY|464|10114
Setia Alam||MY|310|10146
Bandar Tasik Puteri||MY|329|10147
Tordher||PK|3399|7229
Dili||TL|-856|12557
Shāntipur|Shantipur|IN|2325|8843
Chishtian||PK|2980|7286
Playa del Carmen||MX|2063|-8708
Santa Rita||BR|-711|-3498|Paraíba
Split||HR|4351|1644
Ursynów|Ursynow|PL|5215|2105
Hollywood||US|2601|-8015
Harunabad||PK|2961|7314
Shūnan|Shunan|JP|3408|13183
Agadez||NE|1697|799
Burnley||GB|5380|-223
Watampone||ID|-454|12033
Sabha||LY|2704|1443
Disūq|Disuq|EG|3113|3065
Cagliari||IT|3923|912
Harrow||GB|5158|-33
Berrechid||MA|3327|-759
Queimados||BR|-2272|-4356
Tambacounda||SN|1377|-1367
Huddersfield||GB|5365|-178
Ārabī|Arabi|ET|996|4249
Kerch||UA|4536|3648
Saguenay||CA|4842|-7107
Fazenda Rio Grande||BR|-2566|-4931
Komaki||JP|3528|13692
Marvdasht||IR|2987|5280
Melitopol||UA|4685|3538
Dunhua||CN|4337|12823
Bhuj||IN|2325|6967
Jyväskylä|Jyvaeskylae|FI|6224|2572
Yonago||JP|3543|13333
Ruqi||SO|997|4343
Rimini||IT|4406|1257
Coquitlam||CA|4928|-12278
Aḍ-Ḍawāḥy|Ad-Dawahy|EG|3124|3228
Arar||SA|3098|4104
Valencia||US|3444|-11861
Moreno||AR|-3463|-5879
Tama||JP|3564|13947
Rockford||US|4227|-8909
El Limón|El Limon|VE|1031|-6763
Nîmes|Nimes|FR|4384|436
Dundee||GB|5647|-297
Bārākpur|Barakpur|IN|2277|8836
Sujiatun||CN|4166|12334
Astanajapura||ID|-680|10863
Ciudad Delicias||MX|2819|-10547
Siguiri||GN|1142|-917
Mbanza Kongo||AO|-627|1424
Kamsar||GN|1065|-1462
East Hampton||US|3704|-7633
Honggang||CN|4640|12488
Kiambu||KE|-117|3684
Clermont-Ferrand||FR|4578|309
Joliet||US|4153|-8808
Barrie||CA|4440|-7967
Yima||CN|3474|11188
Bang Kapi||TH|1377|10065
Savannah||US|3208|-8110
Paterson||US|4092|-7417
Kolomna||RU|5507|3878
Hājīpur|Hajipur|IN|2569|8521
Rafsanjān|Rafsanjan|IR|3041|5599
Hòa Thành|Hoa Thanh|VN|1129|10613
Mestre||IT|4549|1225
Bridgeport||US|4118|-7319
Kragujevac||RS|4402|2092
Aktau||KZ|4366|5117
Nusantara||ID|-97|11671
Sasarām|Sasaram|IN|2495|8402
Iruma||JP|3582|13937
Renca||CL|-3340|-7071
Naperville||US|4179|-8815
Manama||BH|2623|5059
Colima||MX|1924|-10371
Bhimavaram||IN|1654|8152
Lárisa|Larisa|GR|3963|2242
Nakhodka||RU|4284|13292
Debre Birhan||ET|968|3953
Cacuaco||AO|-878|1337
Aix-en-Provence||FR|4353|545
Cam Ranh||VN|1192|10916
Jalalpur Jattan||PK|3264|7421
Matanzas||CU|2304|-8158
Beed||IN|1899|7576
Khasnahzān|Khasnahzan|IQ|3620|4414
Taozhou||CN|3091|11941
Saint-Quentin-en-Yvelines||FR|4877|202
Bandar Bukit Raja||MY|309|10143
Blackburn||GB|5375|-248
Rosemont–La Petite-Patrie|Rosemont-La Petite-Patrie|CA|4554|-7361
Colina||CL|-3320|-7067
Burāri|Burari|IN|2876|7720
Ruda Śląska|Ruda Slaska|PL|5026|1886
Nouadhibou||MR|2094|-1704
Puerto Plata||DO|1979|-7069
Urdaneta||PH|1598|12057
Krishnanagar||IN|2341|8849
Xinji||CN|3793|11522
Jutiapa||GT|1428|-8989
Chitradurga||IN|1422|7640
Bueng Kum||TH|1379|10067
Cambridge||GB|5220|12
Kampung Pasir Gudang Baru||MY|147|10388
Kampung Sungai Glugur||MY|537|10031
Dibrugarh||IN|2748|9491
Médéa|Medea|DZ|3626|275
Taishan||CN|2225|11278
El Eulma||DZ|3615|569
Pécs|Pecs|HU|4608|1823
Giá Rai|Gia Rai|VN|923|10546
Abohar||IN|3014|7420
Tiruvannamalai||IN|1223|7907
Teixeira de Freitas||BR|-1754|-3974
Gainesville||US|2965|-8232|Florida
Concordia||AR|-3139|-5802
Botucatu||BR|-2289|-4844
Fujieda||JP|3487|13827
Spanish Town||JM|1799|-7696
Blackpool||GB|5382|-305
Urganch||UZ|4155|6063
Bukoba||TZ|-133|3181
Kaithal||IN|2980|7640
Ingombota||AO|-882|1323
Brest||FR|4839|-449
Basildon||GB|5157|46
Franco da Rocha||BR|-2332|-4673
Salamanca||ES|4097|-566
Villeray–Saint-Michel–Parc-Extension|Villeray-Saint-Michel-Parc-Extension|CA|4556|-7361
Mesquite||US|3277|-9660|Texas
Ashikaga||JP|3633|13945
Huyện Lâm Hà|Huyen Lam Ha|VN|1182|10821
Acheng||CN|4555|12695
Kelowna||CA|4988|-11949
Umarkot||PK|2536|6974
León|Leon|NI|1244|-8688
Kakamigahara||JP|3542|13687
Le Mans||FR|4800|20
Lodhran||PK|2953|7163
Campo Largo||BR|-2546|-4953
Trois-Rivières|Trois-Rivieres|CA|4635|-7255
Hailin||CN|4457|12939
Tsuchiura||JP|3609|14021
Elektrostal’|Elektrostal'|RU|5579|3846
Balasore||IN|2149|8693
Yong’an|Yong'an|CN|3102|10946|Chongqing
Kampong Pasir Ris||SG|138|10393
Huelva||ES|3727|-694
Navoiy||UZ|4008|6538
Syracuse||US|4305|-7615|New York
Pinetown||ZA|-2982|3089
Kusatsu||JP|3502|13597
Nanjin||CN|2998|10627
Guelph||CA|4355|-8026
Qianjiang||CN|2953|10877|Chongqing
Godhra||IN|2278|7361
Khemisset||MA|3382|-607
Çanakkale|Canakkale|TR|4016|2641
Torrance||US|3384|-11834
Três Lagoas|Tres Lagoas|BR|-2079|-5170
San Jose||PH|1235|12107|Mimaropa
Ladysmith||ZA|-2856|2978
Lévis|Levis|CA|4680|-7118
Heidelberg||DE|4941|869
Fresnillo||MX|2317|-10287
Touggourt||DZ|3311|607
Shillong||IN|2557|9188
Surprise||US|3363|-11233
Norwich||GB|5263|130
Tịnh Biên|Tinh Bien|VN|1060|10494
Moriguchi||JP|3473|13557
Amiens||FR|4990|230
Cai Lậy|Cai Lay|VN|1040|10612
Rewāri|Rewari|IN|2820|7662
Basirhat City||IN|2266|8885
Aalborg||DK|5705|992
La Trinidad||PH|1645|12059
Ghardaïa|Ghardaia|DZ|3249|367
Timika||ID|-461|13668
Pyatigorsk||RU|4405|4305
Teófilo Otoni|Teofilo Otoni|BR|-1786|-4151
Mbanza-Ngungu||CD|-526|1486
Mercier–Hochelaga-Maisonneuve|Mercier-Hochelaga-Maisonneuve|CA|4557|-7355
Okinawa||JP|2634|12780
Middlesbrough||GB|5458|-123
Shahrisabz||UZ|3906|6683
Moro||PK|2666|6800
Ch’ŏngdan-ŭp|Ch'ongdan-up|KP|3797|12594
Rybnik||PL|5010|1854
Saïda|Saida|DZ|3483|15
Tuzla||BA|4454|1867
eMbalenhle||ZA|-2653|2907
Trindade||BR|-1665|-4949|Goiás
Khanpur||PK|2865|7066
Columbia||US|3400|-8103|South Carolina
Inezgane||MA|3036|-954
Puerto Cortez||HN|1583|-8793
Pasadena||US|3415|-11814|California
Kāsipur|Kasipur|BD|2361|9048
Toowoomba||AU|-2756|15195
Paderborn||DE|5172|875
Misato, Saitama||JP|3584|13988
Chhatarpur||IN|2492|7959|Madhya Pradesh
Kimberley||ZA|-2873|2476
Alto Hospicio||CL|-2027|-7010
Ciego de Ávila|Ciego de Avila|CU|2184|-7876
Samālūţ|Samalut|EG|2831|3071
Jieshou||CN|3326|11536
Maykop||RU|4461|4010
Attock City||PK|3377|7236
Kisaran||ID|298|9962
Mojokerto||ID|-747|11243
Facatativá|Facatativa|CO|481|-7435
Masai||MY|149|10388
Punto Fijo||VE|1169|-7020
Myingyan||MM|2146|9539
Kamālshahr|Kamalshahr|IR|3586|5087
Mandsaur||IN|2407|7507
Zheleznodorozhnyy||RU|5574|3802
Chas||IN|2364|8617
Jahrom||IR|2850|5356
Tours||FR|4739|70
Pālanpur|Palanpur|IN|2417|7244
Bondoukou||CI|804|-280
Chichicastenango||GT|1494|-9111
Tarragona||ES|4112|125
Cachoeirinha||BR|-2995|-5109|Rio Grande do Sul
Tobruk||LY|3209|2395
Sinch’ŏn-ŭp|Sinch'on-up|KP|3835|12548
Abbotsford||CA|4906|-12225
Bolton||GB|5358|-243
Yushu||CN|3300|9701|Qinghai
Piteşti|Pitesti|RO|4485|2487
Potosí|Potosi|BO|-1958|-6575
Limoges||FR|4583|125
Salto||BR|-2320|-4729
Asaka||JP|3580|13960
Ghazni||AF|3355|6842
Orange||US|3379|-11785|California
Wola||PL|5223|2096
Sanhe||CN|2987|10773|Chongqing
Īlām|Ilam|IR|3364|4642
Shimotoda||JP|3582|13969
Comodoro Rivadavia||AR|-4586|-6749
Kampung Sungai Ara||MY|533|10027
Fullerton||US|3387|-11793
Killeen||US|3112|-9773
Norilsk||RU|6935|8820
Lleida||ES|4162|62
Coimbra||PT|4021|-842
Mtwara||TZ|-1027|4018
Manjhand||PK|2591|6824
Beni||CD|49|2947
Debre Mark’os|Debre Mark'os|ET|1035|3773
Norzagaray||PH|1491|12105
Qeładizê|Qeladize|IQ|3618|4513
Nigel||ZA|-2643|2848
Catacamas||HN|1485|-8589
Buea||CM|415|924
Shuizhai||CN|2393|11576
Al’met’yevsk|Al'met'yevsk|RU|5490|5232
Motherwell||ZA|-3379|2559
McAllen||US|2620|-9823
Lakhīmpur|Lakhimpur|IN|2795|8078
Ishinomaki||JP|3842|14130
Mpumalanga||ZA|-2981|3064
Mian Channun||PK|3044|7236
Ji Paraná|Ji Parana|BR|-1089|-6195
Zaanstad||NL|5245|481
Kabin Buri||TH|1395|10172
Kuwana||JP|3505|13667
Ayacucho||PE|-1316|-7422
Torbat-e Ḩeydarīyeh|Torbat-e Heydariyeh|IR|3527|5922
Shanhaiguan||CN|4000|11975
Chamartín|Chamartin|ES|4046|-368
Şaḩam|Saham|OM|2417|5689
Abéché|Abeche|TD|1383|2083
Peristéri|Peristeri|GR|3802|2369
Amersfoort||NL|5216|539
Darwin||AU|-1246|13084
Jeongeup||KR|3560|12692
Bellevue||US|4761|-12220|Washington
Korolev||RU|5591|3783
Valsād|Valsad|IN|2061|7293
Shinyanga||TZ|-366|3342
Sollentuna||SE|5943|1795
Al Hindīyah|Al Hindiyah|IQ|3254|4422
Yaizu||JP|3487|13832
Payakumbuh||ID|-22|10063
Damoh||IN|2383|7944
Āsela|Asela|ET|795|3913
Haldwani||IN|2922|7953
Irewe||NG|642|314
Batang||ID|-648|11071
Gbongan||NG|748|435
Gama||BR|-1603|-4807
Siem Reap||KH|1336|10386
Anaco||VE|943|-6446
Purwodadi||ID|-709|11092
Koga||JP|3618|13972|Ibaraki
Yuepu||CN|3143|12142
Hābra|Habra|IN|2284|8866
Sidoarjo||ID|-745|11272
Şabāḩ as Sālim|Sabah as Salim|KW|2926|4806
Balneário Camboriú|Balneario Camboriu|BR|-2699|-4863
Lausanne||CH|4652|663
Choloma||HN|1561|-8795
Barcarena||BR|-151|-4863
Kairouan||TN|3568|1010
Stockport||GB|5341|-216
Huadian||CN|4297|12674
Crato||BR|-723|-3941
Kousséri|Kousseri|CM|1208|1503
Weru||ID|-671|10850
Al-'Ubūr|Al-'Ubur|EG|3023|3148
Kolpino||RU|5975|3059
Itapipoca||BR|-349|-3958
Conselheiro Lafaiete||BR|-2066|-4379
Sarh||TD|915|1838
Gingoog||PH|883|12510
San Juan del Río|San Juan del Rio|MX|2039|-10000
Sekondi-Takoradi||GH|493|-176
Liuzhi||CN|2623|10543
Altamira||BR|-320|-5221
Naga||PH|1021|12376|Central Visayas
Fuyu||CN|4518|12482|Jilin
Wūdān|Wudan|CN|4293|11902
Vespasiano||BR|-1969|-4392
Whitby||CA|4388|-7893
Metairie||US|2998|-9015
Chaohu||CN|3160|11787
Kolār|Kolar|IN|1314|7813|Karnataka
Bizerte||TN|3727|987
Táriba|Tariba|VE|782|-7222
Ejigbo||NG|790|431
Santa Cruz do Sul||BR|-2972|-5243
Ksar El Kebir||MA|3500|-590
Paris 11 Popincourt||FR|4886|238
Dabou||CI|533|-438
Bukit Panjang New Town||SG|138|10376
Paris 12 Reuilly||FR|4884|239
Bertoua||CM|458|1368
Jacmel||HT|1824|-7254
Srikakulam||IN|1830|8390
Candelaria||PH|1393|12142
Araruama||BR|-2287|-4234
Vĩnh Long|Vinh Long|VN|1025|10597
Praia||CV|1493|-2351
Resende||BR|-2247|-4445
Liangping||CN|3066|10777|Chongqing
Kirdāsah|Kirdasah|EG|3003|3111
Ponce||PR|1801|-6662
Doilungdêqên|Doilungdeqen|CN|2966|9099
Jieshi||CN|2281|11583|Guangdong
Hejiang||CN|2881|10583
Pasir Puteh||MY|583|10240
Mandya||IN|1252|7690
Xiayang||CN|3115|12112
Bhisho||ZA|-3285|2744
Subang||ID|-657|10776
Madhurampur Dehri||IN|2497|8420
Negombo||LK|721|7984
Irákleion|Irakleion|GR|3533|2514
Hampton||US|3703|-7635
Wuyishan||CN|2776|11803
Miramar||US|2599|-8023
Jiagedaqi||CN|5042|12412
Bilqās|Bilqas|EG|3121|3136
Rangkasbitung||ID|-636|10625
Odintsovo||RU|5567|3728
Foggia||IT|4146|1555
Antsiranana||MG|-1232|4929
Kānchrāpāra|Kanchrapara|IN|2296|8843
San Juan Sacatepéquez|San Juan Sacatepequez|GT|1472|-9064
Minoh||JP|3483|13547
Funtua||NG|1152|731
St. Catharines||CA|4317|-7924
Dawei||MM|1408|9819
Igboho||NG|884|376
Gunungsitoli||ID|129|9761
Apeldoorn||NL|5221|597
Marīvān|Marivan|IR|3552|4618
Phủ Lý|Phu Ly|VN|2055|10591
Divo||CI|584|-536
Huinong||CN|3923|10677
Ebina||JP|3538|13940
Larache||MA|3519|-616
Varginha||BR|-2155|-4543
Paris 14 Observatoire||FR|4883|233
Būsh|Bush|EG|2915|3113
Mlolongo||KE|-140|3694
Guarapari||BR|-2067|-4050
Tương Mai|Tuong Mai|VN|2099|10586
San José del Cabo|San Jose del Cabo|MX|2305|-10970
West Valley City||US|4069|-11200
Kisarazu||JP|3538|13993
Gejiu||CN|2336|10315
Bacău|Bacau|RO|4657|2691
Saaba||BF|1237|-141
Mingaladon||MM|1692|9610
Dimāpur|Dimapur|IN|2591|9372
Sasolburg||ZA|-2681|2782
Cheras||MY|311|10173
Tasek Glugor||MY|548|10050
Osorno||CL|-4057|-7313
Araras||BR|-2236|-4738
Tumxuk||CN|3987|7906
Kushtia||BD|2390|8912
Pitalito||CO|185|-7605
Baliuag||PH|1495|12090
Hoàn Kiếm|Hoan Kiem|VN|2103|10585
Isahaya||JP|3284|13004
San Juan||PH|1456|12113|Calabarzon
Dayton||US|3976|-8419
Cẩm Phả Mines|Cam Pha Mines|VN|2102|10730
Petapa||GT|1450|-9056
Māler Kotla|Maler Kotla|IN|3053|7588
Buguma||NG|474|686
Itaituba||BR|-428|-5598
Shiqiao||CN|2295|11336|Guangdong
Pyay||MM|1882|9522
Rabak||SD|1318|3274
Tây Ninh|Tay Ninh|VN|1131|10610
Tyre||LB|3327|3519
Kutaisi||GE|4227|4269
Andīmeshk|Andimeshk|IR|3246|4835
Siwān|Siwan|IN|2622|8436
Madrid||CO|473|-7426
Angono||PH|1453|12115
Cartago||CO|475|-7591
Shahreẕā|Shahreza|IR|3201|5186
Hinthada||MM|1765|9546
Apucarana||BR|-2355|-5146
Cap-Haïtien|Cap-Haitien|HT|1976|-7220
Baturaja||ID|-413|10417
Inazawa||JP|3525|13678
Rodriguez||PH|1476|12120
Kalol||IN|2325|7250|Gujarat
Mīāndoāb|Miandoab|IR|3697|4611
São Mateus|Sao Mateus|BR|-1872|-3986
Laghouat||DZ|3380|287
Nevinnomyssk||RU|4463|4194
San Mateo||PH|1470|12112|Calabarzon
Ţahţā|Tahta|EG|2677|3150
San Juan||PH|1460|12103|National Capital Region
Sibiu||RO|4580|2415
Olathe||US|3888|-9482
El Geneina Fort||SD|1347|2246
Ikirun||NG|791|467
Shenglilu||CN|2935|10588
San Nicolás de los Arroyos|San Nicolas de los Arroyos|AR|-3333|-6021
Léogâne|Leogane|HT|1851|-7263
Adiwerna||ID|-694|10913
Cametá|Cameta|BR|-224|-4950
Al Qurnah||IQ|3102|4743
Abakaliki||NG|632|811
Vitória de Santo Antão|Vitoria de Santo Antao|BR|-812|-3529
Warren||US|4249|-8301|Michigan
Cizre||TR|3733|4218
Bānkura|Bankura|IN|2323|8707
İnegol|Inegol|TR|4008|2951
Ebetsu||JP|4311|14155
Anyama||CI|549|-405
Jiawang||CN|3443|11744
Singaraja||ID|-811|11509
Pātan|Patan|IN|2385|7213
Würzburg|Wuerzburg|DE|4979|995
Barysaw||BY|5423|2850
Đồng Hới|GJong Hoi|VN|1747|10662
Randfontein||ZA|-2618|2770
Pervouralsk||RU|5691|5994
Gondā City|Gonda City|IN|2713|8195
Madīnat Ḩamad|Madinat Hamad|BH|2612|5051
Ōme|Ome|JP|3578|13924
Sinnūris|Sinnuris|EG|2941|3087
Votorantim||BR|-2355|-4744
Milagro||EC|-213|-7959
Jaú|Jau|BR|-2230|-4856
Thandwe||MM|1847|9437
Thornton||US|3987|-10497
Valdivia||CL|-3981|-7325
Olmaliq||UZ|4084|6960
Okrika||NG|474|708
High Wycombe||GB|5163|-75
Carrollton||US|3295|-9689|Texas
Talisay||PH|1024|12385|Central Visayas
Gao||ML|1627|-4
Dhaulpur||IN|2669|7788
Tarime||TZ|-135|3437
Milton||CA|4352|-7988
M'Sila||DZ|3571|454
Narita||JP|3578|14032
Franceville||GA|-163|1358
Puqi||CN|2972|11388
Tondabayashichō|Tondabayashicho|JP|3450|13560
Sandachō|Sandacho|JP|3488|13523
Gondiā|Gondia|IN|2146|8019
Dunedin||NZ|-4587|17050
Kislovodsk||RU|4391|4272
Kyauktan||MM|1664|9633|Yangon
Schaerbeek||BE|5087|438
Hoofddorp||NL|5230|469
Machiques||VE|1006|-7255
Palakkad||IN|1077|7665
Silifke||TR|3638|3393
Charleston||US|3278|-7993|South Carolina
Langley||CA|4910|-12266
Midland||US|3200|-10208|Texas
Fujinomiya||JP|3522|13862
Mingala Tangnyunt||MM|1679|9617
Innsbruck||AT|4726|1139
Bragança|Braganca|BR|-105|-4677
Kingston||CA|4423|-7648
Wugang||CN|2673|11063
Gloucester||GB|5187|-224
Kabal||PK|3479|7228
Waco||US|3155|-9715
Zama||JP|3549|13939
Manokwari||ID|-86|13406
Valinhos||BR|-2297|-4700
Dimitrovgrad||RU|5421|4962
Zhalantun||CN|4801|12274
Bettiah||IN|2680|8450
Maijdi||BD|2287|9110
São Félix do Xingu|Sao Felix do Xingu|BR|-664|-5200
San Pedro Garza García|San Pedro Garza Garcia|MX|2566|-10040
Sapucaia do Sul||BR|-2982|-5115
Kombolcha||ET|1108|3974
Muricay||PH|783|12348
Sterling Heights||US|4258|-8303
Surat Thani||TH|914|9933
Fürth|Fuerth|DE|4948|1099
Ferrara||IT|4484|1162
Quận Đức Thịnh|Quan GJuc Thinh|VN|1031|10574
Isidro Casanova||AR|-3470|-5859
Ōmuta|Omuta|JP|3303|13045
Villa Mercedes||CL|-3740|-7198
Fuji||CN|2915|10537
Palwal||IN|2814|7733
Bielany||PL|5229|2094
Dawukou||CN|3904|10640
Bulaon||PH|1508|12066
Garut||ID|-724|10792
Ajdabiya||LY|3076|2023
Abiko||JP|3587|14002
Kadoma||JP|3474|13557
Majie||CN|2503|10264|Yunnan
Bhakkar||PK|3163|7106
Kāshmar|Kashmar|IR|3524|5847
Jijel||DZ|3682|576
Martapura||ID|-341|11486
Villeurbanne||FR|4577|488
Hải Châu|Hai Chau|VN|1592|10813
Limbe||CM|402|921
Rānīganj|Raniganj|IN|2362|8713
Hepo||CN|2343|11583
Iranshahr||IR|2720|6068
Soubré|Soubre|CI|578|-659
Onomichi||JP|3442|13320
Denton||US|3321|-9713
Etah||IN|2756|7866
Pīlibhīt|Pilibhit|IN|2863|7980
Shangzhi||CN|4521|12800
Lashio||MM|2294|9775
Novomoskovsk||RU|5401|3829
Matsubara||JP|3457|13555
Abengourou||CI|673|-350
Al Bāb|Al Bab|SY|3637|3752
Shuangcheng||CN|4538|12631
Exeter||GB|5072|-353
Ho||GH|660|47
Narowal||PK|3210|7487
Lào Cai|Lao Cai|VN|2249|10397
Al Ajaylat||LY|3276|1238
Udon Thani||TH|1742|10279
Baḥarkah|Baharkah|IQ|3632|4404
Bayan Lepas||MY|530|10026
Rajapalayam||IN|945|7755
Zipaquirá|Zipaquira|CO|502|-7400
Jīroft|Jiroft|IR|2868|5774
Cedar Rapids||US|4201|-9164
Dongyang||CN|2927|12023|Zhejiang
Nantou||CN|2272|11329|Guangdong
Botad||IN|2217|7167
Nablus||PS|3222|3525
New Haven||US|4131|-7293|Connecticut
Arcahaie||HT|1877|-7251
Jiazi||CN|2288|11607
Foumban||CM|573|1090
Roseville||US|3875|-12129|California
Quilpué|Quilpue|CL|-3305|-7144
Rawson||AR|-3158|-6854|San Juan
Sīdī Ḥusayn|Sidi Husayn|TN|3676|1012
Kati||ML|1274|-807
Seri Kembangan||MY|303|10172
Colchester||GB|5189|90
Umeå|Umea|SE|6383|2026
Din Daeng||TH|1379|10057
Chaman||PK|3092|6645
Sennar||SD|1357|3357
Masaya||NI|1197|-8610
Visalia||US|3633|-11929
Nankana Sahib||PK|3145|7371
Caála|Caala|AO|-1285|1556
Sonārgaon|Sonargaon|BD|2365|9062
Dongxing||CN|2155|10797
Tottenham||GB|5160|-7
Aley||LB|3381|3560
San Martin||PE|-519|-8067
Tychy||PL|5014|1897
Cambridge||CA|4336|-8031
Mardin||TR|3731|4074
Pingxiang||CN|2210|10676|Guangxi
Zwolle||NL|5251|609
Baidoa||SO|311|4365
Sầm Sơn|Sam Son|VN|1973|10590
Santo António|Santo Antonio|CN|2220|11354
Lugazi||UG|37|3294
Salford||GB|5349|-229
Mandi Bahauddin||PK|3259|7349
Tokat||TR|4031|3655
Ô Môn|O Mon|VN|1011|10562
Gapan||PH|1531|12095
Deoria||IN|2650|8378
Bayambang||PH|1581|12046
Mianwali||PK|3258|7153
Bat Yam||IL|3202|3475
Coral Springs||US|2627|-8027
Sherbrooke||CA|4540|-7190
Al Bayḑā’|Al Bayda'|LY|3276|2176
Sabará|Sabara|BR|-1989|-4381
Acilia-Castel Fusano-Ostia Antica||IT|4176|1233
Thousand Oaks||US|3417|-11884
Columbia||US|3895|-9233|Missouri
Colatina||BR|-1954|-4063
Győr|Gyor|HU|4768|1764
Copiapó|Copiapo|CL|-2737|-7033
Kokubunji||JP|3570|13948
Quibdó|Quibdo|CO|569|-7666
Guelmim||MA|2899|-1006
Charallave||VE|1024|-6686
Shahr-e Kord||IR|3233|5086
Malambo||CO|1086|-7477
Tatuí|Tatui|BR|-2336|-4786
Iwakuni||JP|3416|13222
Leiyang||CN|2640|11286
Białołeka|Bialoleka|PL|5232|2097
Cadiz||PH|1095|12329
Carnot||CF|494|1588
Zacatecas||MX|2277|-10258
Elizabeth||US|4066|-7421
Daur||PK|2646|6832
Bingöl|Bingoel|TR|3888|4049
Sātkhira|Satkhira|BD|2271|8907
Parung||ID|-642|10673
Palo Negro||VE|1017|-6754
Stamford||US|4105|-7354
Idlib||SY|3593|3663
Moanda||CD|-593|1237
Sīnah|Sinah|IQ|3681|4304
Ōsaki|Osaki|JP|3859|14097
Magelang||ID|-747|11022
Concord||US|3798|-12203|California
Leiria||PT|3974|-881
Puno||PE|-1584|-7002
Kamyshin||RU|5009|4541
Shuanglonghu||CN|2972|10661
Nimach||IN|2446|7487
Kafr ad Dawwār|Kafr ad Dawwar|EG|3113|3013
Águas Claras|Aguas Claras|BR|-1584|-4803
Novocheboksarsk||RU|5611|4748
Besançon|Besancon|FR|4725|602
Thành phố Sông Công|Thanh pho Song Cong|VN|2148|10584
Rosario||PH|1363|12122
Khardah||IN|2272|8838
Sakakah||SA|2997|4021
Khenifra||MA|3293|-566
Al Manāqil|Al Manaqil|SD|1425|3299
Rustavi||GE|4156|4498
Manzanillo||CU|2034|-7712
Yavatmāl|Yavatmal|IN|2039|7813
Hālīsahar|Halisahar|IN|2293|8842
Serpukhov||RU|5492|3742
Rionegro||CO|616|-7537
Shache||CN|3842|7724
Khanna||IN|3071|7622
Koidu||SL|864|-1097
Norman||US|3522|-9744
Mosquera||CO|471|-7423
Bento Gonçalves|Bento Goncalves|BR|-2917|-5152
Buôn Hồ|Buon Ho|VN|1295|10830
Chũ|Chu|VN|2137|10657
Västerås|Vaesteras|SE|5962|1655
Seto||JP|3523|13710
Titāgarh|Titagarh|IN|2274|8837
Newcastle under Lyme||GB|5300|-223
Opole||PL|5067|1793
Worcester||ZA|-3365|1945
Elbląg|Elblag|PL|5415|1941
Gaojing||CN|3132|12148
Sirajganj||BD|2446|8971
Jequié|Jequie|BR|-1386|-4009
Płock|Plock|PL|5255|1971
Siguatepeque||HN|1460|-8783
Wałbrzych|Walbrzych|PL|5077|1628
Yevlakh||AZ|4062|4715
Al Manzalah||EG|3116|3194
Wau||SS|770|2799
Songnan||CN|3135|12148
Athens||US|3396|-8338|Georgia
Amaigbo||NG|579|784
Chiang Mai||TH|1879|9898
Lafia||NG|849|852
Jiangyou||CN|3177|10472
Cikampek||ID|-642|10746
Tengyue||CN|2499|9851
Shajing||CN|2275|11382
Jinfeng||CN|2824|11660
Sancti Spíritus|Sancti Spiritus|CU|2193|-7944
Mataró|Mataro|ES|4154|244
Barretos||BR|-2056|-4857
Kent||US|4738|-12223|Washington
Pakokku||MM|2133|9508
Murom||RU|5557|4202
Daska||PK|3232|7435
Sertãozinho|Sertaozinho|BR|-2114|-4799
Hāthras|Hathras|IN|2760|7805
Pulong Santa Cruz||PH|1427|12108
Klaten||ID|-771|11061
Khasavyurt||RU|4325|4659
Neftekamsk||RU|5609|5426
Simi Valley||US|3427|-11878
Bayawan||PH|936|12280
Shakargarh||PK|3226|7516
Jorhat||IN|2676|9420
La Victoria||VE|1023|-6733
Pakpattan||PK|3034|7339
Jingzhi||CN|3631|11939
Danshui||CN|2280|11447
Solihull||GB|5241|-178
East Los Angeles||US|3402|-11817
Lalitpur||IN|2469|7842
Jombang||ID|-755|11223
Maxixe||MZ|-2386|3535
Nakhon Ratchasima||TH|1497|10210
Chinandega||NI|1263|-8713
Al Jadīd|Al Jadid|LY|2705|1440
Lambaré|Lambare|PY|-2535|-5761
Iizuka||JP|3364|13069
Hua Hin||TH|1257|9996
San Carlos del Zulia||VE|900|-7193
Rafaḩ|Rafah|PS|3130|3424
Ampang||MY|315|10177
Guntakal||IN|1517|7736
Ālā'ĕr|Ala'er|CN|4054|8127
Santa Clara||US|3735|-12196
Pithampur||IN|2260|7570
Paseh||ID|-707|10779
Mothīhāri|Mothihari|IN|2665|8492
Koganei||JP|3570|13951
Nossa Senhora de Fátima|Nossa Senhora de Fatima|CN|2221|11355
Topeka||US|3905|-9568
Orléans|Orleans|CA|4546|-7550
Paek'ak||KP|3946|12561
Huicheng||CN|2304|11629|Guangdong
Puerto Ayacucho||VE|566|-6758
Gashua||NG|1287|1104
Les Cayes||HT|1819|-7375
Salerno||IT|4068|1479
Savannakhet||LA|1657|10476
Munūf|Munuf|EG|3047|3093
Watford||GB|5166|-40
Guará|Guara|BR|-1581|-4797|Federal District
Giresun||TR|4092|3839
Xiazhen||CN|3480|11711
Chaeryŏng-ni|Chaeryong-ni|KP|3874|12523
Kastamonu||TR|4138|3378
Kanhangad||IN|1231|7511
‘Ajlūn|'Ajlun|JO|3233|3575
Derince||TR|4076|2981
Sukawati||ID|-849|11505
Jagdalpur||IN|1908|8202
Kuopio||FI|6289|2768
Bang Sue||TH|1381|10053
Mailsi||PK|2980|7217
Los Ángeles|Los Angeles|CL|-3747|-7235
Haimen||CN|2319|11661
Karabük|Karabuek|TR|4120|3263
Ntuzuma||ZA|-2974|3095
Tsuruoka||JP|3872|13982
Saint Peters||GB|5137|142
Barbacena||BR|-2123|-4377
Uruma||JP|2638|12786
Debre Tabor||ET|1185|3802
Sakiet ed Daier||TN|3479|1081
Nzega||TZ|-422|3318
Abilene||US|3245|-9973
Ban Samae Dam||TH|1359|10039
Shahecheng||CN|3694|11451
Kumbo||CM|620|1067
Ottawa South||CA|4539|-7569
Willemstad||CW|1212|-6889
Bălţi|Balti|MD|4776|2793
Dokri||PK|2737|6810
Az Zulfī|Az Zulfi|SA|2630|4482
Sultan Kudarat||PH|723|12426
Jagādhri|Jagadhri|IN|3017|7730
Huixquilucan||MX|1936|-9935
Arapongas||BR|-2342|-5142
Semnan||IR|3558|5339
León|Leon|ES|4260|-557
San Francisco de Macorís|San Francisco de Macoris|DO|1929|-7025
Yushu||CN|4483|12654|Jilin
Yuanlin||TW|2396|12058
Santa Tecla||SV|1368|-8928
Sorriso||BR|-1255|-5571
Ciudad Valles||MX|2200|-9901
Ouahigouya||BF|1358|-242
Poblacion||PH|1438|12102
Kashihara-shi||JP|3451|13579
Ashmūn|Ashmun|EG|3030|3098
Ağrı|Agri|TR|3971|4304
Leeuwarden||NL|5320|581
Bến Tre|Ben Tre|VN|1024|10638
Monza||IT|4558|927
New Mirpur City||PK|3315|7375
Chía|Chia|CO|486|-7406
Olanchito||HN|1548|-8657
Targówek|Targowek|PL|5229|2105
Lecheng||CN|2513|11335
Nancun||CN|3653|12013
Marand||IR|3843|4577
As Sinbillāwayn|As Sinbillawayn|EG|3088|3146
Crawley||GB|5111|-18
Rudnyy||KZ|5297|6311
Magangué|Magangue|CO|924|-7475
Itaguaí|Itaguai|BR|-2285|-4378
Bemowo||PL|5225|2091
Metz||FR|4912|617
Jiupu||CN|4107|12295
Dārjiling|Darjiling|IN|2703|8827
Baoshan||CN|4657|13139|Heilongjiang
Salvaleón de Higüey|Salvaleon de Higueey|DO|1862|-6871
Thaton||MM|1692|9737
Kurichchi||IN|1096|7697
Lumajang||ID|-813|11322
Ise||JP|3448|13670
Hagonoy||PH|1483|12073
Samandağ|Samandag|TR|3608|3598
Caraguatatuba||BR|-2362|-4541
Birigui||BR|-2129|-5034
Pinsk||BY|5212|2607
Telde||ES|2799|-1542
Indramayu||ID|-633|10832
Relizane||DZ|3574|56
Bordj el Kiffan||DZ|3675|319
Manas||KG|4094|7299
Kirishima||JP|3174|13076
Orizaba||MX|1885|-9710
Luoyang||CN|2316|11427|Guangdong
Toba Tek Singh||PK|3097|7248
Honmachi||JP|3250|13060
Wolfsburg||DE|5242|1078
Umuarama||BR|-2377|-5332
Niihama||JP|3396|13331
Jiaohe||CN|4372|12733
Igarassu||BR|-783|-3491
Dos Hermanas||ES|3728|-592
Tabuk||PH|1741|12144
Dam Dam||IN|2263|8842
Hoima||UG|143|3135
Wuda||CN|3950|10671
Az Zubayr||IQ|3039|4770
Beppu||JP|3328|13150
Hardoī|Hardoi|IN|2739|8013
Behbahān|Behbahan|IR|3060|5024
Itatiba||BR|-2301|-4684
Huangzhou||CN|3045|11480
Puruliya||IN|2333|8636
Ubon Ratchathani||TH|1524|10485
Virginia||ZA|-2810|2687
Brits||ZA|-2563|2778
Recklinghausen||DE|5161|720
Zhoucun||CN|3682|11782
Cherkessk||RU|4422|4205
Haveli Lakha||PK|3045|7369
Al Maḩmūdīyah|Al Mahmudiyah|IQ|3306|4437
Maastricht||NL|5085|569
Amherst||US|4298|-7880|New York
Tekirdağ|Tekirdag|TR|4098|2751
Shahr-e Ṣadrā|Shahr-e Sadra|IR|2980|5250
Victorville||US|3454|-11729
Burton upon Trent||GB|5281|-164
Calumpit||PH|1492|12077
Lat Phrao||TH|1380|10061
Göttingen|Goettingen|DE|5153|993
Titiwangsa||MY|318|10170
Phasi Charoen||TH|1371|10044
Zābol|Zabol|IR|3103|6149
Kaya||BF|1309|-108
Xiangcheng||CN|2547|10056|Yunnan
Dharmavaram||IN|1441|7772
Ādīgrat|Adigrat|ET|1428|3946
Kotamobagu||ID|74|12431
Carora||VE|1017|-7008
Vallejo||US|3810|-12226
Bhadreswar||IN|2282|8834
Dorūd|Dorud|IR|3349|4906
Bern||CH|4695|745
San Pedro de la Paz||CL|-3684|-7310
Nagaon||IN|2635|9267
Lahti||FI|6098|2566
Vejalpur||IN|2269|7356
Longshui||CN|2957|10576
Siracusa||IT|3708|1529
Mubende||UG|56|3139
Stara Zagora||BG|4243|2564
Ondjiva||AO|-1707|1573
Alberton||ZA|-2627|2812
Chikmagalūr|Chikmagalur|IN|1332|7577
Ekibastuz||KZ|5172|7532
Algeciras||ES|3613|-545
Lafayette||US|3022|-9202|Louisiana
Lianhe||CN|4713|12927
Chico||US|3973|-12184
Bhadrak||IN|2105|8652
Bagé|Bage|BR|-3133|-5411
North Stamford||US|4114|-7354
Bergamo||IT|4570|967
Ruse||BG|4385|2595
Sawai Madhopur||IN|2602|7634
Chơn Thành|Chon Thanh|VN|1143|10664
Ambikāpur|Ambikapur|IN|2312|8320
Eunápolis|Eunapolis|BR|-1638|-3958
Apalit||PH|1495|12077
Hartford||US|4176|-7269
Bukittinggi||ID|-31|10037
Dolisie||CG|-420|1267
Ejido||VE|855|-7124
Berkeley||US|3787|-12227
Nova Lima||BR|-1999|-4385
Plaridel||PH|1489|12086
West Palm Beach||US|2672|-8005
Kashiwara||JP|3445|13577
Uruguaiana||BR|-2975|-5709
Ikoma||JP|3468|13570
Heilbronn||DE|4914|922
El Mourouj||TN|3671|1021
Ţūz Khūrmātū|Tuz Khurmatu|IQ|3489|4463
Trento||IT|4607|1112
Shahdad Kot||PK|2785|6791
Catchiungo||AO|-1257|1623
Ingolstadt||DE|4877|1142
Lichuan||CN|3030|10885
Bukit Bintang||MY|315|10171
La Concepción|La Concepcion|VE|1062|-7184
Ulm||DE|4840|999
Mandoli||IN|2870|7731
San Carlos||VE|966|-6859
Włocławek|Wloclawek|PL|5265|1907
Allentown||US|4061|-7549
Satara||IN|1769|7399
Bao'an Centre||CN|2258|11392
Charsadda||PK|3415|7174
Fernando de la Mora||PY|-2534|-5752
Chūru|Churu|IN|2830|7497
Perugia||IT|4311|1239
Gangāpur|Gangapur|IN|2647|7672|Rajasthan
Zhujing||CN|3090|12116
Guelma||DZ|3646|743
Zhaoyuan||CN|3736|12041|Shandong
Nabatîyé et Tahta|Nabatiye et Tahta|LB|3338|3548
Rustaq||OM|2339|5742
Orekhovo-Zuyevo||RU|5581|3899
Gereida||SD|1128|2514
Cabudwaaq||SO|625|4622
Cheremushky||UA|4643|3071
Madhyapur Thimi||NP|2768|8539
Saint-Louis-de-Terrebonne||CA|4570|-7379
Evansville||US|3797|-8756
Bonon||CI|693|-605
Bottrop||DE|5152|693
Ghotki||PK|2800|6932
Kwekwe||ZW|-1893|2981
Malindi||KE|-322|4012
Ban I Chang||TH|1371|9990
Rize||TR|4102|4052
Almirante Tamandaré|Almirante Tamandare|BR|-2532|-4931
Palm Bay||US|2803|-8059
Ann||MM|1980|9405
Leiden||NL|5216|449
Thon Buri||TH|1372|10049
Ajax||CA|4385|-7903
Sambrial||PK|3248|7435
Pescara||IT|4246|1420
Modakeke||NG|738|426
Nobeoka||JP|3258|13167
Silang||PH|1422|12097
Amanfrom||GH|554|-40
Marituba||BR|-136|-4834
Paulo Afonso||BR|-941|-3821
Moḩammad Shahr|Mohammad Shahr|IR|3576|5092
Īẕeh|Izeh|IR|3183|4987
Nazilli||TR|3792|2832
Daitō|Daito|JP|3471|13562
Hòa Cường|Hoa Cuong|VN|1604|10818
Lira||UG|225|3290
Pforzheim||DE|4888|870
Salihli||TR|3848|2815
Port Dickson||MY|252|10180
Berkane||MA|3492|-232
Catanduva||BR|-2114|-4897
Dordrecht||NL|5181|467
Battambang||KH|1310|10320
Offenbach||DE|5010|877
Kitami||JP|4380|14389
Vĩnh Yên|Vinh Yen|VN|2131|10560
Madhavaram||IN|1315|8023
Cagua||VE|1019|-6746
Fujairah||AE|2512|5634
Mandimba||MZ|-1435|3565
Reykjavík|Reykjavik|IS|6414|-2190
Dohad||IN|2283|7426
Cheltenham||GB|5190|-208
Huaraz||PE|-953|-7753
Santa Coloma de Gramenet||ES|4145|221
Santana||BR|-4|-5117|Amapá
Araxá|Araxa|BR|-1959|-4694
Piraquara||BR|-2544|-4907
Barshi||IN|1823|7569
Bắc Quang|Bac Quang|VN|2248|10487
Xunchang||CN|2845|10471
Hưng Yên|Hung Yen|VN|2065|10605
Miramar||MX|2236|-9790
Bremerhaven||DE|5355|858
Queenstown||ZA|-3190|2688
Nanbin||CN|3000|10811
Bandar-e Anzalī|Bandar-e Anzali|IR|3747|4946
Khlong Luang||TH|1406|10065
Ādilābād|Adilabad|IN|1967|7854
Fargo||US|4688|-9679
Brugge||BE|5121|322
Jhunjhunūn|Jhunjhunun|IN|2813|7540
Iguala de la Independencia||MX|1834|-9954
Sarandi||BR|-2344|-5187|Paraná
Zomba||MW|-1539|3532
Sepatan||ID|-612|10658
Malita||PH|642|12561
Zielona Góra|Zielona Gora|PL|5194|1551
Luodian||CN|3142|12133
Jetpur||IN|2175|7062
Uppal Kalan||IN|1741|7856
São Lourenço da Mata|Sao Lourenco da Mata|BR|-800|-3502
Maghāghah|Maghaghah|EG|2865|3084
Pita Kotte||LK|689|7990
Guiguinto||PH|1483|12088
Gudivāda|Gudivada|IN|1644|8100
Setúbal|Setubal|PT|3852|-889
Torrejón de Ardoz|Torrejon de Ardoz|ES|4046|-347
Aizu-Wakamatsu||JP|3749|13995
Bama||NG|1152|1369
Ilobu||NG|784|449
Manolo Fortich||PH|837|12486
Itabira||BR|-1962|-4323
Kiến An|Kien An|VN|2081|10663|Hai Phong
Jandira||BR|-2353|-4690
Guaratinguetá|Guaratingueta|BR|-2282|-4519
San Rafael||AR|-3462|-6833
Shaoshan||CN|2792|11252
Bārān|Baran|IN|2510|7652
Narmadapuram||IN|2275|7773
Amreli||IN|2160|7121
Nakhon Pathom||TH|1382|10004
Manfalūţ|Manfalut|EG|2731|3097
Kakegawa||JP|3477|13802
Handa||JP|3488|13693
Wushan||CN|3108|10988|Chongqing
Abomey||BJ|718|199
Sokodé|Sokode|TG|898|113
Araguari||BR|-1865|-4819
Tarnów|Tarnow|PL|5001|2099
Bangkok Noi||TH|1376|10048
Jalingo||NG|889|1136
Saanich||CA|4855|-12337
Ibanda||UG|-13|3050
Nyíregyháza|Nyiregyhaza|HU|4796|2172
Sano||JP|3632|13958
Karatsu||JP|3344|12997
Achinsk||RU|5627|9050
Pudukkottai||IN|1038|7882|Tamil Nadu
Shunyi||CN|4012|11665
Rotherham||GB|5343|-136
Ciudad de Villa de Álvarez|Ciudad de Villa de Alvarez|MX|1927|-10374
Rouiba||DZ|3674|328
Banyuwangi||ID|-823|11436
Tebingtinggi||ID|333|9916
Tigwav||HT|1843|-7287
Narasaraopet||IN|1623|8005
Lisala||CD|215|2152
Badin||PK|2466|6884
Banfora||BF|1064|-475
Punta Arenas||CL|-5316|-7091
Kadoma||ZW|-1833|2992
Midsayap||PH|719|12453
Camboriú|Camboriu|BR|-2703|-4865
Pyin Oo Lwin||MM|2204|9646
Clearwater||US|2797|-8280
Himamaylan||PH|1010|12287
Independence||US|3909|-9442|Missouri
Heroica Guaymas||MX|2792|-11090
Kedungwuni||ID|-697|10965
Ilebo||CD|-433|2059
Kristiansand||NO|5815|800
Longjing||CN|4277|12942|Jilin
Kroonstad||ZA|-2765|2723
Remscheid||DE|5118|719
Billings||US|4578|-10850
Möng Yang|Moeng Yang|MM|2185|9968
Čačak|Cacak|RS|4389|2035
Ann Arbor||US|4228|-8374
Los Baños|Los Banos|PH|1417|12124
Duekoué|Duekoue|CI|674|-735
Higashikurume||JP|3575|13951
Rishra||IN|2272|8835
Pinhais||BR|-2544|-4919
Kyzyl||RU|5171|9444
Cadiz||ES|3653|-629
Dąbrowa Górnicza|Dabrowa Gornicza|PL|5033|1920
Passos||BR|-2072|-4661
Fāqūs|Faqus|EG|3073|3180
Tacurong||PH|669|12468
Hōfu|Hofu|JP|3405|13157
Gabela||AO|-1085|1438
Funza||CO|472|-7421
Merauke||ID|-850|14041
Baripāda|Baripada|IN|2193|8673
Kōnosu|Konosu|JP|3607|13952
Soreang||ID|-703|10752
Dinaig||PH|717|12421
Manp’o|Manp'o|KP|4115|12629
Muktsar||IN|3047|7452
El Monte||US|3407|-11803
Tubarão|Tubarao|BR|-2847|-4901
Forlì|Forli|IT|4422|1204
Azamgarh||IN|2607|8318
Santa Maria||BR|-1603|-4803|Federal District
Masaka||UG|-33|3173
Cờ Đỏ|Co GJo|VN|1009|10543|Can Tho City
Taldykorgan||KZ|4502|7837
Gulin||CN|2804|10581
Thung Khru||TH|1363|10051
Barnāla|Barnala|IN|3037|7555
Yelahanka||IN|1310|7760
Pattaya||TH|1293|10088
Chittorgarh||IN|2489|7462
Chenggu||CN|3315|10733
Orléans|Orleans|FR|4790|190
Rouen||FR|4944|110
Tinsukia||IN|2749|9536
Westminster||US|3984|-10504|Colorado
Dasha||CN|2311|11344
Yakeshi||CN|4928|12073
Makumbako||TZ|-885|3483
Khargone||IN|2182|7561
Mariara||VE|1030|-6772
Digos||PH|675|12536
Tshilenge||CD|-1097|2290
Aïn Beïda|Ain Beida|DZ|3580|739
Shahre Jadide Andisheh||IR|3568|5102
Breves||BR|-168|-5048
Alcobendas||ES|4055|-364
Kissidougou||GN|918|-1010
San Tung Chung Hang||HK|2228|11394
Round Rock||US|3051|-9768
Noginsk||RU|5586|3845
Tinaquillo||VE|992|-6830
Wilmington||US|3424|-7795|North Carolina
Cavite City||PH|1448|12090
Formosa||BR|-1554|-4733
Tandil||AR|-3733|-5914
Zoetermeer||NL|5206|449
São Gonçalo do Amarante|Sao Goncalo do Amarante|BR|-579|-3533|Rio Grande do Norte
Sri Jayewardenepura Kotte||LK|688|7991
Nasushiobara||JP|3698|14007
Várzea Paulista|Varzea Paulista|BR|-2321|-4683
Baisha||CN|2906|10612|Chongqing
Banī Mazār|Bani Mazar|EG|2849|3081
Taunsa||PK|3070|7065
Urasoe||JP|2626|12773
Yelets||RU|5261|3851
Suan Luang||TH|1373|10065
Parla||ES|4024|-377
Mỹ Hào|My Hao|VN|2092|10608
Anliu||CN|2370|11568
Ribeirão Pires|Ribeirao Pires|BR|-2371|-4641
Recanto das Emas||BR|-1591|-4806
Chunga||ZM|-1532|2827
Bīshah|Bishah|SA|2000|4261
Novo-Peredelkino||RU|5565|3734
Baidyabāti|Baidyabati|IN|2278|8833
Okigwe||NG|583|735
Ar Rifā‘|Ar Rifa'|BH|2613|5056
Kasese||UG|18|3008
Tianfu||CN|3726|12205|Shandong
Arvada||US|3980|-10509
Otaru||JP|4319|14100
Tayabas||PH|1403|12159
Inkisi||CD|-513|1505
Iriga City||PH|1343|12341
Thornhill||CA|4382|-7942
Vacoas||MU|-2030|5748
Beaumont||US|3009|-9410|Texas
Vlorë|Vlore|AL|4047|1948
Sanxia||TW|2493|12137
Provo||US|4023|-11166
Tucuruí|Tucurui|BR|-377|-4968
Bastī|Basti|IN|2679|8272
Peoria||US|4069|-8959|Illinois
Ezeiza||AR|-3485|-5852
Xiva||UZ|4139|6036
Amasya||TR|4065|3583
Mendoza||AR|-3289|-6885
Balkh||AF|3676|6690
Cubatão|Cubatao|BR|-2390|-4643
Mingshui||CN|3672|11750|Shandong
Phong Điền|Phong GJien|VN|1658|10736|Thừa Thiên Huế Province
Nova Serrana||BR|-1988|-4498
Wang Thonglang||TH|1379|10061
Carlsbad||US|3316|-11735|California
Mandera||KE|394|4186
Qiaotou||CN|3694|10167|Qinghai
Gyumri||AM|4079|4385
Silopi||TR|3724|4246
Gangavati||IN|1543|7653
Ambur||IN|1279|7872
Tangará da Serra|Tangara da Serra|BR|-1462|-5749
Gorzów Wielkopolski|Gorzow Wielkopolski|PL|5273|1523
Simões Filho|Simoes Filho|BR|-1278|-3840
Giridih||IN|2419|8631
Phool Nagar||PK|3120|7395
Quezon||PH|773|12510|Northern Mindanao
Aryanah||TN|3686|1019
Tungipara||BD|2290|8990
Ichinoseki||JP|3892|14113
Khenchela||DZ|3544|714
Khon Kaen||TH|1645|10283
Odessa||US|3185|-10237
Catalão|Catalao|BR|-1817|-4795
Tando Muhammad Khan||PK|2512|6854
Springfield||US|3980|-8964|Illinois
Somaroboro||ZA|-2535|2883
Guadalajara de Buga||CO|390|-7630
Pamanukan||ID|-628|10781
Codó|Codo|BR|-446|-4389
Pardīs|Pardis|IR|3575|5181
Pleiku||VN|1398|10800
Downey||US|3394|-11813
Lower Hutt||NZ|-4122|17492
Yuyao||CN|3005|12115
Rānyah|Ranyah|IQ|3626|4488
Hatsukaichi||JP|3435|13233
Tung Chung||HK|2229|11394
Salto||UY|-3139|-5796
Siirt||TR|3793|4194
Zhaozhou||CN|4571|12527
Punta Cardón|Punta Cardon|VE|1166|-7022
Akishima||JP|3572|13938
Itacoatiara||BR|-314|-5844
Chililabombwe||ZM|-1236|2782
Rivière-des-Prairies–Pointe-aux-Trembles|Riviere-des-Prairies-Pointe-aux-Trembles|CA|4564|-7358
Worthing||GB|5082|-38
Navojoa||MX|2707|-10944
Offa||NG|815|472
Tobolsk||RU|5820|6825
Tōkai|Tokai|JP|3502|13691
Wardha||IN|2074|7860
Wansheng||CN|2896|10693
Pattoki||PK|3102|7385
Wayaobu||CN|3714|10966
Hikone||JP|3525|13625
Nagahama||JP|3538|13627
Pingshan||CN|2299|11471|Guangdong
Songyuan||CN|4513|12483
Maba||CN|2468|11360
Fujimino||JP|3590|13952
Doncaster||GB|5352|-113
Bình Thủy|Binh Thuy|VN|1007|10574
Dumaguete||PH|931|12331
Jaén|Jaen|ES|3777|-379
Chengqiao||CN|3163|12139
Chorzów|Chorzow|PL|5031|1897
Louga||SN|1562|-1622
Hoàng Mai|Hoang Mai|VN|1927|10572
Yaritagua||VE|1008|-6912
Shahdadpur||PK|2593|6862
Itumbiara||BR|-1842|-4922
Khwisero||KE|17|3459
Costa Mesa||US|3364|-11792
Jauharabad||PK|3229|7228
Miami Gardens||US|2594|-8025
Bagrām|Bagram|AF|3497|6926
Chesterfield||GB|5325|-142
North Peoria||US|4072|-8958
Shchyolkovo||RU|5592|3797
Al Fashn||EG|2882|3090
Fairfield||US|3825|-12204|California
Guanabacoa||CU|2313|-8230
Hammanskraal||ZA|-2541|2829
Ōshū|Oshu|JP|3914|14117
Taourirt||MA|3441|-290
Ţalkhā|Talkha|EG|3105|3138
Neili||TW|2497|12126
Vihari||PK|3004|7236
Taonan||CN|4533|12278
Youkaichi||JP|3512|13620
Kazo||JP|3612|13960
Santa Lucía Cotzumalguapa|Santa Lucia Cotzumalguapa|GT|1434|-9102
Jönköping|Joenkoeping|SE|5778|1416
Tadepalligudem||IN|1681|8153
Haikou||CN|2478|10258|Yunnan
Lansing||US|4273|-8456|Michigan
Chanduasi||IN|2845|7878
Bagaha||IN|2710|8409|Bihar
Nefteyugansk||RU|6110|7260
Reutlingen||DE|4849|920
Upata||VE|802|-6241
Shaowu||CN|2734|11748
Mengmao||CN|2400|9786
Lawang||ID|-784|11269
Bouskoura||MA|3345|-765
Satu Mare||RO|4780|2286
Itanhaém|Itanhaem|BR|-2418|-4679
Kaiyuan||CN|4253|12404|Liaoning
Kisii||KE|-68|3477
Petržalka|Petrzalka|SK|4812|1713
Kāzerūn|Kazerun|IR|2962|5165
Achalpur||IN|2126|7751
Planaltina||BR|-1545|-4761|Goiás
Guanare||VE|904|-6973
Wuzhishan||CN|1878|10950
Rochester||US|4402|-9247|Minnesota
Gondal||IN|2196|7080
Chichawatni||PK|3053|7269
Farīdpur|Faridpur|BD|2361|8984
Apopa||SV|1381|-8918
Carmona||PH|1431|12106
Laoag||PH|1820|12060
Elgin||US|4204|-8828
Dharashiv||IN|1818|7604
Xigang||CN|3855|10635
Chóngfú|Chongfu|CN|3053|12043
Taipa||MO|2216|11356
Port Blair||IN|1167|9275
Minatitlán|Minatitlan|MX|1800|-9456
Esuk Oron||NG|480|825
Atbara||SD|1770|3399
Vicenza||IT|4555|1155
Ciudad Guzmán|Ciudad Guzman|MX|1970|-10346
Ballarat||AU|-3757|14385
Tocoa||HN|1568|-8600
West Jordan||US|4061|-11194
Bagalkot||IN|1619|7570
Lomas de Zamora||AR|-3476|-5840
Yeoju||KR|3730|12763
Dūmā|Duma|SY|3357|3640
Winterthur||CH|4751|872
Novokuybyshevsk||RU|5310|4994
Bou Saâda|Bou Saada|DZ|3521|417
Abnūb|Abnub|EG|2727|3115
Qūchān|Quchan|IR|3711|5851
Manacapuru||BR|-330|-6062
Kuningan||ID|-698|10848
Suriāpet|Suriapet|IN|1714|7962
Kandy||LK|729|8063
Zefta||EG|3071|3124
Bangaon||IN|2305|8883|West Bengal
Inglewood||US|3396|-11835
Kilis||TR|3672|3712
Terrebonne||CA|4570|-7365
Set Ka Lay||MM|1681|9611
Chelmsford||GB|5174|47
Chiquimula||GT|1480|-8955
Cileunyi||ID|-694|10775
Ashoknagar Kalyangarh||IN|2286|8864
Mongu||ZM|-1525|2313
Mulhouse||FR|4775|733
Al Fqih Ben Çalah|Al Fqih Ben Calah|MA|3250|-669
Pulilan||PH|1490|12085
Beau Bassin-Rose Hill||MU|-2023|5747
Tuscaloosa||US|3321|-8757
Sogamoso||CO|571|-7293
Mbale||UG|108|3418
Montreuil||FR|4886|244
Terni||IT|4256|1264
Deesa||IN|2426|7218
Navadwīp|Navadwip|IN|2341|8837
Maran||MY|359|10277
Nandurbar||IN|2137|7424
Kasuga||JP|3353|13046
Nsukka||NG|686|740
Nguru||NG|1288|1046
Mabopane||ZA|-2551|2806
Namur||BE|5047|487
Cambé|Cambe|BR|-2328|-5128
Encheng||CN|2219|11230
Herzliya||IL|3217|3483
Turhal||TR|4039|3608
Gò Vấp|Go Vap|VN|1082|10668
Richardson||US|3295|-9673
Bokhtar||TJ|3784|6878
Hadejia||NG|1245|1004
Zhuji||CN|2972|12024
Perpignan||FR|4270|290
Lowell||US|4263|-7132
Lavras||BR|-2125|-4500
São Pedro da Aldeia|Sao Pedro da Aldeia|BR|-2284|-4210
Caen||FR|4919|-36
Açailândia|Acailandia|BR|-495|-4750
Borāzjān|Borazjan|IR|2927|5122
Yenangyaung||MM|2047|9487
Gresham||US|4550|-12243
Antioch||US|3800|-12181
Paulínia|Paulinia|BR|-2276|-4715
Manzini||SZ|-2650|3138
St. John's||CA|4756|-5271
Masindi||UG|167|3172
Matsutō|Matsuto|JP|3652|13657
Cambridge||US|4238|-7111
Kuchlagh||PK|3035|6694
Sultānpur|Sultanpur|IN|2626|8207|Uttar Pradesh
Delhi Cantonment||IN|2860|7713
Firozpur||IN|3093|7461
Bayugan||PH|876|12577
High Point||US|3596|-8001
Datun||CN|3481|11690
Manchester||US|4300|-7145|New Hampshire
Bāneh|Baneh|IR|3600|4589
Gulshan||BD|2379|9041
Kresek||ID|-613|10638
Bender||MD|4683|2948
Mbombela||ZA|-2548|3097
Sembawang Estate||SG|145|10383
Gabès|Gabes|TN|3388|1010
Orkney||ZA|-2698|2667
Qingnian||CN|3684|11571|Shandong
Temecula||US|3349|-11715
Lucapa||AO|-842|2074
Qal‘at Sukkar|Qal'at Sukkar|IQ|3186|4607
An Nu‘mānīyah|An Nu'maniyah|IQ|3256|4541
Kufa||IQ|3205|4444
Ressano Garcia||MZ|-2544|3200
Noyabrsk||RU|6319|7544
Sengerema||TZ|-267|3265
Bataysk||RU|4714|3976
Pisa||IT|4371|1040
Linshui||CN|3642|11420
Kamagaya||JP|3577|14000
Sutton Coldfield||GB|5257|-182
Hailun||CN|4745|12692
Maramag||PH|776|12501
Kecskemét|Kecskemet|HU|4691|1969
Seversk||RU|5660|8489
Ciamis||ID|-733|10835
Murrieta||US|3355|-11721
Brovary||UA|5051|3079
Santo Antônio de Jesus|Santo Antonio de Jesus|BR|-1297|-3926
Lak Si||TH|1389|10058
Wakefield||GB|5368|-150
Centennial||US|3958|-10488
Shilong||CN|2311|11385|Guangdong
Richmond||US|3794|-12235|California
Thới Lai|Thoi Lai|VN|1007|10556
Vilhena||BR|-1274|-6015
Pandit Deen Dayal Upadhyaya Nagar||IN|2528|8312
Didao||CN|4535|13084
Arsuz||TR|3641|3589
Pelabuhanratu||ID|-699|10655
Marugame||JP|3428|13378
Habikino||JP|3455|13559
Arzamas||RU|5540|4384
Phalaborwa||ZA|-2394|3114
Walthamstow||GB|5159|-2
Pueblo||US|3825|-10461
Ijebu-Igbo||NG|697|400
Sergiyev Posad||RU|5631|3814
Talisay||PH|1074|12297|Western Visayas
San Juan||AR|-3154|-6853
Sehore||IN|2320|7708
Jianchang||CN|2756|11664
Hulan||CN|4589|12658
Matagalpa||NI|1293|-8592
Khlong Toei||TH|1371|10058
Leninsk-Kuznetsky||RU|5466|8617
Kamyanets-Podilskyi||UA|4868|2659
Kiryū|Kiryu|JP|3640|13933
Handeni||TZ|-543|3802
Balombo||AO|-1235|1477
Thunder Bay||CA|4838|-8925
Iwatsuki||JP|3596|13970
Pearland||US|2956|-9529
Dehui||CN|4454|12569
Pangkalanbuun||ID|-268|11163
Waterbury||US|4156|-7305
Greeley||US|4042|-10471
Boulogne-Billancourt||FR|4884|224
Warīsān|Warisan|AE|2517|5541
Kalisz||PL|5176|1809
Baia Mare||RO|4766|2357
Coronel Fabriciano||BR|-1952|-4263
Mascara||DZ|3540|14
Maranguape||BR|-389|-3869
Uromi||NG|670|633
Katumba||TZ|-923|3362
Móng Cái|Mong Cai|VN|2152|10797
Kanpur Cantonment||IN|2646|8038
Komatsu||JP|3640|13645
West Covina||US|3407|-11794
Enterprise||US|3603|-11524|Nevada
Bānsbāria|Bansbaria|IN|2295|8840
Girón|Giron|CO|707|-7317
Baghlān|Baghlan|AF|3613|6871
Muriaé|Muriae|BR|-2113|-4237
Hanjia||CN|2930|10816
Trincomalee||LK|858|8123
Santiago||PH|1669|12155
Taibai||CN|3082|10836
Dagenham||GB|5155|17
Xuyong||CN|2817|10543
North Charleston||US|3285|-7997
Sohar||OM|2435|5671
Nehe||CN|4848|12487
Abu Gharaq||IQ|3253|4434
Oktyabrsky||RU|5448|5347
Tadpatri||IN|1491|7801
Birnin Kebbi||NG|1245|420
Santa Cruz||PH|1428|12142|Calabarzon
Everett||US|4798|-12220|Washington
An Nuhūd|An Nuhud|SD|1270|2843
Ŭllyul|Ullyul|KP|3851|12519
Hadera||IL|3244|3490
Rijeka||HR|4533|1444
Douliu||TW|2371|12054
Luis Eduardo Magalhães|Luis Eduardo Magalhaes|BR|-1209|-4579
Catbalogan||PH|1178|12489
College Station||US|3063|-9633
As Salţ|As Salt|JO|3204|3573
Mishima||JP|3512|13892
Baía Farta|Baia Farta|AO|-1260|1320
Jalpāiguri|Jalpaiguri|IN|2652|8873
Jalai Nur||CN|4945|11770
Tajimi||JP|3532|13713
Castelar||AR|-3465|-5864
Pompano Beach||US|2624|-8012
Coronel||CL|-3703|-7314
Bacabal||BR|-423|-4478
Novo Gama||BR|-1606|-4804
Dusit||TH|1378|10052
Pishin||PK|3058|6699
Mandurah||AU|-3253|11572
Basingstoke||GB|5126|-109
Bandırma|Bandirma|TR|4035|2798
Maidstone||GB|5127|52
Tieli||CN|4698|12805
Umm Qaşr|Umm Qasr|IQ|3004|4792
Butterworth||MY|540|10036
Shaping||CN|2277|11296|Guangdong
Labé|Labe|GN|1132|-1228
Chālūs|Chalus|IR|3666|5142
Koszalin||PL|5419|1617
Bolzano||IT|4649|1134
South Fulton||US|3359|-8467
Ubá|Uba|BR|-2112|-4294
Sherpur||BD|2502|9002
Obninsk||RU|5511|3661
Girardot City||CO|430|-7481
Koblenz||DE|5035|758
Itaperuna||BR|-2120|-4189
Siegen||DE|5087|802
Mangalagiri||IN|1643|8057
Taquara||BR|-2293|-4338|Rio de Janeiro
Thohoyandou||ZA|-2295|3048
As Suwayq||OM|2385|5744
Norwalk||US|3390|-11808|California
Yên Vinh|Yen Vinh|VN|1867|10567
Mitrovicë|Mitrovice|XK|4288|2087
Yevpatoriya||UA|4520|3337
Pati||ID|-676|11104
Elista||RU|4631|4426
Dera Murad Jamali||PK|2855|6822
Taungoo||MM|1894|9643
Bedford||GB|5213|-47
Bagong Silangan||PH|1471|12111
Kangnyŏng|Kangnyong|KP|3791|12551
Catia La Mar||VE|1061|-6703
Boulder||US|4001|-10527
Anning||CN|2492|10248
Ituiutaba||BR|-1897|-4946
Rayong||TH|1268|10126
Sirte||LY|3121|1659
Kotri||PK|2537|6831
Cherëmushki|Cheremushki|RU|5566|3756
Broken Arrow||US|3605|-9579
Daly City||US|3771|-12246
Cikarang||ID|-626|10715
Arlit||NE|1874|739
Bahārestān|Baharestan|IR|3249|5177
Ba Đồn|Ba GJon|VN|1775|10642
Ranebennur||IN|1462|7563
Longjiang||CN|4734|12320
Hwado||KR|3765|12731
Buhe||CN|3029|11223
Hammamet||TN|3640|1062
Pindiga||NG|998|1095
Berdyansk||UA|4676|3679
Toufen||TW|2469|12091
Mīāneh|Mianeh|IR|3742|4772
Dakhla||EH|2368|-1596
Paniqui||PH|1567|12058
Novotroitsk||RU|5120|5831
Bergisch Gladbach||DE|5099|713
Rangamati||BD|2264|9219
Alchevsk||UA|4847|3880
Sơn La|Son La|VN|2133|10392
Mingachevir||AZ|4076|4706
Legnica||PL|5121|1616
Drammen||NO|5974|1020
Pare||ID|-777|11220
Tokoza||ZA|-2636|2813
Balsas||BR|-753|-4604
Sydney||CA|4614|-6018
Derbent||RU|4207|4829
Xinghua||CN|3294|11983
Khurja||IN|2825|7786
Mati||PH|696|12622
Arjawinangun||ID|-665|10841
Le Plateau-Mont-Royal||CA|4553|-7358
Funchal||PT|3267|-1693
Kishanganj||IN|2610|8796
Yautepec||MX|1888|-9907
Jataí|Jatai|BR|-1788|-5172
Azare||NG|1167|1019
Nantou||TW|2392|12066
Ipojuca||BR|-840|-3506
Lahad Datu||MY|502|11833
Subulussalam||ID|266|9788
Paragominas||BR|-300|-4735
Bukama||CD|-920|2585
Ponnāni|Ponnani|IN|1077|7593
Tanza||PH|1468|12094
Inzai||JP|3583|14016
Bhairab Bāzār|Bhairab Bazar|BD|2405|9098
Hindaun||IN|2673|7704
Jamālpur|Jamalpur|IN|2531|8649
Abū Tīj|Abu Tij|EG|2705|3132
Coatepeque||GT|1470|-9186
Baraki||DZ|3667|310
Robāţ Karīm|Robat Karim|IR|3548|5108
'Ākra|'Akra|IQ|3673|4388
Sandy Springs||US|3392|-8438
Burbank||US|3418|-11831|California
Taling Chan||TH|1378|10046
San Justo||AR|-3468|-5856|Buenos Aires
Hòa Bình|Hoa Binh|VN|2082|10534
Saint-Paul||RE|-2101|5527
Ourense||ES|4234|-786
Nāgaur|Nagaur|IN|2720|7373
Riacho Fundo II||BR|-1590|-4805
Green Bay||US|4452|-8802
Mityana||UG|42|3202
Jizan||SA|1689|4255
Texcoco de Mora||MX|1951|-9888
Bang Bon||TH|1366|10040
Nikopol||UA|4757|3439
Santa Maria||US|3495|-12044
San Francisco De Borja||PE|-1209|-7700
Yidu||CN|3677|11842
Nancy||FR|4868|618
Kuala Krai||MY|553|10220
Zhonghe||CN|2845|10899|Chongqing
Puyang Chengguanzhen||CN|3571|11503
Ikeda||JP|3482|13543
Waterloo||CA|4347|-8052
Ambala Sadar||IN|3034|7686
Chinautla||GT|1470|-9050
Salzgitter||DE|5216|1042
Ville-Marie||CA|4550|-7357
Bhiwadi||IN|2821|7686
Būndi|Bundi|IN|2544|7564
Miryalaguda||IN|1687|7956
Daxing||CN|3974|11633|Beijing
Assis||BR|-2266|-5041
Santa Cruz do Capibaribe||BR|-796|-3620
Yezhou||CN|3060|10972
Hidalgo del Parral||MX|2693|-10567
Saijō|Saijo|JP|3392|13318
Jena||DE|5093|1159
Wichita Falls||US|3391|-9849
Brantford||CA|4313|-8027
Gera||DE|5088|1208
Tuyên Quang|Tuyen Quang|VN|2182|10521
Al Fāw|Al Faw|IQ|2997|4847
Angoche||MZ|-1623|3991
Depok||ID|-776|11043|Yogyakarta
Toride||JP|3590|14008
Mostar||BA|4334|1781
Mazyr||BY|5204|2922
Kamloops||CA|5067|-12032
Mazabuka||ZM|-1586|2775
Lakeland||US|2804|-8195
Zhezqazghan||KZ|4779|6771
Pailou||CN|3080|10839
Lo Prado||CL|-3344|-7073
Tizi Ouzou||DZ|3671|405
Pulandian||CN|3940|12197
Helsingborg||SE|5605|1269
Abreu e Lima||BR|-791|-3490
Kot Addu||PK|3047|7097
Bouaflé|Bouafle|CI|699|-574
Kara||TG|955|119
Clovis||US|3683|-11970|California
Kafue||ZM|-1577|2818
Campo Mourão|Campo Mourao|BR|-2404|-5238
Salaqi||CN|4054|11051
Kalulushi||ZM|-1284|2809
Lewisville||US|3305|-9699
Oued Zem||MA|3286|-657
Weldiya||ET|1183|3959
Soyībug|Soyibug|IN|3408|7471
Kiselëvsk|Kiselevsk|RU|5399|8666
Jishu||CN|4432|12680
El Kelaa des Srarhna||MA|3205|-741
Séguéla|Seguela|CI|796|-667
Ourinhos||BR|-2298|-4987
Totonicapán|Totonicapan|GT|1491|-9136
Ad-Damir||SD|1760|3397
Jagtiāl|Jagtial|IN|1879|7892
Woking||GB|5132|-56
Roorkee||IN|2987|7789
Edéa|Edea|CM|380|1013
Yuxi||CN|2436|10254|Yunnan
Lincoln||GB|5323|-54
Poá|Poa|BR|-2353|-4634
Bashan||CN|2777|11605
Nkpor||NG|615|683
Berbérati|Berberati|CF|426|1579
Sangla Hill||PK|3172|7338
Tongren||CN|3551|10202|Qinghai
Tyler||US|3235|-9530
Male||MV|418|7351
El Cajon||US|3279|-11696
Piacenza||IT|4505|969
Gardez||AF|3360|6923
Zhanaozen||KZ|4334|5286
Gangu Chengguanzhen||CN|3474|10533
Teziutlan||MX|1982|-9736
Kolda||SN|1289|-1494
Udgīr|Udgir|IN|1839|7712
San Mateo||US|3756|-12233
Viseu||PT|4066|-791
Nagda||IN|2346|7542
Moers||DE|5145|663
Brandon||US|2794|-8229|Florida
Buzău|Buzau|RO|4515|2683
Reus||ES|4116|111
Prabumulih||ID|-343|10423
Itabaiana||BR|-1068|-3743|Sergipe
Francistown||BW|-2117|2751
Isehara||JP|3540|13931
Queluz||PT|3876|-925
Betūl|Betul|IN|2190|7790
Chikushino-shi||JP|3350|13052
Turgutlu||TR|3850|2770
Lida||BY|5388|2530
Taitung||TW|2276|12114
San||ML|1330|-490
Jahānābād|Jahanabad|IN|2521|8499
Lethbridge||CA|4970|-11282
Velikiye Luki||RU|5634|3054
Kashipur||IN|2921|7896
Rialto||US|3411|-11737
West Bromwich||GB|5252|-199
Ghazīpur|Ghazipur|IN|2558|8359
Tanjung Pandan||ID|-273|10763
Ikere-Ekiti||NG|750|523
Hildesheim||DE|5215|995
Kharian||PK|3282|7389
Bendigo||AU|-3676|14428
Rantauprapat||ID|210|9983
Nkayi||CG|-418|1329
Amaravati||IN|1651|8052
Pārsābād|Parsabad|IR|3965|4792
Lahān|Lahan|NP|2672|8648
Liberec||CZ|5077|1506
Nagapattinam||IN|1076|7984
Qurayyat||SA|3133|3734
Buxar||IN|2558|8398
Portmore||JM|1797|-7689
Santa Rosa||AR|-3662|-6429|La Pampa
Palma Soriano||CU|2021|-7599
Pushkino||RU|5599|3783
Khushāb|Khushab|PK|3230|7235
Lafiagi||NG|885|542
Caieiras||BR|-2336|-4674
Xincheng||CN|4171|8293|Xinjiang
Pasrur||PK|3226|7466
Belawan||ID|378|9868
Pano Aqil||PK|2786|6911
Piatra Neamţ|Piatra Neamt|RO|4692|2633
Cabudare||VE|1003|-6926
Erlangen||DE|4959|1101
Tepexpan||MX|1961|-9894
Tivaouane||SN|1495|-1682
Entebbe||UG|6|3248
Davenport||US|4152|-9058
Darnah||LY|3277|2264
Dayrūţ|Dayrut|EG|2756|3081
Edison||US|4052|-7441
Curicó|Curico|CL|-3498|-7124
Kangsŏn|Kangson|KP|3894|12558
La Vega||DO|1922|-7053
Shāhzādpur|Shahzadpur|BD|2418|8960
Tulancingo||MX|2008|-9837
Yono||JP|3588|13963|Saitama
Apatzingán|Apatzingan|MX|1909|-10236
Hillsboro||US|4552|-12299
Mormugao||IN|1539|7381
Seoni||IN|2209|7955
Shabqadar||PK|3422|7155
Sabanalarga||CO|1063|-7492
Jishou||CN|2832|10973
Ngong||KE|-135|3667
Francisco Beltrão|Francisco Beltrao|BR|-2608|-5306
Sebeta||ET|892|3862
Artëm|Artem|RU|4336|13219
Tsuyama||JP|3505|13400
Limerick||IE|5266|-862
Aurangābād|Aurangabad|IN|2475|8437|Bihar
Lampa||CL|-3329|-7088
Sungai Penuh||ID|-206|10139
Ukhta||RU|6357|5369
Japeri||BR|-2264|-4365
Nakhon Si Thammarat||TH|843|9997
Shuifu||CN|2863|10441
Kani||JP|3540|13706
Ōnojō|Onojo|JP|3354|13048
Kot Radha Kishan||PK|3117|7410
Al Jumayl||LY|3285|1206
Maldonado||UY|-3490|-5495
Venlo||NL|5137|617
Mairiporã|Mairipora|BR|-2332|-4659
Novara||IT|4545|862
Shūshtar|Shushtar|IR|3205|4885
Al-Musayab||IQ|3278|4429
Parintins||BR|-263|-5674
Hedong||CN|2392|11578
Hinganghāt|Hinganghat|IN|2055|7884
Zonguldak||TR|4145|3179
Iğdır|Igdir|TR|3992|4404
Kawachi-Nagano||JP|3444|13558
Eastbourne||GB|5077|28
Dhamtari||IN|2071|8155
Delta||CA|4909|-12305
Orsha||BY|5451|3040
Worcester||GB|5219|-222
Las Cruces||US|3231|-10678
Székesfehérvár|Szekesfehervar|HU|4719|1841
Lagarto||BR|-1092|-3765
Bath||GB|5138|-236
Sidi Slimane||MA|3426|-593
Leme||BR|-2219|-4739
Iida||JP|3552|13782
Los Puertos de Altagracia||VE|1071|-7152
South Bend||US|4168|-8625
Kansk||RU|5620|9572
Chilliwack||CA|4917|-12195
Queenstown Estate||SG|129|10380
Argenteuil||FR|4895|225
Khanty-Mansiysk||RU|6100|6903
Isulan||PH|663|12460
Mbaké|Mbake|SN|1479|-1591
Pavlohrad||UA|4853|3587
Burayu||ET|904|3866
Chilakalūrupet|Chilakalurupet|IN|1609|8017
Malappuram||IN|1104|7608
Ébolowa|Ebolowa|CM|290|1115
Dartmouth||CA|4467|-6358
Orihuela||ES|3808|-94
Sangju||KR|3642|12816
Perling||MY|148|10368
Albany||US|4265|-7376|New York
São Cristóvão|Sao Cristovao|BR|-1101|-3721
Medina Estates||GH|567|-16
Chakwal||PK|3293|7285
Ngã Bảy|Nga Bay|VN|981|10582
Gillingham||GB|5139|55
Suruç|Suruc|TR|3698|3843
Huacheng||CN|2407|11561
Ocaña|Ocana|CO|824|-7336
Hồng Ngự|Hong Ngu|VN|1080|10535
Daoukro||CI|706|-396
Tokuyama||JP|3405|13182
Ţimā|Tima|EG|2691|3143
Donghae City||KR|3754|12911
Standerton||ZA|-2693|2924
Kanoya||JP|3138|13085
Mokopane||ZA|-2419|2901
Dikirnis||EG|3109|3159
New Bedford||US|4164|-7093
Lāhījān|Lahijan|IR|3720|5001
Leuven||BE|5088|470
Mezhdurechensk||RU|5369|8806
Bānswāra|Banswara|IN|2354|7444
Jolo||PH|605|12100
Elbasan||AL|4111|2008
Ijok||MY|332|10140
Vista||US|3320|-11724
Davie||US|2606|-8023
Errachidia||MA|3193|-443
Twifu Praso||GH|561|-155
Red Deer||CA|5227|-11380
Solikamsk||RU|5967|5674
El Progreso||HN|1540|-8780
Chirmiri||IN|2319|8235
Barra do Piraí|Barra do Pirai|BR|-2247|-4383
Chikusei||JP|3632|13998
Sungailiat||ID|-185|10612
Arezzo||IT|4346|1188
Calasiao||PH|1601|12036
Glazov||RU|5814|5266
Rosarito||MX|3236|-11705
Kallithéa|Kallithea|GR|3795|2370
Ahar||IR|3848|4707
Juan Díaz|Juan Diaz|PA|904|-7944
Yên Bái|Yen Bai|VN|2172|10491
Grogol||ID|-760|11082
Nāḩiyat al Iskandarīyah|Nahiyat al Iskandariyah|IQ|3289|4435
Puerto Barrios||GT|1573|-8860
Bakwa||CD|413|2740
Itārsi|Itarsi|IN|2261|7776
Votuporanga||BR|-2042|-4997
Si Maha Phot||TH|1397|10151
Hà Tiên|Ha Tien|VN|1038|10449
Masjed Soleymān|Masjed Soleyman|IR|3194|4930
Los Rastrojos||VE|1003|-6924
Vasco da Gama||IN|1540|7382
Torbat-e Jām|Torbat-e Jam|IR|3524|6062
Thākurgaon|Thakurgaon|BD|2603|8847
Barakaldo||ES|4330|-299
Ermelo||ZA|-2653|2998
Klagenfurt am Wörthersee|Klagenfurt am Woerthersee|AT|4662|1431
Linxi||CN|3971|11845|Hebei
Tiébo|Tiebo|SN|1463|-1623
Gangtok||IN|2733|8861
Datia||IN|2567|7846
Sakado||JP|3596|13939
Sakata||JP|3892|13985
Ust’-Ilimsk|Ust'-Ilimsk|RU|5800|10266
Girona||ES|4198|282
Renton||US|4748|-12222
Chust||UZ|4100|7124
Kalmunai||LK|741|8183
Udine||IT|4607|1324
Xinzhai||CN|3640|11862
Phagwāra|Phagwara|IN|3122|7577
Izumisano||JP|3442|13532
Trier||DE|4976|664
Ginowan||JP|2626|12776
Inda Silasē|Inda Silase|ET|1410|3828
Negara||ID|-836|11462
Caçapava|Cacapava|BR|-2310|-4571
Qaşr Bin Ghashīr|Qasr Bin Ghashir|LY|3268|1318
Renala Khurd||PK|3088|7360
Punta Cana||DO|1858|-6840
Roanoke||US|3727|-7994
Yanjia||CN|2983|10700
Kangding||CN|3000|10196
Suifenhe||CN|4440|13115
Airoli||IN|1915|7300
Shahrak-e Pardīsān|Shahrak-e Pardisan|IR|3456|5080
P’yŏngsŏng|P'yongsong|KP|3925|12587
Tājūrā’|Tajura'|LY|3288|1335
Sentul||MY|318|10168
Seri Manjung||MY|420|10067
Bandar Mahkota Cheras||MY|305|10180
Alasia||NG|647|317
Raja Jang||PK|3122|7425
Model Town||PK|3148|7433
Subotica||RS|4610|1967
Nyagatare||RW|-130|3032
Sabt Alalayah||SA|1958|4196
Sakiet ez Zit||TN|3480|1076
al-Yarmūk|al-Yarmuk|SY|3347|3630
Jaramānā|Jaramana|SY|3349|3635
Qincheng||CN|2721|11653
Luckeesarai||IN|2518|8609
Menghuan||CN|2444|9858
Śródmieście|Srodmiescie|PL|5223|2102
Hāgere Hiywet|Hagere Hiywet|ET|898|3785
San Angelo||US|3146|-10044
Kambove||CD|-1087|2660
Bislig||PH|822|12632
Xixiang||CN|3299|10776|Shaanxi
Dipalpur||PK|3067|7365
Kenosha||US|4258|-8782
Nabire||ID|-336|13550
Chanthaburi||TH|1261|10210
Niagara Falls||CA|4310|-7907
Andria||IT|4123|1630
Tucupita||VE|906|-6205
Clinton Township||US|4259|-8292
Shikohābād|Shikohabad|IN|2711|7859
Villa de Cura||VE|1004|-6749
Al Jammālīyah|Al Jammaliyah|EG|3118|3186
San Chaung||MM|1710|9610
Wangkui||CN|4683|12648
Columbia||US|3924|-7684|Maryland
Zelenodolsk||RU|5584|4852
Al Qūşīyah|Al Qusiyah|EG|2744|3082
Dschang||CM|544|1005
Hwasŏng|Hwasong|KP|4126|12949
Myŏnggan-dong|Myonggan-dong|KP|4114|12949
Dhahran||SA|2629|5011
Santiago de Compostela||ES|4288|-855
Roubaix||FR|5069|317
Manbij||SY|3653|3795
Olomouc||CZ|4960|1725
Novoshakhtinsk||RU|4776|3993
Erie||US|4213|-8009|Pennsylvania
Kāsganj|Kasganj|IN|2781|7865
Šiauliai|Siauliai|LT|5593|2332
Hualien City||TW|2398|12160
Meihekou||CN|4253|12568
Kfar Saba||IL|3217|3491
Santander de Quilichao||CO|301|-7648
Xinle||CN|3835|11469
Acharnés|Acharnes|GR|3808|2373
Qubo Saeed Khan||PK|2787|6771
Mafinga||TZ|-830|3529|Iringa
Taman Melawati||MY|321|10175
Minyā al Qamḩ|Minya al Qamh|EG|3052|3135
Bang Rak||TH|1373|10052
Burao||SO|952|4553
Bam||IR|2911|5836
Manavgat||TR|3679|3144
Guercif||MA|3423|-335
Khambhāt|Khambhat|IN|2232|7262
Tourcoing||FR|5072|316
Kandhkot||PK|2825|6918
Saku||JP|3622|13848
Bhola||BD|2269|9064
Talara||PE|-458|-8127
Riberalta||BO|-1101|-6605
Linghe||CN|3636|11908
Siverskodonetsk||UA|4894|3849
Morón|Moron|AR|-3465|-5862
Zárate|Zarate|AR|-3410|-5902
Portsmouth Heights||US|3682|-7637
Kohima||IN|2567|9411
Choma||ZM|-1681|2699
Xingcheng||CN|4062|12072
Paoy Paet||KH|1366|10256
Pandharpur||IN|1768|7533
Kapurthala Town||IN|3138|7538
Itoshima||JP|3354|13018
Burzaco||AR|-3483|-5840
Sarapul||RU|5648|5380
Zwickau||DE|5073|1249
Kontagora||NG|1040|547
Corumbá|Corumba|BR|-1901|-5765
Kaiserslautern||DE|4944|777
Soma||TR|3919|2761
Thimphu||BT|2747|8964
Bocaue||PH|1480|12093
Votkinsk||RU|5705|5399
Caldas Novas||BR|-1774|-4863
Spring Hill||US|2848|-8253|Florida
São Sebastião|Sao Sebastiao|BR|-1590|-4778|Federal District
Słupsk|Slupsk|PL|5446|1703
Ponta Porã|Ponta Pora|BR|-2254|-5573
Renqiu||CN|3871|11610
Mahuva||IN|2109|7177
Cárdenas|Cardenas|CU|2304|-8121
Bridgetown||BB|1311|-5962
Compton||US|3390|-11822
Serov||RU|5960|6059
Habboûch|Habbouch|LB|3341|3548
Phong Điền|Phong GJien|VN|1000|10567|Can Tho City
Xinshi||CN|3105|11314|Hubei
Vĩnh Thạnh|Vinh Thanh|VN|1022|10540
League City||US|2951|-9509
Flint||US|4301|-8369
Silvassa||IN|2027|7300
Al Qaţīf|Al Qatif|SA|2657|5001
Kōnan|Konan|JP|3533|13687|Aichi
Guaíba|Guaiba|BR|-3011|-5132
Balāngīr|Balangir|IN|2070|8349
Lagos de Moreno||MX|2136|-10193
Chengzihe||CN|4534|13100
Thayetmyo||MM|1932|9518
Xishan||CN|2767|11350
Allen||US|3310|-9667
Barika||DZ|3539|537
Aïn Oussera|Ain Oussera|DZ|3545|291
Balashov||RU|5155|4317
Arsi Negele||ET|735|3867
Dukuhturi||ID|-690|10908
Iguatu||BR|-636|-3930
Fasā|Fasa|IR|2894|5365
Saint-Jean-sur-Richelieu||CA|4531|-7326
Nawāda|Nawada|IN|2489|8554
Lugo||ES|4301|-756
Bhilai Charoda||IN|2122|8146
Mīnāb|Minab|IR|2713|5709
Dar‘ā|Dar'a|SY|3262|3610
Shāmli|Shamli|IN|2945|7731
Chitose||JP|4282|14165
Yeyuan||CN|3642|11850
Trelew||AR|-4325|-6531
Zheleznogorsk||RU|5234|3536|Kursk Oblast
Kâhta|Kahta|TR|3779|3862
Valença|Valenca|BR|-1337|-3907|Bahia
Santa Cruz de Yojoa||HN|1498|-8789
Dorchester||US|4230|-7107
Erdenet||MN|4903|10408
Hyesan-dong||KP|4140|12819
Temixco||MX|1885|-9922
Namalombwe||ZM|-1539|2819
Asan||KR|3678|12700
Catarman||PH|1250|12464
Jharsuguda||IN|2186|8401
Gò Công|Go Cong|VN|1037|10667
Guanhu||CN|3443|11800
Itaúna|Itauna|BR|-2008|-4458
Sādatpur Gujran|Sadatpur Gujran|IN|2873|7725
Oulad Teïma|Oulad Teima|MA|3039|-921
Jiudian||CN|3699|12020
Gambēla|Gambela|ET|825|3458
Chalisgaon||IN|2046|7502
Rochdale||GB|5362|-216
Aguachica||CO|831|-7362
Jérémie|Jeremie|HT|1865|-7412
Xinxing||CN|3478|10532|Gansu
Parand||IR|3547|5098
Rio Largo||BR|-948|-3585
Pyinmana||MM|1974|9621
Villupuram||IN|1194|7949
Amalner||IN|2104|7506
Kuje||NG|888|723
Luján|Lujan|AR|-3457|-5911
Swabi||PK|3412|7247
Deventer||NL|5226|616
Villa Alemana||CL|-3305|-7137
Brikama||GM|1327|-1665
Bayeux||BR|-712|-3493
Tellicherry||IN|1175|7549
Naxçıvan|Naxcivan|AZ|3921|4541
Zhukovsky||RU|5560|3812
Kameoka||JP|3500|13558
Mission Viejo||US|3360|-11767
Pará de Minas|Para de Minas|BR|-1986|-4461
Cesena||IT|4414|1224
Manjeri||IN|1112|7612
Munakata||JP|3380|13056
Messaad||DZ|3415|350
Escalante||PH|1084|12350
Molenbeek-Saint-Jean||BE|5085|431
Fangshan||CN|3969|11600
Chimaltenango||GT|1466|-9082
Magway||MM|2015|9493
Tumbes||PE|-356|-8044
Dijkot||PK|3122|7300
Kars||TR|4060|4309
Quvasoy||UZ|4030|7198
Beshariq||UZ|4044|7061
Bekobod||UZ|4022|6927
Jinniu||CN|2580|10057
Caotun||TW|2398|12069
Ariquemes||BR|-991|-6304
Vacaville||US|3836|-12199
Grand-Bassam||CI|521|-374
Binga||CD|237|2050
Yasuj||IR|3067|5159
Villa Mercedes||AR|-3368|-6546
Ben Guerir||MA|3224|-795
Wabu||KR|3759|12722
Ventura||US|3428|-11929
Khurarianwala||PK|3150|7327
Houzhen||CN|3699|11897
Dogonbadan||IR|3036|5080
Sumber||ID|-676|10848
Highlands Ranch||US|3955|-10497
Lawton||US|3461|-9839
Azimpur||BD|2373|9039
Schwerin||DE|5363|1141
Beaverton||US|4549|-12280
Jaworzno||PL|5021|1927
Zhudong||TW|2473|12109
Gongguan||CN|2180|10960
Pouytenga||BF|1225|-43
Estelí|Esteli|NI|1309|-8636
Soligorsk||BY|5279|2754
Nghĩa Đô|Nghia GJo|VN|2105|10580
Monkayo||PH|782|12605
South Gate||US|3395|-11821|California
Jounieh||LB|3398|3562
Caloundra||AU|-2680|15312
Ceyhan||TR|3702|3582
Shibata||JP|3795|13933
Stellenbosch||ZA|-3393|1887
Bārmer|Barmer|IN|2575|7139
Maribor||SI|4656|1565
Portsmouth||US|3684|-7630|Virginia
Muroran||JP|4232|14099
Gütersloh|Guetersloh|DE|5191|838
Limpio||PY|-2517|-5749
Saint-Denis||FR|4894|235
Khōst|Khost|AF|3334|6992
Sparks||US|3953|-11975
Erechim||BR|-2763|-5228
Cáceres|Caceres|ES|3948|-637
Nanxi||CN|2884|10498
General Trias||PH|1439|12088
Pūth Kalān|Puth Kalan|IN|2871|7708
Japekrom||GH|758|-279
Ramenskoye||RU|5556|3824
Ouislane||MA|3391|-549
Hemel Hempstead||GB|5175|-45
Kuniyamuttūr|Kuniyamuttur|IN|1096|7695
Bang Na||TH|1367|10064
Sardārshahr|Sardarshahr|IN|2844|7449
Sānand|Sanand|IN|2299|7238
Sāhibganj|Sahibganj|IN|2524|8763|Jharkhand
Ash-Shaykh Zāyid|Ash-Shaykh Zayid|EG|3002|3100
Tema New Town||GH|565|3
Lubu||CN|2317|11228
Jastrzębie Zdrój|Jastrzebie Zdroj|PL|4996|1857
Río Gallegos|Rio Gallegos|AR|-5163|-6925
Shimada||JP|3482|13818|Shizuoka
Jinsha||CN|3209|12107
Ciudad Río Bravo|Ciudad Rio Bravo|MX|2599|-9809
Ŭnch’ŏn-ŭp|Unch'on-up|KP|3857|12543
Paramagudi||IN|955|7859
Shkodër|Shkoder|AL|4207|1951
Zerakpur||IN|3066|7682
Las Rozas de Madrid||ES|4049|-387
Yuma||US|3273|-11462
Paranavaí|Paranavai|BR|-2307|-5247
Ducheng||CN|2324|11153
Cipolletti||AR|-3893|-6799
Kamisu||JP|3590|14067
Burdur||TR|3772|3029
Shenjiamen||CN|2996|12230
Ōmura|Omura|JP|3292|12995
San Carlos de Bariloche||AR|-4115|-7131
Inhambane||MZ|-2386|3538
Novopolotsk||BY|5553|2859
Tiruchengode||IN|1138|7789
Amozoc de Mota||MX|1905|-9804
Brockton||US|4208|-7102
Owendo||GA|29|950
Mons||BE|5045|395
Hương Thủy|Huong Thuy|VN|1642|10764
Yotsukaidō|Yotsukaido|JP|3565|14017
Boli||CN|4575|13058
Gafsa||TN|3442|878
Xiaoshan||CN|3017|12026
Saint-Michel de l'Atalaye||HT|1937|-7233
Xingguo||CN|3486|10567
Pagoh||MY|215|10277
San Fernando||ES|3648|-620
Dearborn||US|4232|-8318
Federal Way||US|4732|-12231
Closepet||IN|1272|7728
Emmiganūr|Emmiganur|IN|1577|7748
Labuan||MY|528|11525
Lindi||TZ|-1000|3972
Lee's Summit||US|3891|-9438
Daanbantayan||PH|1125|12401
Vaniyambadi||IN|1268|7862
Delft||NL|5201|436
Kovilpatti||IN|917|7787
Asheville||US|3560|-8255
Ushirombo||TZ|-349|3196
Aqaba||JO|2953|3501
Catumbela||AO|-1243|1355
Frederiksberg||DK|5568|1253
Kutloanong||ZA|-2783|2675
Biu||NG|1061|1219
Olupona||NG|760|419
Romford||GB|5158|19
Vostochnoe Degunino||RU|5588|3756
Rawad||TN|3689|1019
Cereté|Cerete|CO|888|-7579
Roquetas de Mar||ES|3676|-261
Spokane Valley||US|4767|-11724
Kanuma||JP|3655|13973
As Salamīyah|As Salamiyah|SY|3501|3705
Parli Vaijnāth|Parli Vaijnath|IN|1885|7653
Bình Minh|Binh Minh|VN|1007|10582
Alkmaar||NL|5263|475
Tiko||CM|408|936
Wuchang||CN|4493|12716
Djougou||BJ|971|167
Aracruz||BR|-1982|-4027
Leskovac||RS|4300|2195
Behshahr||IR|3669|5355
Hanamaki||JP|3938|14112
Tiflet||MA|3389|-631
Bibā|Biba|EG|2892|3099
Sanjō|Sanjo|JP|3762|13895
Nemby||PY|-2539|-5754
Livonia||US|4237|-8335
Al Qurayn||EG|3062|3174
Mainpuri||IN|2723|7903
Khāmgaon|Khamgaon|IN|2071|7657
Roswell||US|3402|-8436|Georgia
Aksum||ET|1412|3872
Makrāna|Makrana|IN|2704|7472
Yonezawa||JP|3791|14012
São João del Rei|Sao Joao del Rei|BR|-2114|-4426
Orem||US|4030|-11169
Allinagaram||IN|1003|7748
Dunhou||CN|2705|11490
Bayan Hot||CN|3884|10567
Ximeicun||CN|2499|11839
Azumino||JP|3629|13789
Daxi||TW|2488|12129
Novyy Urengoy||RU|6608|7663
Boryeong||KR|3635|12660
Lod||IL|3195|3489
Yilan||TW|2476|12175
Awsīm|Awsim|EG|3012|3114
Gjakovë|Gjakove|XK|4238|2043
Ruwa||ZW|-1789|3124
Sông Cầu|Song Cau|VN|1346|10922
Pendang||MY|600|10048
Paracatu||BR|-1722|-4687
Fall River||US|4170|-7116
Cacém|Cacem|PT|3877|-930
Gudiyatham||IN|1295|7887
Zhongduo||CN|2885|10876
Hayes||GB|5152|-42|England
Ashiya||JP|3473|13530
Dhār|Dhar|IN|2259|7530
Lawrence||US|3897|-9524|Kansas
Gambat||PK|2735|6852
Novoural’sk|Novoural'sk|RU|5725|6009
The Woodlands||US|3016|-9549
Zheleznogorsk||RU|5625|9353|Krasnoyarsk Krai
Bandar Kinrara||MY|305|10164
Fangcheng||CN|3326|11300
West Albany||US|4268|-7378
Khương Đình|Khuong GJinh|VN|2098|10582
Norrköping|Norrkoeping|SE|5859|1618
Bohicon||BJ|718|207
Daotian||CN|3683|11890
Yakima||US|4660|-12051
Yunnanyi||CN|2542|10069
Shuangliao||CN|4351|12350
Mogi Mirim||BR|-2243|-4696
Lajeado||BR|-2947|-5196
García|Garcia|MX|2580|-10059
Quincy||US|4225|-7100|Massachusetts
Aflou||DZ|3411|210
Yala||TH|654|10128
Dipolog||PH|857|12333
Al-Qāsim|Al-Qasim|IQ|3230|4468
Baraut||IN|2910|7726
Zhaoyuan||CN|4552|12508|Heilongjiang
Michurinsk||RU|5291|4048
Kuala Nerus||MY|537|10302
Kribi||CM|294|991
Guadalajara||ES|4063|-316
Düren|Dueren|DE|5080|649
České Budějovice|Ceske Budejovice|CZ|4897|1447
Fuwwah||EG|3120|3055
Yashio||JP|3582|13984
Lysychansk||UA|4891|3842
Monastir||TN|3578|1083
Harlow||GB|5178|11
Dalai||CN|4550|12430
Hesperia||US|3443|-11730
Lere||NG|1039|857
La Spezia||IT|4410|982
Carson||US|3383|-11828
Barletta||IT|4131|1628
Modi‘in Makkabbim Re‘ut|Modi'in Makkabbim Re'ut|IL|3189|3502
Polatlı|Polatli|TR|3958|3214
Tangwu||CN|3645|11886
Boca Raton||US|2636|-8008
Jiayue||CN|3602|11918
Santa Monica||US|3402|-11849
Kalibo||PH|1171|12236
Rubio||VE|770|-7236
Praga Północ|Praga Polnoc|PL|5225|2103
Kalyani||IN|2298|8843
Changping||CN|4022|11623
Inagi||JP|3563|13950
Râmnicu Vâlcea|Ramnicu Valcea|RO|4510|2437
Ōbu|Obu|JP|3502|13695
Galle||LK|605|8021
Stilfontein||ZA|-2684|2677
Doddaballapura||IN|1329|7754
Heerlen||NL|5088|598
Ozamiz City||PH|815|12384
Lorca||ES|3767|-170
Itajubá|Itajuba|BR|-2243|-4545
Qonce||ZA|-3288|2739
Jinja||UG|44|3320
Nouméa|Noumea|NC|-2227|16645
Kitakami||JP|3928|14112
Heho||MM|2072|9682
Kalaw||MM|2063|9656
Wonosobo||ID|-736|10990
La Marsa||TN|3688|1032
Kineshma||RU|5744|4213
Negage||AO|-776|1527
Bafra||TR|4157|3590
Chīrāla|Chirala|IN|1582|8035
Wukari||NG|787|978
Krasnogorsk||RU|5582|3733
San Marcos||US|3314|-11717|California
Pushkin||RU|5971|3040
Hastings||GB|5086|58
Moa||CU|2066|-7495
Lianzhou||CN|2478|11237
Sunyani||GH|734|-233
Malacatán|Malacatan|GT|1491|-9206
Avaré|Avare|BR|-2310|-4893
Magadan||RU|5956|15080
Beni Mered||DZ|3652|286
Igbo-Ora||NG|743|329
Cajamar||BR|-2336|-4688
High Peak||GB|5337|-185
Akot||IN|2110|7706
Kaizuka||JP|3445|13535
Palimanan||ID|-671|10843
Fatehpur||IN|2799|7496|Rajasthan
Patos||BR|-702|-3728
Yingqiu||CN|3653|11899
Plantation||US|2613|-8023
Grudziądz|Grudziadz|PL|5348|1875
Gharroli||IN|2862|7733
Njombe||TZ|-935|3477
Semenyih||MY|295|10184
Maizuru||JP|3545|13533
Selong||ID|-865|11653
Concepción|Concepcion|VE|1041|-7169
Lynn||US|4247|-7095
Villa María|Villa Maria|AR|-3241|-6324
Ratchaburi||TH|1354|9982
Pamekasan||ID|-716|11347
Gravatá|Gravata|BR|-820|-3556
Sendai||JP|3182|13030|Kagoshima
Esslingen||DE|4874|930
Darlington||GB|5452|-155
Muğla|Mugla|TR|3722|2837
Bang Phlat||TH|1379|10050
Tübingen|Tuebingen|DE|4852|905
Pandeglang||ID|-631|10611
Miami Beach||US|2579|-8013
Rajpura||IN|3048|7659
Lucas do Rio Verde||BR|-1307|-5591
Sibolga||ID|174|9878
Serra Talhada||BR|-799|-3830
Sakai||JP|3615|13619|Fukui
Arden-Arcade||US|3860|-12138
Pariaman||ID|-62|10012
Kudus||ID|-680|11084
Rohri||PK|2769|6890
Westminster||US|3376|-11801|California
Alessandria||IT|4491|861
Longonjo||AO|-1291|1525
Longmont||US|4017|-10510
Hohoe||GH|715|47
Delmas||ZA|-2615|2868
Nasinu||FJ|-1807|17851
Duitama||CO|582|-7303
Muan||KR|3499|12648
Danjiangkou||CN|3254|11151
Kot Kapūra|Kot Kapura|IN|3058|7483
Tepatitlán de Morelos|Tepatitlan de Morelos|MX|2082|-10276
Bai’anba|Bai'anba|CN|3076|10844
Kabirwala||PK|3040|7186
Erciş|Ercis|TR|3903|4336
Bugulma||RU|5454|5280
El Shorouk||EG|3014|3162
Sassari||IT|4073|856
Kilosa||TZ|-683|3698
Manhuaçu|Manhuacu|BR|-2026|-4203
Caringin||ID|-671|10682
Bhandāra|Bhandara|IN|2117|7965
Santa Barbara||US|3442|-11970
Ubatuba||BR|-2343|-4507
Iserlohn||DE|5138|770
Witten||DE|5144|735
Nisshin||JP|3514|13705
Higashi-Matsuyama||JP|3603|13942
Cuamba||MZ|-1480|3654
Stevenage||GB|5190|-20
São João da Boa Vista|Sao Joao da Boa Vista|BR|-2197|-4680
Pickering||CA|4390|-7913
Cidade Ocidental||BR|-1611|-4793
Zhongshu||CN|2452|10377
Türkmenbaşy|Tuerkmenbasy|TM|4002|5296
Southport||GB|5365|-301
Huazhou||CN|2163|11058
Phú Thọ|Phu Tho|VN|2140|10522
Ratingen||DE|5130|685
Porto Amboim||AO|-1073|1377
Soran||IQ|3666|4454
Redding||US|4059|-12239
Xingren||CN|2543|10523
Cárdenas|Cardenas|MX|1800|-9338|Tabasco
Grahamstown||ZA|-3330|2653
Banga||PH|642|12478|Soccsksargen
Longquan||CN|2467|10216
Kalamariá|Kalamaria|GR|4058|2295
Yatou||CN|3716|12244
Tanfang||CN|3670|11867
Patrocínio|Patrocinio|BR|-1894|-4699
Surallah||PH|638|12475
Lodja||CD|-352|2360
Tartu||EE|5838|2673
Sablayan||PH|1283|12077
Molārband|Molarband|IN|2850|7731
Pergamino||AR|-3389|-6057
Marl||DE|5166|709
Bagaha||IN|2453|8506|Bihar
Macon||US|3284|-8363
Bạch Mai|Bach Mai|VN|2098|10583
Jirapa||GH|1054|-270
Rayachoti||IN|1406|7875
Arujá|Aruja|BR|-2340|-4632
Al Minshāh|Al Minshah|EG|2648|3180
Daisen||JP|3944|14049
Nakonde||ZM|-934|3274
Bethlehem||ZA|-2823|2831
Niğde|Nigde|TR|3797|3468
Newmarket||CA|4405|-7947
Lünen|Luenen|DE|5162|753
Meshgīn Shahr|Meshgin Shahr|IR|3840|4768
Launceston||AU|-4144|14713
Ga-Rankuwa||ZA|-2562|2799
Gaoyou||CN|3279|11944
Kunjah||PK|3253|7397
Lüleburgaz|Lueleburgaz|TR|4140|2736
Myitkyina||MM|2538|9740
Lqoliaa||MA|3030|-947
Yulinshi||CN|3829|10974
Chauk||MM|2090|9482
Al Badrashayn||EG|2985|3127
Thakhèk|Thakhek|LA|1741|10483
Chinhoyi||ZW|-1737|3020
Namyangju||KR|3764|12721
‘Amrān|'Amran|YE|1566|4394
Imizu||JP|3677|13713
Meridian||US|4361|-11639|Idaho
San Leandro||US|3772|-12216
Kishorganj||BD|2444|9078
Caratinga||BR|-1979|-4214
Mtwapa||KE|-394|3975
Emure-Ekiti||NG|744|546
Hanting||CN|3677|11921
Kattaqo’rg’on Shahri|Kattaqo'rg'on Shahri|UZ|3991|6627
Greenville||US|3561|-7737|North Carolina
Hradec Králové|Hradec Kralove|CZ|5021|1583
Tongren||CN|2772|10919|Guizhou
Saquarema||BR|-2290|-4247
Körfez|Koerfez|TR|4077|2978
Mihara||JP|3440|13308
Çankırı|Cankiri|TR|4060|3362
Eslāmābād-e Gharb|Eslamabad-e Gharb|IR|3411|4653
Chester||GB|5319|-289
Moḩammadīyeh|Mohammadiyeh|IR|3622|5018
Retalhuleu||GT|1454|-9168
Araripina||BR|-758|-4050
Nanaimo||CA|4917|-12394
Ziway||ET|793|3872
Palmerston North||NZ|-4036|17561
Kuznetsk||RU|5312|4660
Tual||ID|-563|13275
Montelíbano|Montelibano|CO|798|-7542
Xihe||CN|3169|11347
Guliston||UZ|4050|6878
San Juan Bautista||VE|1101|-6394
Ústí nad Labem|Usti nad Labem|CZ|5066|1403
Cubal||AO|-1304|1425
Kadayanallur||IN|907|7734
Phra Khanong||TH|1370|10060
Valparai||IN|1033|7695
Masvingo||ZW|-2006|3083
Abū Qurqāş|Abu Qurqas|EG|2793|3084
Duobao||CN|3067|11269
Kirovo-Chepetsk||RU|5855|5003
Berdsk||RU|5475|8310
Bougouni||ML|1142|-748
Bela Bela||ZA|-2488|2828
Pleven||BG|4342|2462
Reconquista||AR|-2915|-5965
Huddinge||SE|5924|1798
Pollachi||IN|1066|7701
Daharki||PK|2805|6970
Prosperidad||PH|858|12590
El Khroub||DZ|3626|669
Alabel||PH|610|12529
Wajir||KE|175|4006
Marudi||MY|418|11432
New Plymouth||NZ|-3907|17408
Kāvali|Kavali|IN|1492|7999
Edmond||US|3565|-9748
Wembley||GB|5155|-30
Airdrie||CA|5130|-11404
San Vicente||AR|-3502|-5842|Buenos Aires
Botoşani|Botosani|RO|4775|2667
Cela||AO|-1142|1512
Cafunfo||AO|-877|1800
Quissecula||AO|-1139|1509
Kanata||CA|4530|-7592
Roha||IN|1844|7312
Alvand||IR|3619|5006
Luomen||CN|3475|10502
Fort-de-France||MQ|1460|-6107
Ancona||IT|4361|1351
Isieke||NG|638|804
Huaidian||CN|3343|11503
Mancherial||IN|1887|7943
Dinga||PK|3264|7372
Kwail-ŭp|Kwail-up|KP|3845|12502
Mogok||MM|2292|9651
Nampa||US|4354|-11656
Saphan Sung||TH|1377|10068
Point Pedro||LK|982|8023
Butajīra|Butajira|ET|812|3837
Avignon||FR|4395|481
Gatchina||RU|5958|3013
Baisha||CN|2172|10968|Guangxi
Grays||GB|5148|33
Msaken||TN|3573|1058
Itapeva||BR|-2398|-4888
Olavarría|Olavarria|AR|-3689|-6032
Masasi||TZ|-1072|3880
Lillestrøm|Lillestrom|NO|5996|1105
Cáceres|Caceres|BR|-1607|-5768
Calauan||PH|1415|12132
Avaniyāpuram|Avaniyapuram|IN|988|7811
Modiin Ilit||IL|3193|3504
Nyaunglebin||MM|1795|9672
Trenton||US|4022|-7474|New Jersey
Kōka|Koka|JP|3498|13616
Sangyoung||MM|1681|9613
Miaohang||CN|3132|12144
Maitland||AU|-3273|15156
Murādnagar|Muradnagar|IN|2878|7750
Tuggeranong||AU|-3542|14907
Ankleshwar||IN|2163|7299
Fujin||CN|4725|13203
Yoff||SN|1475|-1749
Kadiri||IN|1411|7816
Granada||NI|1193|-8595
Níkaia|Nikaia|GR|3797|2365
Katwa||CD|9|2931
Mulongo||CD|-783|2700
Marseille 13||FR|4332|541
Lankaran||AZ|3875|4885
Huaicheng||CN|2392|11218
Shahdol||IN|2329|8136
Shrirampur||IN|1962|7466|Maharashtra
Kwangyang||KR|3498|12759
Alīgūdarz|Aligudarz|IR|3340|4969
Ŭndŏk|Undok|KP|4252|13033
Houmt Souk||TN|3388|1086
Miragoâne|Miragoane|HT|1845|-7309
Gießen|Giessen|DE|5059|868
Polangui||PH|1329|12349
Hongseong||KR|3660|12666
Mahobā|Mahoba|IN|2529|7988
Guidonia Montecelio||IT|4199|1272
Micheng||CN|2534|10049
Lorena||BR|-2273|-4512
Mudon||MM|1626|9772
Lucheng||CN|3123|11728
Hede||CN|3377|12026
Kūhdasht|Kuhdasht|IR|3353|4761
Chengxiang||CN|3140|10957
Cruzeiro do Sul||BR|-763|-7268
Biyalā|Biyala|EG|3117|3122
Harrogate||GB|5399|-154
Banjar||ID|-819|11497|Bali
Bibir Hat||BD|2268|9179
Sambava||MG|-1427|5017
Gantang||CN|2744|11197|Hunan
Nusaybin||TR|3707|4121
Cicurug||ID|-678|10678
Nandajie||CN|2934|10589
Lengshuitan||CN|2641|11160
Kartasura||ID|-755|11074
Calabanga||PH|1371|12321
Shwebo||MM|2257|9570
Iga||JP|3476|13613
Talavera de la Reina||ES|3996|-483
Hartlepool||GB|5469|-121
Ereğli|Eregli|TR|4128|3142|Zonguldak Province
Fusagasugá|Fusagasuga|CO|434|-7436
Mangaldan||PH|1607|12040
Newton||US|4234|-7121|Massachusetts
Nuneaton||GB|5252|-147
Toms River||US|3995|-7420
Rāmgarh|Ramgarh|IN|2363|8552|Jharkhand
Habiganj||BD|2438|9141
Wangqing||CN|4331|12976
Rafaela||AR|-3125|-6149
Carmel||US|3998|-8612
Xiazhuang||CN|3645|11984|Shandong
Contai||IN|2178|8775
Khan Na Yao||TH|1383|10068
Hanau am Main||DE|5013|891
Montero||BO|-1734|-6325
Sangrūr|Sangrur|IN|3025|7584
Chosica||PE|-1194|-7671
Val Dor||MY|525|10049
Alaghsas||NE|1702|802
Thul||PK|2824|6878
Gengqing||CN|3182|9858
Pardubice||CZ|5004|1578
Linjiacun||CN|3599|11965
Zhoujiaba||CN|3084|10837
Barra do Corda||BR|-551|-4524
Norwalk||US|4112|-7341|Connecticut
Waukegan||US|4236|-8784
Deltona||US|2890|-8126
Takayama||JP|3613|13725
Berisso||AR|-3487|-5788
Honghe||CN|3640|11892
Hawthorne||US|3392|-11835|California
Montepuez||MZ|-1313|3900
Nirmal||IN|1910|7834
Fūlād Shahr|Fulad Shahr|IR|3249|5140
Al Bahah||SA|2001|4147
Fukuroi||JP|3475|13792
Bhimdatta||NP|2896|8018
Klangenan||ID|-671|10844
El Puerto de Santa María|El Puerto de Santa Maria|ES|3659|-623
Mobara||JP|3543|14030
Ben Arous||TN|3675|1022
Quixadá|Quixada|BR|-497|-3902
Ciénaga|Cienaga|CO|1101|-7425
Le Kram||TN|3684|1032
Hastings||NZ|-3964|17685
Heroica Ciudad de Juchitán de Zaragoza|Heroica Ciudad de Juchitan de Zaragoza|MX|1643|-9502
Ifo||NG|681|320
Laem Chabang||TH|1309|10088
Baixi||CN|2870|10455
Fort Smith||US|3539|-9440
Deoband||IN|2970|7768
North Vancouver||CA|4932|-12307
Suffolk||US|3673|-7658
Sugar Land||US|2962|-9563
Livermore||US|3768|-12177
Lidu||CN|2974|10729
Kozan||TR|3746|3582
Neyyāttinkara|Neyyattinkara|IN|840|7709
Tāndā|Tanda|IN|2655|8266|Uttar Pradesh
Bais||PH|959|12312
Mogoditshane||BW|-2463|2587
Nowshera Kalan||PK|3402|7197
Taikkyi||MM|1731|9596
Sarov||RU|5495|4332
Arayat||PH|1515|12077
Nashua||US|4277|-7147
Yuzhou||CN|3415|11347
Qorveh||IR|3517|4781
Samannūd|Samannud|EG|3096|3124
Yingge||TW|2496|12135
Wakiso||UG|40|3246
Idiofa||CD|-497|1959
Gusong||CN|2831|10524
Kolar||IN|2316|7742|Madhya Pradesh
Yozgat||TR|3982|3480
Al-Tabqa||SY|3584|3855
Reading||US|4034|-7593|Pennsylvania
Jhumri Telaiya||IN|2443|8553
Redditch||GB|5231|-195
Surigao||PH|979|12550
Balkanabat||TM|3951|5437
Yeysk||RU|4669|3828
Tagaytay||PH|1410|12093
Ŏrang|Orang|KP|4145|12966
Arecibo||PR|1847|-6672
Hanchuan||CN|3065|11377
Aruppukkottai||IN|951|7810
Takasago||JP|3476|13479
Maumere||ID|-862|12221
Buzuluk||RU|5278|5226
Dapitan||PH|866|12342
Concord||US|3541|-8058|North Carolina
Farīdkot|Faridkot|IN|3067|7476
Tiefu||CN|3453|11803
Maco||PH|736|12586
San Antonio||CL|-3359|-7161
Velbert||DE|5134|704
Kadugli||SD|1101|2972
Qiongshan||CN|2001|11035
Madgaon||IN|1528|7396
Gitarama||RW|-207|2976
Ludwigsburg||DE|4890|919
Deqing||CN|3054|11996
Gurupi||BR|-1173|-4907
Indio||US|3372|-11622
Rio Rancho||US|3523|-10666
Enchanted Hills||US|3534|-10659
Taroudant||MA|3047|-888
Junín|Junin|AR|-3459|-6095
Santa Fe||US|3569|-10594
Sandy||US|4059|-11188
Xujiang||CN|2684|11632
Settsu||JP|3478|13560
Wonosari||ID|-797|11060
Whittier||US|3398|-11803
Velampālaiyam|Velampalaiyam|IN|1114|7731
Thượng Cát|Thuong Cat|VN|2109|10573
Ben Gardane||TN|3314|1122
Bantayan||PH|1117|12372
Midrand||ZA|-2598|2812
Maghnia||DZ|3485|-173
Jamūī|Jamui|IN|2493|8623
Qaraçuxur|Qaracuxur|AZ|4040|4997
Maladziečna|Maladziecna|BY|5432|2685
Glyfáda|Glyfada|GR|3786|2376
Igede-Ekiti||NG|767|513
Kirkland||US|4768|-12221
Ende||ID|-884|12166
Mishan||CN|4555|13188
Lund||SE|5571|1319
Nenjiang||CN|4917|12522
Sefrou||MA|3383|-483
Anjār|Anjar|IN|2311|7003
Menifee||US|3373|-11715
Cornellà de Llobregat|Cornella de Llobregat|ES|4135|208
Fulham||GB|5148|-20
Paralakhemundi||IN|1878|8410
Houndé|Hounde|BF|1150|-352
Brindisi||IT|4063|1794
Newport Beach||US|3362|-11793
Tracy||US|3774|-12143
Ad Douiem||SD|1400|3231
Citrus Heights||US|3871|-12128
Norton||ZW|-1788|3070
Bend||US|4406|-12132
Lerik||AZ|3877|4841
Gubkin||RU|5128|3754
Vavoua||CI|738|-648
Effium||NG|663|806
Jharia||IN|2374|8641
Hacienda Santa Fe||MX|2052|-10338
Kongolo||CD|-539|2700
Ban Mai||TH|720|10055
Sơn Trà|Son Tra|VN|1606|10823
Menglang||CN|2256|9991
San Ramón de la Nueva Orán|San Ramon de la Nueva Oran|AR|-2314|-6432
Ad Dawādimī|Ad Dawadimi|SA|2451|4439
Campana||AR|-3416|-5896
Montréal-Nord|Montreal-Nord|CA|4560|-7363
Louis Trichardt||ZA|-2304|2990
Kāraikāl|Karaikal|IN|1092|7983
Canton||US|4231|-8348|Michigan
Caguas||PR|1823|-6605
Kāmthi|Kamthi|IN|2122|7920
Lehigh Acres||US|2663|-8162
Hānsi|Hansi|IN|2910|7596
Greenburgh||US|4103|-7384
Kasoa||GH|553|-42
Shizilu||CN|3517|11883
Asnières-sur-Seine|Asnieres-sur-Seine|FR|4892|228
Batticaloa||LK|771|8169
Nanterre||FR|4889|221
Gbawe||GH|558|-31
Tumaco||CO|179|-7879
Chaykovskiy||RU|5676|5411
Rat Burana||TH|1368|10051
Atlixco||MX|1891|-9844
Brno střed|Brno stred|CZ|4919|1661
Ixelles||BE|5083|437
Mayiladuthurai||IN|1110|7966
Jiangshan||CN|3668|12053
Hualpén|Hualpen|CL|-3679|-7310
Paraiso||MX|1840|-9321
Vĩnh Tuy|Vinh Tuy|VN|2100|10588
Gotemba||JP|3532|13894
Abū an Numrus|Abu an Numrus|EG|2995|3120
Bojonegoro||ID|-715|11188
Zhaogezhuang||CN|3977|11841
Toledo||ES|3986|-402
Al Farwānīyah|Al Farwaniyah|KW|2928|4796
Anakapalle||IN|1769|8300
Victorias||PH|1090|12307
Hamakita||JP|3480|13778
Tulcán|Tulcan|EC|81|-7772
Idanre||NG|711|512
Apartadó|Apartado|CO|788|-7663
Bloomington||US|4484|-9330|Minnesota
Anlong||CN|2510|10552
Tagbilaran City||PH|966|12385
Puli||TW|2397|12097
Navegantes||BR|-2690|-4865
Germantown||US|3917|-7727|Maryland
Kitanagoya||JP|3525|13688
Le Sud-Ouest||CA|4547|-7359
Gyōda|Gyoda|JP|3614|13946
Clifton||US|4086|-7416|New Jersey
Nitra||SK|4831|1808
Miaoli||TW|2456|12082
Qamdo||CN|3113|9718
Cái Răng|Cai Rang|VN|1000|10575
Kampung Manjoi||MY|462|10107
Dunkirk||FR|5103|238
Bangkalan||ID|-705|11274
Chigorodó|Chigorodo|CO|767|-7668
Kasihan||ID|-783|11033
Viacha||BO|-1665|-6830
Maduravoyal||IN|1307|8016
Ibshawāy|Ibshaway|EG|2936|3068
Kashiwazaki||JP|3737|13855
Sārni|Sarni|IN|2210|7817
Grimsby||GB|5357|-8
Nanfeng||CN|2373|11180|Guangdong
Ama||JP|3518|13680
Cannock||GB|5269|-203
Duluth||US|4678|-9211|Minnesota
Moncton||CA|4609|-6480
Rutoma||UG|-57|3038
Champaign||US|4012|-8824
Volos||GR|3937|2295
Samch’ŏn|Samch'on|KP|3836|12533
Gbarnga||LR|700|-947
Potiskum||NG|1171|1108
Tajrīsh|Tajrish|IR|3580|5143
Novi Pazar||RS|4314|2051
Melilla||ES|3529|-294
Poitiers||FR|4658|34
Dausa||IN|2689|7634
Kepong||MY|321|10164
Keffi||NG|885|787
Coari||BR|-408|-6314
Galway||IE|5327|-905
Usol’ye-Sibirskoye|Usol'ye-Sibirskoye|RU|5275|10365
Bukit Timah||SG|133|10379
Cacoal||BR|-1144|-6145
Panevėžys|Panevezys|LT|5573|2436
Zhonggulou||CN|3082|10838
Parādīp Garh|Paradip Garh|IN|2032|8661
Heidelberg||ZA|-2650|2836
Flensburg||DE|5479|944
Longnan||CN|3340|10492
Peterborough||CA|4430|-7832
Ryūgasaki|Ryugasaki|JP|3590|14018
Treviso||IT|4567|1224
Helong||CN|4254|12900
Tecomán|Tecoman|MX|1892|-10388
Peñaflor|Penaflor|CL|-3361|-7088
Obruchevo||RU|5566|3752
Adwa||ET|1416|3890
Esmeraldas||BR|-1976|-4431
Chino||US|3401|-11769
Arauca||CO|708|-7076
El Bayadh||DZ|3368|102
Mukachevo||UA|4844|2272
Krasnaya Glinka||RU|5374|5294
Redenção|Redencao|BR|-803|-5003|Pará
Yokote||JP|3932|14055
Alhambra||US|3410|-11813
Bangil||ID|-760|11282
Định Công|GJinh Cong|VN|2098|10583
Nanding||CN|3675|11806
Birni N Konni||NE|1380|525
Moriyama||JP|3507|13598
Ogden||US|4122|-11197
Sóc Sơn|Soc Son|VN|2126|10585
Lakang||MM|2466|9719
Versailles||FR|4880|213
Guozhen||CN|3437|10736
Sandnes||NO|5885|574
Khalifah A City||AE|2443|5460
Tārūt|Tarut|SA|2657|5004
Los Reyes Acaquilpan||MX|1936|-9898
Maun||BW|-1998|2342
Torre del Greco||IT|4079|1437
Al Marj||LY|3249|2083
Lido di Ostia||IT|4173|1228
Redwood City||US|3749|-12224
Sekimachi||JP|3548|13692
Dengzhou||CN|3781|12076|Shandong
Bonāb|Bonab|IR|3734|4606
Mehestan||IR|3599|5075
Yegor’yevsk|Yegor'yevsk|RU|5538|3904
Goiana||BR|-756|-3500
Courbevoie||FR|4890|226
Bellingham||US|4876|-12249
Qufu||CN|3560|11699
Essaouira||MA|3151|-977
Makeni||SL|889|-1204
Iwamizawa||JP|4320|14176
Hingoli||IN|1971|7714
Gia Nghĩa|Gia Nghia|VN|1200|10769
Muñoz|Munoz|PH|1572|12090
Monte Chingolo||AR|-3473|-5835
O'Fallon||US|3881|-9070|Missouri
Puerto Maldonado||PE|-1259|-6920
Santa Inês|Santa Ines|BR|-367|-4538
Mohammed Bin Zayed City||AE|2435|5455
Sintang||ID|7|11150
Rukban||JO|3331|3870
Damansara Damai||MY|320|10159
Vwawa||TZ|-911|3293
Repentigny||CA|4574|-7345
Gonaïves|Gonaives|HT|1945|-7269
Unaí|Unai|BR|-1636|-4691
Guanambi||BR|-1422|-4278
Sathon||TH|1371|10053
Bāruni|Baruni|IN|2548|8597
Hoover||US|3341|-8681
Créteil|Creteil|FR|4879|247
Jeypore||IN|1886|8257
Como||IT|4581|908
Ílion|Ilion|GR|3803|2370
Madaripur||BD|2317|9021
Ciudad Mante||MX|2274|-9897
Konotop||UA|5123|3320
Ijuí|Ijui|BR|-2839|-5391
Pato Branco||BR|-2623|-5267
Rivera||UY|-3091|-5555
Komae||JP|3563|13958
Laojunmiao||CN|3983|9773
Cottbus||DE|5176|1433
Túxpam de Rodríguez Cano|Tuxpam de Rodriguez Cano|MX|2096|-9741
Seropédica|Seropedica|BR|-2274|-4371
Chiguayante||CL|-3693|-7303
Epe||NG|658|398
El Ejido||ES|3678|-281
Nakatsu||JP|3360|13119
Melbourne||US|2808|-8061
Gamboru||NG|1237|1421
Dien Bien Phu||VN|2139|10302
Tlaxcala||MX|1932|-9824
Akhisar||TR|3892|2784|Manisa
Danbury||US|4139|-7345
Sumenep||ID|-701|11386
Ushiku||JP|3597|14013
Katunayaka||LK|717|7989
Yeongju||KR|3682|12863
Dacheng||CN|1951|10939
Mianyang||CN|3316|10669|Shaanxi
Bijnor||IN|2937|7814
Tanjay||PH|952|12316
St Albans||GB|5175|-33
Fnidek||MA|3585|-536
Dhoraji||IN|2173|7045
East Norwalk||US|4111|-7340
Gununo||ET|692|3765
Āreka|Areka|ET|707|3770
Edinburg||US|2630|-9816
Vīrappanchathiram|Virappanchathiram|IN|1135|7771
Sunrise||US|2613|-8011
Salina Cruz||MX|1618|-9519
Dundee||ZA|-2817|3023
Wilhelmshaven||DE|5355|810
Qūş|Qus|EG|2592|3276
Nowy Sącz|Nowy Sacz|PL|4962|2070
Ogaminana||NG|759|622
Akçapınar|Akcapinar|TR|3895|3894
Kasserine||TN|3517|884
Chita||JP|3500|13686
Karakol||KG|4249|7839
Piet Retief||ZA|-2701|3081
Mackay||AU|-2115|14917
Dazhong||CN|3320|12046
Ettadhamen||TN|3683|1011
Suceava||RO|4763|2625
Heróica Zitácuaro|Heroica Zitacuaro|MX|1944|-10036
Liaolan||CN|3667|11988
Bālāghāt|Balaghat|IN|2182|8019
Trinidad||BO|-1483|-6490
Phuthaditjhaba||ZA|-2852|2882
Çerkezköy|Cerkezkoey|TR|4129|2800
Jinxiang||CN|2743|12061
Timbuktu||ML|1677|-301
Dongxia||CN|3675|11858
Saint-Pierre||RE|-2134|5548
Techiman||GH|759|-194
Bloomington||US|3917|-8653|Indiana
Belo Jardim||BR|-834|-3642
Kampung Sungai Kajang||MY|342|10117
Feni||BD|2301|9140
Udhampur||IN|3292|7514
Wanju||KR|3585|12715
Najībābād|Najibabad|IN|2961|7834
Wako||JP|3579|13962
Binonga||PH|1077|12298
Degan||CN|2928|10623
Xiannü|Xiannue|CN|3243|11956
Bāghestān|Baghestan|IR|3565|5113
Ayase||JP|3544|13943
Idaiyarpālaiyam|Idaiyarpalaiyam|IN|1104|7692
Higashiyamato||JP|3576|13945
Cicero||US|4185|-8775|Illinois
Darhan||MN|4949|10592
Paris 10 Entrepôt|Paris 10 Entrepot|FR|4887|236
Yinma||CN|3666|11946
Hemet||US|3375|-11697
Chiclana de la Frontera||ES|3642|-614
Cianorte||BR|-2366|-5260
Pinheiro||BR|-252|-4508
Ocotlán|Ocotlan|MX|2035|-10277
Fredrikstad||NO|5922|1093
Sliven||BG|4269|2633
South Shields||GB|5500|-143
Derry||GB|5500|-731
Hilversum||NL|5222|518
Lingdong||CN|4655|13114
Nanzhang Chengguanzhen||CN|3178|11183
Hamma Bouziane||DZ|3641|660
Al Qanāţir al Khayrīyah|Al Qanatir al Khayriyah|EG|3019|3114
Đông Ngạc|GJong Ngac|VN|2108|10577
Kisilevsk||RU|5400|8665
Şabrātah|Sabratah|LY|3279|1249
Yangp'yŏng|Yangp'yong|KR|3749|12749
João Monlevade|Joao Monlevade|BR|-1981|-4317
Ungsang||KR|3541|12917
Kafr az Zayyāt|Kafr az Zayyat|EG|3082|3082
Johns Creek||US|3403|-8420
La Piedad de Cabadas||MX|2034|-10202
Mission||US|2622|-9833
Yamatokōriyama|Yamatokoriyama|JP|3461|13577
Troy||US|4261|-8315|Michigan
São Bento do Sul|Sao Bento do Sul|BR|-2625|-4938
Marilao||PH|1476|12095
Buena Park||US|3387|-11800
Xucheng||CN|2033|11017
Ihiala||NG|585|686
Harihar||IN|1451|7581
Chilla Soroda Bāngar|Chilla Soroda Bangar|IN|2860|7730
Kapiri Mposhi||ZM|-1397|2867
Carpina||BR|-785|-3525
Fort Abbas||PK|2919|7286
Sirsilla||IN|1839|7881
Moju||BR|-188|-4877
Ceuta||ES|3589|-532
Sinwŏn-ŭp|Sinwon-up|KP|3824|12576
Pori||FI|6148|2179
Owariasahi||JP|3521|13703
Margahayukencana||ID|-697|10757
Wensu||CN|4128|8024
Al Khārjah|Al Kharjah|EG|2545|3055
Al-Khārijah|Al-Kharijah|EG|2525|3055
Bulacan||PH|1479|12088
San José de Guanipa|San Jose de Guanipa|VE|889|-6417
Picos||BR|-708|-4147
Amakusa||JP|3246|13019
Echizen||JP|3589|13617
Kimitsu||JP|3535|13987
Galesong||ID|-532|11937
Bambari||CF|577|2068
Mar del Tuyú|Mar del Tuyu|AR|-3657|-5669
San Fernando||PH|1662|12032|Ilocos
Kamigyō-ku|Kamigyo-ku|JP|3503|13576
Ḩawsh ‘Īsá|Hawsh 'Isa|EG|3091|3029
Ningyang||CN|3576|11679
Bingerville||CI|536|-389
Lodwar||KE|312|3560
Ra'anana||IL|3218|3487
Karauli||IN|2650|7703
Mānsa|Mansa|IN|2999|7540|Punjab
Uccle||BE|5080|434
Prešov|Presov|SK|4900|2124
David||PA|843|-8243
Jinshi||CN|2960|11187
Weston-super-Mare||GB|5135|-298
Palm Coast||US|2958|-8121
Botafogo||BR|-2295|-4318
Minden||DE|5229|891
Montego Bay||JM|1847|-7792
Kraljevo||RS|4373|2069
Norderstedt||DE|5370|999
Fayetteville||US|3606|-9416|Arkansas
Sioux City||US|4250|-9640
Yacuiba||BO|-2202|-6368
Pontevedra||ES|4243|-864
Muhanga||RW|-202|2971
Shīrvān|Shirvan|IR|3740|5793
Marj Al Hamam||JO|3190|3585
Sobradinho II||BR|-1563|-4783
Ochota||PL|5222|2099
Havířov|Havirov|CZ|4978|1844
La Villa del Rosario||VE|1033|-7231
Shikokuchūō|Shikokuchuo|JP|3398|13355
Atlantis||ZA|-3357|1848
Aoxi||CN|2743|11584
Liping||CN|2623|10913
Pau||FR|4331|-36
Rutshuru||CD|-119|2945
Kelo||TD|931|1581
An Hải|An Hai|VN|1607|10823
Sidi Kacem||MA|3422|-571
Halifax||GB|5372|-185
Torrevieja||ES|3798|-68
Changqing||CN|3656|11673
Jacobina||BR|-1118|-4051
Malapatan||PH|597|12529
Cruzeiro||BR|-2257|-4497|São Paulo
Dali Old Town||CN|2569|10016
Sinhyeon||KR|3488|12863
Xindian||CN|3680|11829|Shandong
San Martín|San Martin|AR|-3308|-6847
Jangipur||IN|2447|8808
Ecunna||AO|-1268|1551
Busto Arsizio||IT|4561|885
Muş|Mus|TR|3873|4148
Douar Hicher||TN|3683|1009
Anzhero-Sudzhensk||RU|5608|8602
Sahand||IR|3795|4611
Lake Forest||US|3365|-11769|California
Arcoverde||BR|-842|-3705
Pernik||BG|4260|2303
Qiaoguan||CN|3656|11888
Manono||CD|-730|2740
Merced||US|3730|-12048
Minyat an Naşr|Minyat an Nasr|EG|3113|3164
Sant Boi de Llobregat||ES|4134|204
Pozuelo de Alarcón|Pozuelo de Alarcon|ES|4043|-381
Bagamoyo||TZ|-644|3890
Cukai||MY|425|10342
Parit Sulung||MY|198|10288
Nangong||CN|3735|11539
Mbalmayo||CM|352|1150
Lüshun|Lueshun|CN|3880|12127
Troitsk||RU|5409|6157|Chelyabinsk
Mādabā|Madaba|JO|3172|3579
Maţāy|Matay|EG|2842|3078
Hengelo||NL|5227|679
Reef Al Fujairah City||AE|2514|5625
Nizip||TR|3701|3779
Nakhon Sawan||TH|1570|10014
Colombes||FR|4892|225
Lākshām|Laksham|BD|2324|9112
Longview||US|3250|-9474|Texas
Gobindgarh||IN|3067|7630
Dondo||MZ|-1961|3474
Maple Ridge||CA|4922|-12260
Caldas||CO|609|-7564
Ōmihachiman|Omihachiman|JP|3513|13610
Atambua||ID|-911|12489
Anguo||CN|3483|11682
Quixeramobim||BR|-520|-3929
Fatsa||TR|4103|3750
Três Rios|Tres Rios|BR|-2212|-4321
Azov||RU|4711|3941
Pagbilao||PH|1397|12170
Bryan||US|3067|-9637
Ipoti||NG|787|508
Shiwan||CN|2300|11308|Guangdong
Edmonton||GB|5163|-6
Westland||US|4232|-8340
Ishwardi||BD|2413|8907
Tamworth||GB|5263|-170
Limay||PH|1456|12060
Bolgatanga||GH|1079|-85
Donghe||CN|3223|10630
Gosport||GB|5080|-113
La Dorada||CO|545|-7466
Le Tampon||RE|-2128|5552
Ratodero||PK|2780|6829
Saunda||IN|2366|8533
Akiruno||JP|3573|13923
Breña|Brena|PE|-1206|-7705
Presidencia Roque Sáenz Peña|Presidencia Roque Saenz Pena|AR|-2679|-6044
Maraimalainagar||IN|1280|8003
Huaiyang||CN|3776|11452
Coslada||ES|4042|-356
Ashoknagar||IN|2458|7773
Sesto San Giovanni||IT|4553|923
Macaíba|Macaiba|BR|-586|-3535
Gwangju||KR|3741|12726|Gyeonggi-do
Agboville||CI|593|-421
Villingen-Schwenningen||DE|4806|849
Tamanghasset||DZ|2278|552
Kaspiysk||RU|4288|4764
Lucca||IT|4384|1050
Babamba||CD|18|2748
Phulwari Sharif||IN|2558|8507
Tangping||CN|2203|11194
Ar Rass||SA|2587|4350
Mhow||IN|2256|7577
Warwick||US|4170|-7142
Bartın|Bartin|TR|4164|3234
Luzern||CH|4705|831
Al Khānkah|Al Khankah|EG|3021|3137
Kasongo||CD|-443|2667
Lakewood||US|3385|-11813|California
Guider||CM|993|1395
Salmās|Salmas|IR|3820|4477
Yirga ‘Alem|Yirga 'Alem|ET|675|3842
An Khê|An Khe|VN|1395|10866
Naqadeh||IR|3696|4539
São Sebastião|Sao Sebastiao|BR|-2376|-4541|São Paulo
Būr Fu’ād|Bur Fu'ad|EG|3124|3232
Timóteo|Timoteo|BR|-1958|-4265
Scunthorpe||GB|5358|-65
Tiznit||MA|2970|-973
Muntilan||ID|-758|11029
Paysandú|Paysandu|UY|-3232|-5808
Uman||UA|4875|3022
Pacatuba||BR|-398|-3862
Yan Nawa||TH|1370|10054
Remedios de Escalada de San Martín|Remedios de Escalada de San Martin|AR|-3473|-5840
Yudong||CN|2938|10652
Malout||IN|3021|7448
Kadi||IN|2330|7233
Bulungu||CD|-454|1860
Balqash||KZ|4685|7498
Guaynabo||PR|1836|-6611
Farmington Hills||US|4249|-8338
Sarishābāri|Sarishabari|BD|2475|8983
Fatehjang||PK|3356|7264
San Tan Valley||US|3319|-11153
Mount Pleasant||US|3279|-7986|South Carolina
Athi River||KE|-146|3698
Lagoa Santa||BR|-1963|-4390
Lambayong||PH|652|12504
Konstanz||DE|4766|918
Tatebayashi||JP|3625|13953
Mweka||CD|-485|2156
Konin||PL|5222|1825
Nangen||KR|3541|12739
Changning||CN|2858|10492|Sichuan
Vijalpor||IN|2092|7291
Pozzuoli||IT|4084|1410
Reşiţa|Resita|RO|4530|2189
Žilina|Zilina|SK|4922|1874
Palakollu||IN|1652|8173
Kabalo||CD|-605|2691
Gandakha||PK|2801|6785
Baudhuinville||CD|-708|2974
Sokcho||KR|3821|12859
Xiugu||CN|2791|11678
Himatnagar||IN|2360|7297
Doğubayazıt|Dogubayazit|TR|3955|4408
Lalupon||NG|747|407
Pilar||AR|-3446|-5891|Buenos Aires
Al Ḩurshah|Al Hurshah|LY|3276|1267
Worms||DE|4963|836
Cranston||US|4178|-7144
Ozersk||RU|5576|6070
Tallaght||IE|5329|-637
Rockhampton||AU|-2338|15051
San Timoteo||VE|979|-7107
Yessentuki||RU|4405|4286
Vitry-sur-Seine||FR|4879|240
Largo||US|2791|-8279
Naesŏ|Naeso|KR|3525|12852
Diyarb Najm||EG|3075|3144
Dholka||IN|2273|7244
Feicheng||CN|3526|11797|Shandong
Aveiro||PT|4065|-865
Ravenna||IT|4441|1220
Shanting||CN|3508|11746
Rouissat||DZ|3192|535
Madido||ZM|-1535|2837
Klin||RU|5633|3673
Getxo||ES|4336|-301
Buta||CD|279|2473
Kotkapura||IN|3058|7483
Fiumicino||IT|4177|1224
Homestead||US|2547|-8048
Junlian||CN|2817|10451
Lecce||IT|4035|1817
South Suffolk||US|3672|-7659
Avondale||US|3344|-11235
Atakpamé|Atakpame|TG|753|113
Curvelo||BR|-1876|-4443
Lai Vung||VN|1026|10559
Mijas||ES|3660|-464
Güigüe|Gueiguee|VE|1008|-6778
Bargarh||IN|2133|8362
Nianzhuang||CN|3430|11777
Aulnay-sous-Bois||FR|4894|249
Kharghar||IN|1905|7307
Tepeji del Río de Ocampo|Tepeji del Rio de Ocampo|MX|1991|-9934
Kōtari|Kotari|JP|3492|13571
Chatham||GB|5138|53
Varese||IT|4582|883
Tustin||US|3375|-11783
Santa Catarina Pinula||GT|1457|-9050
Bustos||PH|1496|12092
Samā’il|Sama'il|OM|2330|5795
Khemis Miliana||DZ|3626|222
Ambalantota||LK|612|8102
Bakhmut||UA|4859|3800
Bani Yas City||AE|2431|5463
Água Rasa|Agua Rasa|BR|-2043|-4517
Yingjiang||CN|2471|9794
Elbistan||TR|3821|3720
Kondoa||TZ|-490|3578
Serrinha||BR|-1166|-3901
Mountain View||US|3739|-12208
Napa||US|3830|-12229
Kairāna|Kairana|IN|2940|7721
Brajarajnagar||IN|2182|8392
Hannō|Hanno|JP|3585|13932
Loushanguan||CN|2814|10682
Somerville||US|4239|-7110
Kāmāreddi|Kamareddi|IN|1832|7834
Baoying||CN|3323|11931
Giugliano in Campania||IT|4093|1420
Kedungwaru||ID|-807|11192
Kendall||US|2568|-8032
Lawrence||US|4271|-7116|Massachusetts
Dashiqiao||CN|4064|12250
Panshi||CN|4294|12606
Palwancha||IN|1758|8068
Neumünster|Neumuenster|DE|5407|998
Chapadinha||BR|-374|-4336
Serpong||ID|-632|10666
Meru||KE|5|3766
Piotrków Trybunalski|Piotrkow Trybunalski|PL|5141|1970
Purmerend||NL|5250|496
Qŭnghirot|Qunghirot|UZ|4304|5884
Alahabad||PK|3088|7406
Nyeri||KE|-42|3695
Cachoeira do Sul||BR|-3004|-5289
Xichang||CN|2163|10895|Guangxi
Gamagōri|Gamagori|JP|3483|13723
Manmād|Manmad|IN|2025|7444
Srikalahasti||IN|1376|7970
Huanglou||CN|3665|11861
Dushan||CN|2583|10753
Kanyama||CD|-752|2417
Vorkuta||RU|6751|6407
Sangmélima|Sangmelima|CM|293|1198
Três Corações|Tres Coracoes|BR|-2170|-4525
Xigazê|Xigaze|CN|2925|8888
Sha Tin Wai||HK|2238|11420
Hajiawa||IQ|3624|4479
Khewra||PK|3265|7301
Cung Kiệm|Cung Kiem|VN|2119|10616
Ughelli||NG|549|600
Dorsten||DE|5166|697
Stockton-on-Tees||GB|5457|-132
Tan-Tan||MA|2844|-1110
Parma||US|4140|-8172
Miabi||CD|-622|2339
Drobeta-Turnu Severin||RO|4463|2265
New Rochelle||US|4091|-7378
San José Pinula|San Jose Pinula|GT|1455|-9041
Kottagūdem|Kottagudem|IN|1755|8062
Lynchburg||US|3741|-7914
Lelystad||NL|5251|548
Medford||US|4233|-12288|Oregon
Telêmaco Borba|Telemaco Borba|BR|-2432|-5062
Zrenjanin||RS|4538|2038
Deerfield Beach||US|2632|-8010
Songlou||CN|3457|11660
Pongch’ŏn-ŭp|Pongch'on-up|KP|3812|12620
Bella Vista||AR|-3457|-5869|Buenos Aires
San Francisco||PH|854|12595|Caraga
Lerdo||MX|2554|-10352
Taixing||CN|3217|12001
Genteng||ID|-837|11415
Kidapawan||PH|701|12509
Bolenge||CD|0|1822
Amstelveen||NL|5230|486
Bende||NG|556|763
Kropotkin||RU|4544|4057
Calarcá|Calarca|CO|453|-7564
Oke Mesi||NG|782|492
Kimpese||CD|-556|1443
Khrustalnyi||UA|4814|3892
Kafanchan||NG|958|829
Edfu||EG|2498|3288
Pleasanton||US|3766|-12187
Tangjiazhuang||CN|3974|11845
São Roque|Sao Roque|BR|-2353|-4714
Shadrinsk||RU|5609|6364
Langarūd|Langarud|IR|3720|5015
Willowdale||CA|4377|-7940
Talagang||PK|3293|7242|Punjab
Talagang||PK|3307|7193|Punjab
Huehuetenango||GT|1532|-9147
Senhor do Bonfim||BR|-1046|-4019
Dosso||NE|1305|319
Lüdenscheid|Luedenscheid|DE|5122|763
Zarzis||TN|3350|1111
Caçador|Cacador|BR|-2678|-5102
Phuket||TH|789|9840
Kahna Nau||PK|3137|7437
Polotsk||BY|5549|2879
Tefé|Tefe|BR|-337|-6472
Nong Prue||TH|1461|9946
Sant Cugat del Vallès|Sant Cugat del Valles|ES|4147|209
Nawābganj|Nawabganj|IN|2693|8120|Uttar Pradesh
Gedangan||ID|-739|11273
Cyberjaya||MY|292|10166
Yanta||CN|3624|11567
Bwizibwera||UG|-59|3063
Brooklyn Park||US|4509|-9336
Gueckedou||GN|857|-1013
Gokak||IN|1617|7482
Ceará-Mirim|Ceara-Mirim|BR|-563|-3543
Mamou||GN|1038|-1209
Zhuangyuan||CN|3731|12083
Tīkamgarh|Tikamgarh|IN|2474|7883
Ikom||NG|597|871
Arakkonam||IN|1308|7967
Wuyang||CN|3199|11625
Kashihara||JP|3458|13562
Xiongzhou||CN|2512|11430
Chaigou||CN|3625|11962
Būmahen|Bumahen|IR|3573|5187
Matão|Matao|BR|-2160|-4837
Ponorogo||ID|-787|11146
Rosh Ha‘Ayin|Rosh Ha'Ayin|IL|3210|3495
Arāria|Araria|IN|2615|8751
Agulu||NG|610|706
Netrakona||BD|2488|9073
Goodyear||US|3344|-11236
Kaambooni||SO|-164|4159
Alfenas||BR|-2143|-4595
Catanzaro||IT|3888|1660
Prince George||CA|5392|-12275
Mossel Bay||ZA|-3418|2215
Nakatsugawa||JP|3548|13750
New Westminster||CA|4921|-12291
Kennewick||US|4621|-11914
Marburg an der Lahn||DE|5081|877
Jāmirdia|Jamirdia|BD|2429|9040
Russas||BR|-494|-3798
Bistriţa|Bistrita|RO|4713|2450
Marseille 08||FR|4327|538
Cẩm Lệ|Cam Le|VN|1602|10820
Xinzhou||CN|3087|11480|Hubei
Shitanjing||CN|3923|10634
Coffs Harbour||AU|-3030|15311
Chiang Rai||TH|1991|9983
Deurne||BE|5122|447
Sagaing||MM|2188|9598
Koch Bihār|Koch Bihar|IN|2633|8945
Mooka||JP|3643|14002
Tumen||CN|4297|12984
Natori-shi||JP|3817|14088
Avilés|Aviles|ES|4355|-592
Armant||EG|2562|3254
Kharakvasla||IN|1844|7378
Gualeguaychú|Gualeguaychu|AR|-3301|-5852
Thanhlyin||MM|1678|9625
Isiolo||KE|35|3758
Vyborg||RU|6071|2875
Alameda||US|3777|-12226
Palencia||ES|4201|-452
Curepipe||MU|-2032|5753
Danané|Danane|CI|726|-815
Arona||ES|2810|-1668
Waliso||ET|853|3797
Tupi||PH|633|12495
Qinggang||CN|2947|10624|Chongqing
Hengbei||CN|2388|11573
Honjō|Honjo|JP|3624|13919|Saitama
Bhadohi||IN|2540|8257
Torrent||ES|3944|-47
Lins||BR|-2168|-4974
Carlisle||GB|5490|-294
Town 'n' Country||US|2801|-8258
Bellflower||US|3388|-11812
Yishan||CN|3622|11870
Kātoya|Katoya|IN|2365|8813
Youhao||CN|4785|12884
Joensuu||FI|6260|2976
Medininagar||IN|2404|8407
Wāshīm|Washim|IN|2011|7713
Reutov||RU|5576|3786
Bagbera||IN|2276|8619
Savarkundla||IN|2134|7130
Bandar-e Emam Khomeyni||IR|3044|4910
Toyooka||JP|3554|13482
Putatan||MY|593|11606
Chino Hills||US|3399|-11776
Bang Kruai||TH|1380|10047
Denov||UZ|3827|6790
Bloomington||US|4048|-8899|Illinois
Basoda||IN|2385|7794
Santa Cruz del Quiché|Santa Cruz del Quiche|GT|1503|-9115
Daura||NG|1155|1141|Yobe State
Al Ḩayy|Al Hayy|IQ|3217|4604
Bamban||PH|1527|12057
Pingyi||CN|3550|11763
Southall||GB|5151|-37
Wulong||CN|2932|10776
Valvedditturai||LK|982|8017
Goma||CD|-167|2923
Linping||CN|3042|12030
Huai Khwang||TH|1378|10058
Sirs al Layyānah|Sirs al Layyanah|EG|3044|3097
Ilioúpoli|Ilioupoli|GR|3793|2377
San Juan||PE|-378|-7328
Zahlé|Zahle|LB|3385|3590
Daet||PH|1411|12296
Daugavpils||LV|5588|2653
Rugby||GB|5237|-126
Kashiba||JP|3453|13571
Alafaya||US|2856|-8121
Wa||GH|1006|-250
Vanadzor||AM|4081|4450
Kouvola||FI|6087|2670
Donggongon||MY|591|11610
Szombathely||HU|4723|1662
Xixiang||CN|2259|11389|Guangdong
Matala||AO|-1473|1503
Colón|Colon|PA|936|-7990
Kuacjok||SS|830|2798
Rahat||IL|3140|3476
Tanuku||IN|1675|8168
Gurdaspur||IN|3204|7540
Castrop-Rauxel||DE|5156|731
Marsala||IT|3780|1244
Ouro Preto||BR|-2039|-4351
Kizugawa||JP|3474|13584
Pakse||LA|1512|10580
Tome||JP|3871|14116
Springdale||US|3619|-9413
Luleå|Lulea|SE|6558|2215
Edattala||IN|1006|7638
Shap Pat Heung||HK|2242|11404
Marseille 15||FR|4337|535
Jardim Botânico|Jardim Botanico|BR|-1587|-4781
Huankou||CN|3487|11667
Ciranjang-hilir||ID|-682|10726
Linkou||CN|4528|13027
Nchelenge||ZM|-935|2873
Racine||US|4273|-8778
Ipiales||CO|83|-7764
Roosendaal||NL|5153|447
Hakkâri|Hakkari|TR|3757|4374
Ukunda||KE|-429|3956
Bauang||PH|1653|12033
Nikkō|Nikko|JP|3675|13962
Jaboticabal||BR|-2125|-4832
Hasselt||BE|5093|534
Keningau||MY|534|11616
Gateshead||GB|5496|-160
Huangmei||CN|3019|11602
Campo Limpo Paulista||BR|-2321|-4678
Numan||NG|946|1203
Hammond||US|4158|-8750|Indiana
Ītāy al Bārūd|Itay al Barud|EG|3089|3067
Milpitas||US|3743|-12191
Ouarzazate||MA|3092|-689
Inowrocław|Inowroclaw|PL|5280|1826
Ünye|UEnye|TR|4114|3729
Bodhan||IN|1866|7789
Santo Ângelo|Santo Angelo|BR|-2830|-5426
Songling||CN|3119|12072
Jishui||CN|3373|11540
Aalst||BE|5094|404
Lubin||PL|5140|1620
Mechelen||BE|5103|448
Santa Rosa||BR|-2787|-5448
Lisburn||GB|5452|-604
Welk’īt’ē|Welk'it'e|ET|828|3778
Bagong Barrio||PH|1467|12099
Kambar||PK|2759|6800
Nazareth||IL|3270|3530
Mazatenango||GT|1453|-9150
Khomeyn||IR|3364|5008
Shulan||CN|4441|12695
Balrāmpur|Balrampur|IN|2743|8219
Tsubame||JP|3766|13893
Mandela||GH|555|-34
Suva||FJ|-1814|17843
Jelenia Góra|Jelenia Gora|PL|5090|1573
Matehuala||MX|2365|-10064
Gebiley||SO|970|4362
Quatre Bornes||MU|-2026|5748
Fukuchiyama||JP|3530|13512
Mungyeong||KR|3659|12820
Bāramūla|Baramula|IN|3421|7434
Paisley||GB|5583|-443
Keur Médoune|KeurMedoune|SN|1476|-1590
Agua Prieta||MX|3132|-10954
Canindé|Caninde|BR|-436|-3931
Pesaro||IT|4391|1292
Kanasín|Kanasin|MX|2093|-8956
Cozumel||MX|2050|-8694
Baicheng||CN|3633|11978|Shandong
Wawer||PL|5220|2118
Aş Şuwayrah|As Suwayrah|IQ|3293|4478
Siedlce||PL|5217|2229
Damiao||CN|3426|11736|Jiangsu
Santa Cruz de Barahona||DO|1821|-7110
Gary||US|4159|-8735
Shūsh|Shush|IR|3219|4824
Karwar||IN|1481|7413
Ovalle||CL|-3060|-7120
Kunitachi||JP|3568|13944
Seyid Sadiq||IQ|3535|4587
Scranton||US|4141|-7566
Şurmān|Surman|LY|3276|1257
Mafikeng||ZA|-2587|2564
Coyah||GN|971|-1338
Pok Fu Lam||HK|2227|11413
Voskresensk||RU|5531|3869
Keratsíni|Keratsini|GR|3796|2362
Baldwin Park||US|3409|-11796
Dhuliān|Dhulian|IN|2468|8795
Yên Hòa|Yen Hoa|VN|2102|10579
Hunchun||CN|4287|13036
Nabari||JP|3462|13608
Kagoro||NG|961|839
Auburn||US|4731|-12223|Washington
Rabkavi-Banhatti||IN|1647|7512
Yalta||UA|4450|3417
Hassi Bahbah||DZ|3507|303
Zahir Pir||PK|2881|7052
Mawāna|Mawana|IN|2910|7792
Tsurusaki||JP|3325|13169
Sarqant||KZ|4541|7992
Shirpur||IN|2135|7488
Kiserian||KE|-143|3669
Pirassununga||BR|-2200|-4743
Valença|Valenca|BR|-2225|-4370|Rio de Janeiro
Marseille 09||FR|4325|541
Puerto Padre||CU|2120|-7660
Budge Budge||IN|2248|8818
Arraiján|Arraijan|PA|894|-7964
La Rochelle||FR|4616|-115
Kundla||IN|2134|7131
Itapetinga||BR|-1525|-4025
Fishers||US|3996|-8601
Shrewsbury||GB|5271|-275
Saint Joseph||US|3977|-9485
Sandu||CN|1979|10922
Visnagar||IN|2370|7255
Liangxiang||CN|3974|11613
Champigny-sur-Marne||FR|4882|249
Melong||CM|512|996
Brookes Point||PH|877|11784
Kannauj||IN|2706|7992
Zhaodun||CN|3430|11786
Luxembourg||LU|4961|613
Yenakiyeve||UA|4824|3820
La Louvière|La Louviere|BE|5049|419
Giảng Võ|Giang Vo|VN|2103|10581
Pančevo|Pancevo|RS|4487|2064
Fenghua||CN|2966|12141
Khajoori Khas||IN|2871|7726
Rueil-Malmaison||FR|4888|219
Neelankarai||IN|1295|8026
Nagīna|Nagina|IN|2944|7844
Caledon||CA|4387|-7999
Juhaynah||EG|2667|3150
Biruaca||VE|784|-6752
Vinhedo||BR|-2303|-4698
Pharr||US|2619|-9818
Tianguá|Tiangua|BR|-373|-4099
Fuorigrotta||IT|4083|1420
Fylde||GB|5383|-292
Badagara||IN|1160|7558
Fazilka||IN|3040|7403
Rheine||DE|5228|744
Hujra Shah Muqim||PK|3074|7382
Bawku||GH|1106|-24
Bunbury||AU|-3333|11564
Shiki||JP|3583|13958
Upland||US|3410|-11765
Crewe||GB|5310|-244
Viçosa|Vicosa|BR|-2075|-4288|Minas Gerais
Oss||NL|5176|552
Yaxing||CN|1945|10926
Yuktae-dong||KP|4002|12816
Dangkao||KH|1151|10489
Ciudad Satelite||PE|-1643|-7153
Antibes||FR|4358|712
Yangliuqing||CN|3914|11700
Stoney Creek||CA|4322|-7977
Folsom||US|3868|-12118
Bebedouro||BR|-2095|-4848
Basoko||CD|124|2362
Odendaalsrus||ZA|-2787|2669
Thawi Watthana||TH|1378|10038
Electronic City Phase I||IN|1285|7766
Aira||JP|3177|13059
Qiuji||CN|3380|11800
Baytown||US|2974|-9498
Sant'Ana do Livramento||BR|-3089|-5553
Furukawa||JP|3857|14096|Miyagi
Latina||IT|4147|1290
Zhlobin||BY|5289|3002
Mineralnye Vody||RU|4421|4314
Babahoyo||EC|-180|-7952
Midyat||TR|3742|4134
Lae||PG|-672|14700
Matara||LK|595|8054
Manresa||ES|4173|182
Nahāvand|Nahavand|IR|3419|4837
Ramla||IL|3193|3486
Tuban||ID|-690|11206|East Java
Thanh Liệt|Thanh Liet|VN|2097|10582
Sakon Nakhon||TH|1716|10415
Ratnagiri||IN|1699|7331
Mbabane||SZ|-2632|3113
Kiyose||JP|3578|13953
Keshod||IN|2130|7025
Qingquan||CN|3045|11526
Viersen||DE|5125|639
Esteio||BR|-2986|-5118
San Ramon||US|3778|-12198
Adzopé|Adzope|CI|611|-386
Camden||US|3993|-7512
Bracknell||GB|5141|-75
Shibukawa||JP|3648|13900
Oleksandriya||UA|4867|3312
Konnagar||IN|2271|8834
Shirbīn|Shirbin|EG|3120|3152
Yurihonjō|Yurihonjo|JP|3939|14006
Ash Shuhadā’|Ash Shuhada'|EG|3060|3090
Lake Charles||US|3021|-9320
Chintamani||IN|1340|7805
Kalamazoo||US|4229|-8559
Shouxian||CN|3485|11646
Paharpur||PK|3211|7097
Brick||US|4006|-7414
Kebomas||ID|-717|11263
Cinisello Balsamo||IT|4556|921
Itapema||BR|-2709|-4861
Arlington Heights||US|4209|-8798
San Sebastián de los Reyes|San Sebastian de los Reyes|ES|4056|-363
Plymouth||US|4501|-9346
Maymana||AF|3592|6478
Delmenhorst||DE|5305|863
Lintong||CN|3438|10921
La Libertad||EC|-223|-8091
Doral||US|2582|-8036
Ciudad Choluteca||HN|1331|-8718
Karangsembung||ID|-685|10864
Buchanan||LR|588|-1005
Mashtūl as Sūq|Mashtul as Suq|EG|3036|3138
Sindhnūr|Sindhnur|IN|1577|7676
Sankt Gallen||CH|4742|937
Santo Antônio do Descoberto|Santo Antonio do Descoberto|BR|-1594|-4826
Rolândia|Rolandia|BR|-2331|-5137
Kamensk-Shakhtinsky||RU|4832|4026
Belovo||RU|5442|8630
Takefu||JP|3590|13617
Tarub||ID|-693|10917
Waterford||US|4269|-8341|Michigan
Madhubani||IN|2635|8607
Kageleke||CN|3730|7960
Kotido||UG|298|3413
Turbat||PK|2600|6305
Bodināyakkanūr|Bodinayakkanur|IN|1001|7735
Kanjia||CN|3637|11958
Yinzhu||CN|3588|11998
Khadki||IN|1856|7385
Chekhov||RU|5515|3746
Bihać|Bihac|BA|4482|1587
Souk El Arbaa||MA|3468|-600
Battaramulla South||LK|690|7992
Warabi||JP|3582|13969
Sapiranga||BR|-2964|-5101
Ibiúna|Ibiuna|BR|-2366|-4722
Kita||ML|1304|-949
Gare||FR|4883|238
Dhrāngadhra|Dhrangadhra|IN|2299|7147
Tezpur||IN|2663|9280
Osijek||HR|4555|1869
Piła|Pila|PL|5315|1674
Nevşehir|Nevsehir|TR|3862|3471
Evanston||US|4204|-8769
Gladbeck||DE|5157|699
Ode||NG|779|571
Miki||JP|3480|13498
Manteca||US|3780|-12122
Schiedam||NL|5192|439
Saint-Maur-des-Fossés|Saint-Maur-des-Fosses|FR|4879|249
Srivilliputhur||IN|951|7763
Bariq||SA|1893|4193
Ulu Tiram||MY|160|10382
Chaoyang||CN|4266|12603|Jilin
Dawbon||MM|1652|9560
Benipur||IN|2606|8615
Ekpé|Ekpe|BJ|639|254
Kai||JP|3568|13851
East Kilbride||GB|5576|-418
Wyoming||US|4291|-8571
Kruševac|Krusevac|RS|4358|2133
Hongch’ŏn|Hongch'on|KR|3769|12789
Kampong Chhnang||KH|1225|10467
Trujillo Alto||PR|1835|-6601
Shangmei||CN|2774|11130
Pāloncha|Paloncha|IN|1760|8071
Igbo-Ukwu||NG|602|702
Mek’ī|Mek'i|ET|815|3882
Loveland||US|4040|-10507
Rundu||NA|-1792|1977
Cheektowaga||US|4290|-7875
Hove||GB|5083|-17
Concórdia|Concordia|BR|-2723|-5203
Crateús|Crateus|BR|-518|-4067
Fuyu||CN|4779|12446|Heilongjiang
Virac||PH|1358|12424
Pedro Juan Caballero||PY|-2255|-5574
Bismarck||US|4681|-10078
Basyūn|Basyun|EG|3094|3081
Kpalimé|Kpalime|TG|690|63
Okegawa||JP|3600|13956
Kumanovo||MK|4213|2172
Katano||JP|3479|13569
Gela||IT|3707|1424
Barra do Dande||AO|-847|1337
Feriana||TN|3495|857
Katoro||TZ|-300|3193
Củ Chi|Cu Chi|VN|1097|10649
Sukagawa||JP|3728|14038
Spijkenisse||NL|5184|433
Encarnación|Encarnacion|PY|-2733|-5587
Aprilia||IT|4159|1265
Xinying||TW|2331|12031
Perris||US|3378|-11723
Haninge||SE|5917|1814
Maozhou||CN|2276|11381
Jaora||IN|2364|7513
Bethlehem||US|4063|-7537
Gävle|Gaevle|SE|6067|1714
Arnsberg||DE|5138|808
Topi||PK|3407|7262
Molepolole||BW|-2441|2550
Tura||IN|2551|9020
Gūdūr|Gudur|IN|1415|7985
Albany||US|3158|-8416|Georgia
El Tocuyo||VE|979|-6979
Hihyā|Hihya|EG|3067|3159
Huilong||CN|3181|12166|Jiangsu
Keren||ER|1578|3845
Ubud||ID|-851|11527
Nam Cheong||HK|2233|11415
Beidao||CN|3457|10589
Troisdorf||DE|5081|715
Moroni||KM|-1170|4326
Aylesbury||GB|5182|-81
Valdemoro||ES|4019|-368
Bhalwal||PK|3227|7290
Ciudad Real||ES|3899|-393
Helmond||NL|5148|566
Yanggu||CN|3611|11578
Alicia||PH|1678|12170
Schaumburg||US|4203|-8808
Am Timan||TD|1104|2028
Évosmos|Evosmos|GR|4067|2291
Changnyeong||KR|3554|12850
Mirpur Mathelo||PK|2802|6955
Gobernador Gálvez|Gobernador Galvez|AR|-3303|-6064
Jōyō|Joyo|JP|3484|13581
Longgang||CN|2970|10571|Chongqing
Banská Bystrica|Banska Bystrica|SK|4874|1915
Asbest||RU|5701|6146
Narnaul||IN|2804|7611
Sunāmganj|Sunamganj|BD|2507|9140
Cannes||FR|4355|701
Gastonia||US|3526|-8119
Irecê|Irece|BR|-1130|-4186
Hyosha||CD|70|2952
Balotra||IN|2583|7224
Union City||US|3760|-12202|California
Bismil||TR|3785|4066
Aramoko-Ekiti||NG|770|504
Katori-shi||JP|3590|14050
Kharar||IN|3075|7665
Shancheng||CN|3480|11608
Bilecik||TR|4014|2998
Zhangzhai||CN|3462|11695
Calais||FR|5095|186
Izumiōtsu|Izumiotsu|JP|3450|13540
Nanma||CN|3618|11815
Méagui|Meagui|CI|541|-656
Iţsā|Itsa|EG|2924|3079
Huicheng||CN|2987|11843|Anhui
Asti||IT|4490|821
Foumbot||CM|551|1063
Tatsuno||JP|3483|13454|Hyōgo
Bolingbrook||US|4170|-8807
Yadgir||IN|1677|7714
Bosaso||SO|1128|4918
Rāmhormoz|Ramhormoz|IR|3128|4960
Kilifi||KE|-363|3985
Harda||IN|2234|7710
Yuanshang||CN|3677|12035
Ragusa||IT|3693|1472
Silao de la Victoria||MX|2094|-10143
Iowa City||US|4166|-9153
Pilkhua||IN|2871|7766
Seosan||KR|3678|12645
Tosu||JP|3337|13052
Khalándrion|Khalandrion|GR|3802|2380
Vélez-Málaga|Velez-Malaga|ES|3678|-410
Suixi||CN|3389|11677
Eusébio|Eusebio|BR|-389|-3845
Layton||US|4106|-11197
Missouri City||US|2962|-9554
Appleton||US|4426|-8842
Igbara-Odo||NG|750|506
Zhangzhuang||CN|3452|11701
Ambājogāi|Ambajogai|IN|1873|7639
Al Qā’im|Al Qa'im|IQ|3439|4099
Shelby||US|4267|-8303|Michigan
Fuentes del Valle||MX|1963|-9914
Imerintsiatosika||MG|-1898|4732
Béziers|Beziers|FR|4334|321
Kāpas Herd|Kapas Herd|IN|2853|7708
Bafia||CM|475|1123
Gucheng Chengguanzhen||CN|3227|11163
Xianshuigu||CN|3898|11738
Zaraza||VE|935|-6532
Oriximiná|Oriximina|BR|-177|-5587
Fort Myers||US|2662|-8184
Inuyama||JP|3538|13694
Bela||IN|2592|8200|Uttar Pradesh
Ostrowiec Świętokrzyski|Ostrowiec Swietokrzyski|PL|5093|2139
Sarai Alamgir||PK|3290|7376
Boynton Beach||US|2653|-8007
Wattenscheid||DE|5148|714
Bocholt||DE|5184|662
Yunyang||CN|3345|11271
Casoria||IT|4091|1429
Msalātah|Msalatah|LY|3258|1404
Jonesboro||US|3584|-9070
Majene||ID|-354|11897
Kortrijk||BE|5083|326
Youssoufia||MA|3225|-853
Sipalay||PH|975|12240
Gbadolite||CD|428|2100
Rabkavi||IN|1648|7511
Pistoia||IT|4393|1092
Chimbas||AR|-3149|-6853
Gandia||ES|3897|-18
Prilep||MK|4135|2155
Ozubulu||NG|596|685
Vlaardingen||NL|5191|434
Ifrane||MA|3353|-511
Kyōtanabe|Kyotanabe|JP|3480|13577
Bundaberg||AU|-2487|15235
Aku||NG|671|732
Huayuan||CN|2829|11721
Shibīn al Qanāţir|Shibin al Qanatir|EG|3031|3132
Goianésia|Goianesia|BR|-1532|-4912
Lanxi||CN|2922|11947|Zhejiang
Oudtshoorn||ZA|-3360|2220
Drohobych||UA|4935|2351
Detmold||DE|5194|887
Bawāna|Bawana|IN|2880|7703
Al Buraymī|Al Buraymi|OM|2425|5579
Kasama||JP|3638|14027
Genhe||CN|5078|12152
Gresik||ID|-715|11266
Birobidzhan||RU|4879|13292
Oyan||NG|805|477
Shāhābād|Shahabad|IN|2764|7994|Uttar Pradesh
Walvis Bay||NA|-2296|1451
Don Carlos||PH|768|12500
Sewon||ID|-788|11036
Virudhachalam||IN|1151|7933
Luocheng||CN|2938|10403
Kabanjahe||ID|310|9849
Rapid City||US|4408|-10323
Necochea||AR|-3855|-5874
Chāndpur|Chandpur|IN|2913|7827
Cao Bằng|Cao Bang|VN|2267|10626
Târgu Jiu|Targu Jiu|RO|4505|2328
Bat Khela||PK|3462|7197
Jega||NG|1222|438
Warner Robins||US|3262|-8363
Cosmópolis|Cosmopolis|BR|-2265|-4720
Heguan||CN|3689|11857
Solok||ID|-80|10066
Kāsipālaiyam|Kasipalaiyam|IN|1132|7771
Rochester Hills||US|4266|-8315
Viana||BR|-2039|-4050|Espírito Santo
Chibuto||MZ|-2469|3353
Sikandarābād|Sikandarabad|IN|2845|7770
Asaba||NG|620|673
Chilca||PE|-1209|-7521
Ohafia-Ifigh||NG|561|781
Juegang||CN|3232|12119
Lost Mountain||US|3394|-8470
Virudunagar||IN|959|7796
Bonao||DO|1894|-7041
Khlong San||TH|1373|10051
Yoshikawa||JP|3589|13984
Belek||TR|3686|3107
Decatur||US|3984|-8895|Illinois
Tatvan||TR|3849|4228
General Roca||AR|-3903|-6758
Kawit||PH|1444|12090
Fada N'gourma||BF|1206|36
Peterhof||RU|5988|2990
Shostka||UA|5186|3347
Pierrefonds-Roxboro||CA|4550|-7384
Pacajus||BR|-417|-3846
Taman Senai||MY|160|10364
Dazaifu||JP|3351|13052
Southfield||US|4247|-8322
Richard-Toll||SN|1646|-1570
Pattukkottai||IN|1042|7932
Siemianowice Śląskie|Siemianowice Slaskie|PL|5033|1903
Negēlē|Negele|ET|532|3958
Mayagüez|Mayagueez|PR|1820|-6714
Néa Smýrni|Nea Smyrni|GR|3795|2371
Ţāmiyah|Tamiyah|EG|2948|3096
Joypur Hāt|Joypur Hat|BD|2510|8903
Ishioka||JP|3618|14027
Gaspar||BR|-2693|-4896
Majalengka||ID|-684|10823
Pusad||IN|1991|7758
Berdychiv||UA|4989|2858
Sihanoukville||KH|1061|10353
Ratchathewi||TH|1376|10053
Alegrete||BR|-2978|-5579
Jatibarang||ID|-647|10832
Beled Hawo||SO|393|4188
Shixing||CN|2495|11407
Koch'ang||KR|3543|12670
Rubí|Rubi|ES|4149|203
Zlín|Zlin|CZ|4923|1767
Jurong East||SG|133|10374
Dongdu||CN|3585|11770
Balanga||PH|1468|12054
San Juan de la Maguana||DO|1881|-7123
Bayreuth||DE|4995|1158
Oyem||GA|160|1158
Rābigh|Rabigh|SA|2280|3903
Lappeenranta||FI|6106|2819
Ostrów Wielkopolski|Ostrow Wielkopolski|PL|5166|1781
Saint George||US|3710|-11358
Padre Las Casas||CL|-3876|-7260
Caserta||IT|4107|1433
Bethal||ZA|-2646|2947
Krathum Baen||TH|1365|10026
Nanyuki||KE|1|3707
New Britain||US|4166|-7278
Tindivanam||IN|1223|7966
Dongkan||CN|3400|11983
Chopda||IN|2125|7530
Minusinsk||RU|5370|9171
Paine||CL|-3381|-7074
Almelo||NL|5236|666
Thaba Nchu||ZA|-2921|2684
Selva Alegre||PE|-1637|-7153
Hương Trà|Huong Tra|VN|1653|10748
Huangchuan||CN|3214|11504
Georgiyevsk||RU|4415|4347
Daytona Beach||US|2921|-8102
Yelabuga||RU|5576|5204
Franklin||US|3593|-8687|Tennessee
Naro-Fominsk||RU|5539|3673
Sitrah||BH|2615|5062
Wusu||CN|4443|8468
Talā|Tala|EG|3068|3094
Lanxi||CN|4626|12628|Heilongjiang
Guamúchil|Guamuchil|MX|2546|-10808
Tailândia|Tailandia|BR|-295|-4895
Miyang||CN|2440|10344
Ferkessédougou|Ferkessedougou|CI|959|-519
Taliparamba||IN|1204|7536
Hekinan||JP|3488|13698
Jiangzhuang||CN|3649|11979|Shandong
Beichengqu||CN|4044|11315
Gongju||KR|3646|12712
Arua||UG|302|3091
Candeias||BR|-1267|-3855
Socopó|Socopo|VE|823|-7082
Sangāreddi|Sangareddi|IN|1762|7809
Shumen||BG|4327|2692
Venado Tuerto||AR|-3375|-6197
Pālghar|Palghar|IN|1970|7277
Maroúsi|Marousi|GR|3805|2380
Kalima||CD|-549|2822
Bangkok Yai||TH|1372|10048
Xinzhi||CN|3650|11170
Turlock||US|3749|-12085
Dharapuram||IN|1074|7753
Abancay||PE|-1363|-7288
Temple||US|3110|-9734
Licheng||CN|3143|11948|Jiangsu
Sobradinho||BR|-1565|-4779|Federal District
Adelaide Hills||AU|-3491|13871
Guanajuato||MX|2102|-10126
Cascavel||BR|-413|-3824|Ceará
Suva Reka||XK|4236|2082
Radès|Rades|TN|3677|1027
K’olīto|K'olito|ET|732|3808
Chiryū|Chiryu|JP|3500|13703
Ash Shafā|Ash Shafa|SA|2107|4032
Apple Valley||US|3450|-11719|California
Sagay||PH|1094|12342
Kiryat Gat||IL|3161|3476
Sarnia||CA|4298|-8240
Kyosai||KR|3485|12859
Mysłowice|Myslowice|PL|5021|1917
Payyanur||IN|1209|7520
Ōtawara|Otawara|JP|3687|14003
Casa Nova||BR|-917|-4098
Nizwá|Nizwa|OM|2293|5753
Zhoucheng||CN|3591|11631
Sault Ste. Marie||CA|4652|-8433
Sakrand||PK|2614|6827
Itapira||BR|-2244|-4682
Thị Trấn Mạo Khê|Thi Tran Mao Khe|VN|2106|10659
Mariano Roque Alonso||PY|-2521|-5753
Rio do Sul||BR|-2721|-4964
Larnaca||CY|3492|3363
Purley||GB|5134|-11
Bandar Saujana Utama||MY|321|10148
Al Līth|Al Lith|SA|2015|4027
Lynwood||US|3393|-11821
La Paz||PH|1544|12073
Waukesha||US|4301|-8823
Le Bardo||TN|3681|1013
Gouda||NL|5202|471
Sheopur||IN|2566|7670
Channapatna||IN|1265|7721
Bothaville||ZA|-2739|2662
Araranguá|Ararangua|BR|-2894|-4950
Antalaha||MG|-1490|5028
Caidian||CN|3058|11403
Busia||KE|46|3411
Canton||US|4080|-8138|Ohio
Guildford||GB|5124|-57
Koyilandy||IN|1144|7569
Mbouda||CM|563|1025
Afikpo||NG|589|794
Landshut||DE|4853|1216
Santa Lucía|Santa Lucia|ES|2791|-1554
Gulfport||US|3037|-8909
Panzos||GT|1540|-8964
Sunzha||RU|4332|4505
Santa Isabel do Pará|Santa Isabel do Para|BR|-130|-4816
Amatitlán|Amatitlan|GT|1448|-9063
Castro||BR|-2479|-5001
Saint John||CA|4527|-6606
São Sebastião do Paraíso|Sao Sebastiao do Paraiso|BR|-2092|-4699
Farīdpur|Faridpur|IN|2821|7954
Tando Jam||PK|2543|6853
Yüksekova|Yueksekova|TR|3757|4429
Birkhadem||DZ|3671|305
Zaandam||NL|5244|483
Borås|Boras|SE|5772|1294
Shakhtarsk||UA|4806|3844
Mānikganj|Manikganj|BD|2386|9001
Esbjerg||DK|5547|845
Bouar||CF|593|1560
Migori||KE|-106|3447
Barauni||IN|2547|8598
Yawata||JP|3487|13570
Apomu||NG|735|418
Minami-Alps||JP|3562|13846
Xiuyan||CN|4029|12327
Dārayyā|Darayya|SY|3346|3623
Delgado||SV|1372|-8917
Pawtucket||US|4188|-7138
Chernogorsk||RU|5383|9131
Lauderhill||US|2614|-8021
Rock Hill||US|3492|-8103
Khanabad||AF|3668|6911
Sragen||ID|-743|11102
Luohuang||CN|2935|10644
Madīnat as Sādāt|Madinat as Sadat|EG|3037|3051
Tākestān|Takestan|IR|3607|4970
Campo Formoso||BR|-1051|-4032
Dias d'Ávila|Dias d'Avila|BR|-1261|-3830
Fuengirola||ES|3654|-462
Solana||PH|1765|12169
Shangsi||CN|2216|10798
Fiditi||NG|771|392
Silver Spring||US|3899|-7703
Barnsley||GB|5355|-148
Qarasu||CN|4420|8042
Tokmok||KG|4284|7530
Yumbo||CO|358|-7649
Borongan||PH|1161|12543
Yukuhashi||JP|3373|13098
Medenine||TN|3335|1051
Triyuga||NP|2679|8670
Shahrixon||UZ|4071|7206
Oroquieta||PH|849|12380
Upington||ZA|-2845|2126
Trujillo||VE|937|-7044
Don Torcuato||AR|-3449|-5863
Zelenogorsk||RU|5611|9459
West Gulfport||US|3040|-8909
Lowestoft||GB|5248|175
Krishnagiri||IN|1252|7821
Parys||ZA|-2690|2746
Agios Dimitrios||GR|3793|2373
Sopur||IN|3429|7447
Yalova||TR|4066|2928
Winneba||GH|535|-62
Szolnok||HU|4718|2020
Changtu||CN|4278|12410
Ban Ko Sire||TH|789|9843
Växjö|Vaexjoe|SE|5688|1481
Huashan||CN|3463|11674
Ilidža|Ilidza|BA|4383|1831
Lüneburg|Lueneburg|DE|5325|1042
Tôlanaro|Tolanaro|MG|-2503|4698
El Pueblito||MX|2054|-10044
Flower Mound||US|3301|-9710
Stargard||PL|5334|1505
Cremona||IT|4513|1002
Rāyagada|Rayagada|IN|1917|8341
Serendah||MY|336|10160
Anlu||CN|3126|11368
Guasave||MX|2557|-10847
Fernandópolis|Fernandopolis|BR|-2028|-5025
Yilan||CN|4632|12956
Zahirābād|Zahirabad|IN|1768|7761
Sur||OM|2257|5953
Linjiang||CN|3110|10822|Chongqing
Carpi||IT|4478|1088
Khopoli||IN|1879|7335
San Francisco del Rincón|San Francisco del Rincon|MX|2102|-10186
Centreville||US|3884|-7743
Ratangarh||IN|2808|7462
Lafayette||US|4042|-8688|Indiana
Moanda||GA|-157|1320
Hala||PK|2581|6842
Mārkāpur|Markapur|IN|1574|7927
Passaic||US|4086|-7413
Guiping||CN|2339|11007
Gemlik||TR|4043|2916
Tenri||JP|3458|13583
Riverview||US|2787|-8233
Sougueur||DZ|3519|150
Redlands||US|3406|-11718
Orita-Eruwa||NG|756|344
Zográfos|Zografos|GR|3798|2377
Missoula||US|4687|-11399
Rancho Cordova||US|3859|-12130
Farshūţ|Farshut|EG|2606|3216
Celle||DE|5262|1008
Bolpur||IN|2366|8770
Panjim||IN|1550|7383
Rānāghāt|Ranaghat|IN|2318|8857
Horizonte||BR|-410|-3849
Tanabe||JP|3373|13537|Wakayama
Tamoios||BR|-2272|-4203
Doba||TD|866|1685
Hongwŏn|Hongwon|KP|4003|12796
Aubervilliers||FR|4892|238
Indaial||BR|-2690|-4923
Wilmington||US|3975|-7555|Delaware
Al Ghanāyim|Al Ghanayim|EG|2688|3133
Kuandian||CN|4073|12478
Gwadar||PK|2512|6233
Kiến Hưng|Kien Hung|VN|2096|10579
Musashimurayama||JP|3574|13943
Shenzhen City Centre||CN|2254|11408
Vila Nova de Gaia||PT|4112|-861
Aïn Temouchent|Ain Temouchent|DZ|3530|-114
Uwajima||JP|3322|13256
Ejura||GH|739|-136
Poyang||CN|2899|11667
Yongfeng||CN|2745|11217
Lahraouyine||MA|3354|-753
Kopeysk||RU|5512|6162
Eha Amufu||NG|666|776
Fatehābād|Fatehabad|IN|2952|7546|Haryana
Bāpatla|Bapatla|IN|1590|8047
Södertälje|Soedertaelje|SE|5920|1763
Gongchangling||CN|4112|12345
Beypore||IN|1117|7581
Bir el Ater||DZ|3474|806
Jimo||CN|3639|12046
Malumfashi||NG|1179|762
Cổ Đô|Co GJo|VN|2128|10536|Hanoi
Janaúba|Janauba|BR|-1580|-4331
Koppal||IN|1535|7615
Buenavista||PH|898|12541
Al Qanāyāt|Al Qanayat|EG|3062|3146
Pala||TD|936|1491
Tongyeong||KR|3485|12843
Badvel||IN|1475|7906
Antanifotsy||MG|-1965|4732
Dialakorodji||ML|1270|-796
Sherwood Park||CA|5352|-11332
Dādri|Dadri|IN|2855|7755
Chingford||GB|5163|0
Samar||UA|4863|3526
Thenkasi||IN|896|7732
New Braunfels||US|2970|-9812
Pabianice||PL|5166|1935
Altamura||IT|4083|1655
Berekum||GH|745|-258
Suratgarh||IN|2932|7390
Santa María Chimalhuacán|Santa Maria Chimalhuacan|MX|1942|-9895
Mariano||PH|883|12512
Auraiya||IN|2647|7951
Lamezia Terme||IT|3896|1631
Vol’sk|Vol'sk|RU|5204|4738
Bailundo||AO|-957|1599
Halmstad||SE|5667|1286
Cherry Hill||US|3993|-7503|New Jersey
Baiquan||CN|4761|12608
Beloretsk||RU|5396|5840
Palani||IN|1045|7752
Benidorm||ES|3854|-13
Contramaestre||CU|2030|-7624
Nabeul||TN|3646|1074
Ishimbay||RU|5345|5604
Alamata||ET|1242|3956
Capanema||BR|-120|-4718|Pará
Pagar Alam||ID|-403|10325
Grande Prairie||CA|5517|-11880
Linares||MX|2486|-9957
Bayramaly||TM|3762|6217
Jiangyan||CN|3251|12014
Maidenhead||GB|5152|-72
Shiguai||CN|4071|11029
Faro||PT|3702|-793
Maebaru-chūō|Maebaru-chuo|JP|3356|13020
Eniwa||JP|4289|14158
Flagstaff||US|3520|-11165
Rittō|Ritto|JP|3503|13600
Chivacoa||VE|1016|-6889
Farroupilha||BR|-2922|-5135
Anan||JP|3392|13465
Martil||MA|3562|-528
Danao||PH|1052|12403|Central Visayas
Gniezno||PL|5253|1758
Brumado||BR|-1420|-4167
Alphen aan den Rijn||NL|5213|466
Kadirli||TR|3737|3610
Goya||AR|-2914|-5926
Châu Đốc|Chau GJoc|VN|1070|10512
Phaya Thai||TH|1378|10054
Dārāb|Darab|IR|2875|5454
Şirvan|Sirvan|AZ|3994|4893
Schweizer-Reneke||ZA|-2719|2533
Adler||RU|4343|3992
Dimbokro||CI|665|-471
Fuyang||CN|3005|11995|Zhejiang
Faranah||GN|1004|-1074
Haining||CN|3054|12069
Alcalá de Guadaira|Alcala de Guadaira|ES|3734|-584
Shankou||CN|2160|10972
Chapayevsk||RU|5298|4971
Stafford||GB|5281|-212
Mauban||PH|1419|12173
Tsurugashima||JP|3596|13940
Nallūr|Nallur|IN|1110|7739
Taungdwingyi||MM|2001|9555
Inaruwa||NP|2661|8715
Indang||PH|1420|12088
Muncie||US|4019|-8539
Mineiros||BR|-1757|-5255
Pan’an|Pan'an|CN|3475|10511
Grajaú|Grajau|BR|-582|-4614
Cahama||AO|-1629|1431
Bamberg||DE|4990|1090
Khāliş|Khalis|IQ|3381|4453
Ayvalık|Ayvalik|TR|3932|2669
Uxbridge||GB|5155|-48
Baikonur||KZ|4562|6332
Shubarsu||KZ|4249|6941
Rabwah||PK|3176|7291
Fordon||PL|5315|1817
Vikindu||TZ|-701|3930
Raha||ID|-484|12272
Duyên Hải|Duyen Hai|VN|963|10649
Weston||US|2610|-8040|Florida
Imola||IT|4436|1171
Aigáleo|Aigaleo|GR|3798|2368
Izmayil||UA|4535|2884
Mengcheng Chengguanzhen||CN|3327|11657
San Joaquín|San Joaquin|VE|1026|-6779
Abhar||IR|3615|4922
Xinhe||CN|3692|11959|Shandong
Moquegua||PE|-1720|-7094
Shima||CN|2899|10592|Chongqing
Güira de Melena|Gueira de Melena|CU|2280|-8251
Chamrajnagar||IN|1192|7694
Mertoyudan||ID|-752|11023
Consolación del Sur|Consolacion del Sur|CU|2251|-8351
Mīthepur|Mithepur|IN|2850|7732
Vaasa||FI|6310|2162
Segamat||MY|251|10282
Rājbirāj|Rajbiraj|NP|2654|8675
Ciro||ET|783|3823
Mérignac|Merignac|FR|4484|-65
Bondowoso||ID|-791|11382
Satpayev||KZ|4790|6754
Santa Cruz de Mara||VE|1079|-7169
Māngrol|Mangrol|IN|2112|7011|Gujarat
Kahror Pakka||PK|2962|7191
Kladno||CZ|5015|1410
Kaura Namoda||NG|1259|659
Basavakalyan||IN|1787|7695
Planeta Rica||CO|841|-7559
Āsosa|Asosa|ET|1007|3453
Las Piedras||UY|-3473|-5622
Pul Pehlad||IN|2850|7729
Tacarigua||VE|1009|-6792
Abū ‘Arīsh|Abu 'Arish|SA|1697|4283
Khāsh|Khash|IR|2822|6122
Fengping||CN|2440|9852|Yunnan
Brossard||CA|4545|-7347
Chāībāsa|Chaibasa|IN|2255|8580
Dougnane||SN|1496|-1687
Tournai||BE|5061|339
Yokota||JP|3575|13938
Linares||CL|-3585|-7159
Rhondda||GB|5166|-345
Biguaçu|Biguacu|BR|-2749|-4866
Karonga||MW|-993|3393
Frederick||US|3941|-7741
Fuefuki||JP|3564|13864
Frontera||MX|2693|-10145|Coahuila
Minamiarupusu||JP|3561|13846
Villa Carlos Paz||AR|-3142|-6449
Pasco||US|4624|-11910
Mobārakeh|Mobarakeh|IR|3235|5150
Thanlyin||MM|1677|9625
Dobrich||BG|4356|2783
Chengxian Chengguanzhen||CN|3375|10573
Pittsburg||US|3803|-12188|California
Luquembo||AO|-1074|1772
Núi Thành|Nui Thanh|VN|1543|10866
Sayyān|Sayyan|YE|1517|4432
Tripunittura||IN|994|7633
Bongabon||PH|1563|12114
Gujar Khan||PK|3325|7330
Xininglu||CN|4434|8490
Chuhar Kana||PK|3175|7380
Palatine||US|4211|-8803
Kampung Baru Balakong||MY|303|10175
Toyoake||JP|3504|13700
Bitola||MK|4103|2134
Ambovombe||MG|-2518|4609
Shājāpur|Shajapur|IN|2343|7628
Anseong||KR|3701|12727
Xuantan||CN|2921|10557
Jiehu||CN|3554|11846
Bargny||SN|1470|-1723
Ōdate|Odate|JP|4027|14056
Suwałki|Suwalki|PL|5411|2293
Mettupalayam||IN|1130|7693
North Richland Hills||US|3283|-9723
San Leonardo||PH|1536|12096
Union City||US|4078|-7402|New Jersey
Kissimmee||US|2830|-8142
Linjiang||CN|4181|12691|Jilin
Hunedoara||RO|4575|2290
Sunām|Sunam|IN|3013|7580
Tantou||CN|2603|11960|Fujian
Bhawānipatna|Bhawanipatna|IN|1991|8317
Sōja|Soja|JP|3468|13375
Mindelo||CV|1689|-2498
Ostend||BE|5122|293
Nganjuk||ID|-761|11190
Sint-Niklaas||BE|5117|414
Calauag||PH|1396|12229
Xiaoshi||CN|4130|12412
Ziauddin Pur||IN|2871|7728
Lençóis Paulista|Lencois Paulista|BR|-2260|-4880
Boconó|Bocono|VE|925|-7025
Magalang||PH|1522|12066
Ihnāsyā al Madīnah|Ihnasya al Madinah|EG|2909|3094
Jamkhandi||IN|1650|7529
Bogale||MM|1629|9540
Güines|Gueines|CU|2284|-8203
Royal Tunbridge Wells||GB|5113|26
Walnut Creek||US|3791|-12206
Ad Dilinjāt|Ad Dilinjat|EG|3083|3054
Koson||UZ|3904|6558
Cantaura||VE|931|-6436
Granada||CO|355|-7371
Inongo||CD|-193|1829
Hoorn||NL|5264|506
Basmat||IN|1933|7716
Libon||PH|1330|12344
Assen||NL|5300|656
Chulucanas||PE|-509|-8016
Tuymazy||RU|5461|5371
Taj Pul||IN|2849|7731
Enugu-Ukwu||NG|617|701
Cordova||US|3516|-8978
Moriya||JP|3593|14000
Itō|Ito|JP|3497|13908
Yachimata||JP|3565|14032
Cabedelo||BR|-698|-3483
Venâncio Aires|Venancio Aires|BR|-2961|-5219
Ponferrada||ES|4255|-660
Itapecuru Mirim||BR|-339|-4436
Jinjiang||CN|1974|11001|Hainan
Lupon||PH|690|12601
Gion||JP|3443|13247
Idah||NG|711|674
Yunmen||CN|3008|10632
Lys’va|Lys'va|RU|5811|5781
Knysna||ZA|-3404|2305
Wushan||CN|3472|10489|Gansu
Kayamkulam||IN|918|7650
Mount Vernon||US|4091|-7384|New York
Darya Khan||PK|3178|7110
Dharmapuri||IN|1213|7816
Heishan||CN|4169|12211
Conroe||US|3031|-9546
Borisoglebsk||RU|5137|4210
Obonoma||NG|471|679
Dothan||US|3122|-8539
Sosnovyy Bor||RU|5990|2909
Feodosiya||UA|4503|3538
Aschaffenburg||DE|4998|915
Bouïra|Bouira|DZ|3637|390
Chinchiná|Chinchina|CO|498|-7560
Ouricuri||BR|-788|-4008
Tsuruga||JP|3565|13606
Hämeenlinna|Haemeenlinna|FI|6100|2446
Waterloo||US|4249|-9234
Tanauan||PH|1409|12115|Calabarzon
Pengcheng||CN|3643|11417
Wenjiang||CN|2839|10456
Al Balyanā|Al Balyana|EG|2624|3200
Rivas-Vaciamadrid||ES|4033|-351
Sheki||AZ|4119|4717
Nakivale Refugee Camp||UG|-74|3100
Maple Grove||US|4507|-9346
Baranoa||CO|1079|-7492
Shima||CN|2445|11781|Fujian
Aparri||PH|1836|12164
Bīsalpur|Bisalpur|IN|2829|7980
Peruíbe|Peruibe|BR|-2432|-4700
Ninghai||CN|2929|12142|Zhejiang
Framingham||US|4228|-7142
San Isidro||PE|-1210|-7704
Icó|Ico|BR|-640|-3886
Sabae||JP|3595|13618
Al Faḩāḩīl|Al Fahahil|KW|2908|4813
Saldanha||ZA|-3301|1794
Adrar||DZ|2787|-29
Issia||CI|649|-659
Dolgoprudnyy||RU|5595|3750
Formiga||BR|-2046|-4543
Söke|Soeke|TR|3775|2741
Altagracia de Orituco||VE|986|-6638
Nghĩa Lộ|Nghia Lo|VN|2160|10452
Attili||IN|1670|8160
Ina||JP|3583|13795
Redondo Beach||US|3385|-11839
Corby||GB|5250|-69
Aïn Harrouda|Ain Harrouda|MA|3364|-745
Guiglo||CI|654|-749
Cadereyta Jiménez|Cadereyta Jimenez|MX|2559|-10000
Majadahonda||ES|4047|-387
Bossier City||US|3252|-9373
Cumbum||IN|974|7728|Tamil Nadu
Morón|Moron|VE|1049|-6820
Neubrandenburg||DE|5356|1326
Artemisa||CU|2281|-8276
Valle de Santiago||MX|2039|-10119
Sanlúcar de Barrameda|Sanlucar de Barrameda|ES|3678|-635
Bir el Djir||DZ|3572|-55
Bungoma||KE|56|3456
Macenta||GN|854|-947
Amparo||BR|-2270|-4676
Munnar||IN|1009|7706
Balanbale||SO|577|4576
Panipat Taraf Makhdum Zadgan||IN|2942|7699
Cadereyta||MX|2558|-9998
Bourges||FR|4708|240
Yorba Linda||US|3389|-11781
Nābha|Nabha|IN|3038|7615
Ardeşen|Ardesen|TR|4119|4098
Chaihe||CN|4476|12968
Budyonnovsk||RU|4478|4417
Bihāt|Bihat|IN|2543|8602
Minggang||CN|3246|11405
Tangzhai||CN|3443|11659
Xunyang||CN|3282|10937
Barberton||ZA|-2579|3105
Samāstipur|Samastipur|IN|2586|8578
Calbayog City||PH|1207|12460
Belogorsk||RU|5091|12851
Hashima||JP|3533|13668
Kāranja|Karanja|IN|2048|7749
Stróvolos|Strovolos|CY|3515|3333
Campiña|Campina|ES|3822|-298
Yanghe||CN|3828|10625|Ningxia
Gode||ET|595|4355
Concepción del Uruguay|Concepcion del Uruguay|AR|-3248|-5823
San Mateo Atenco||MX|1926|-9953
Nahariyya||IL|3301|3510
Angat||PH|1493|12103
Woodbury||US|4492|-9296
San Fernando||PE|-840|-7454
Tanjung Selor||ID|284|11737
Conceição do Coité|Conceicao do Coite|BR|-1156|-3928
Dongfeng||CN|4267|12553
Roman||RO|4692|2693
Sītāmarhi|Sitamarhi|IN|2659|8549
Bârlad|Barlad|RO|4623|2767
Blagoevgrad||BG|4201|2310
Deva||RO|4588|2290
Kamuli||UG|95|3312
Xo‘jayli Shahri|Xo'jayli Shahri|UZ|4241|5945
Rājsamand|Rajsamand|IN|2507|7388
Kaga||JP|3630|13633
Tamano||JP|3452|13395
Quillota||CL|-3288|-7125
Eau Claire||US|4481|-9150
Jiang’an|Jiang'an|CN|2873|10507
Baladrūz|Baladruz|IQ|3370|4508
Saraburi||TH|1453|10092
Ishim||RU|5611|6949
Zhenlai||CN|4585|12320
Waldorf||US|3862|-7694
Dessau||DE|5184|1225
Malkāpur|Malkapur|IN|2089|7620|Maharashtra
La Carlota||PH|1042|12292
Santo Domingo Tehuantepec||MX|1632|-9524
Shuangfengqiao||CN|2972|10663
Apac||UG|198|3254
Dāmghān|Damghan|IR|3617|5434
Mococa||BR|-2147|-4700
Hwadae||KP|4084|12950
Ji’an|Ji'an|CN|4113|12619|Jilin
Songjianghe||CN|4219|12748
Ede||NL|5203|566
Davis||US|3854|-12174
Subic||PH|1488|12023
Şırnak|Sirnak|TR|3751|4245
Tsushima||JP|3517|13672|Aichi
Yan Besar||MY|580|10037
Pālang|Palang|BD|2322|9035
Modāsa|Modasa|IN|2346|7330
Glen Burnie||US|3916|-7662
Banepā|Banepa|NP|2763|8552
Agbor||NG|625|619
Camarillo||US|3422|-11904
Jaisalmer||IN|2692|7090
Xaçmaz|Xacmaz|AZ|4146|4881
Luorong||CN|2441|10961
Tomé-Açu|Tome-Acu|BR|-242|-4815
Kovel||UA|5122|2470
Victoria||US|2881|-9700
Trapani||IT|3802|1254
Paignton||GB|5044|-357
Rosales||PH|1589|12063
Lüeyang Chengguanzhen|Lueeyang Chengguanzhen|CN|3333|10615
Tejen||TM|3738|6051
Gaithersburg||US|3914|-7720
Babati||TZ|-422|3575
Shorkot||PK|3191|7088
Wenling||CN|2838|12138
Chaguanas||TT|1052|-6142
Buldāna|Buldana|IN|2053|7618
Montemorelos||MX|2519|-9983
Omīdīyeh|Omidiyeh|IR|3076|4970
Liepāja|Liepaja|LV|5650|2101
Huajing||CN|3112|12145
Dhenkānāl|Dhenkanal|IN|2066|8560
Ezza-Ohu||NG|644|808
Ixtapa-Zihuatanejo||MX|1764|-10155
Rossendale||GB|5368|-228
Fuqing||CN|2573|11937
Urun-Islāmpur|Urun-Islampur|IN|1705|7427
Caohe||CN|3023|11543
Eskilstuna||SE|5937|1651
Jacksonville||US|3475|-7743|North Carolina
Kiyosu||JP|3522|13683
Kostyantynivka||UA|4853|3771
Gaoliu||CN|3680|11850|Shandong
Gopālganj|Gopalganj|IN|2647|8444
City of Isabela||PH|670|12197
Breu Branco||BR|-400|-4951
Bongaigaon||IN|2648|9056
Xinzhou||CN|1971|10931|Hainan
Zadar||HR|4412|1523
Sangamner||IN|1957|7421
San Luis||CU|2019|-7585
Caicara del Orinoco||VE|764|-6617
Pingzhuang||CN|4204|11929
South San Francisco||US|3765|-12241
Sousa||BR|-676|-3823
Kstovo||RU|5615|4420
Shiojiri||JP|3610|13797
Lippstadt||DE|5167|834
Oum el Bouaghi||DZ|3588|711
Tomaszów Mazowiecki|Tomaszow Mazowiecki|PL|5153|2001
Tabatinga||BR|-423|-6994
Tianliu||CN|3700|11878
Minchinabad||PK|3016|7357
Lushar||CN|3648|10156
Ödemiş|OEdemis|TR|3823|2797
Wanggou||CN|3467|11649
Fengkou||CN|3008|11333
Néa Ionía|Nea Ionia|GR|3804|2376|Attica
Hāveri|Haveri|IN|1479|7540
Dolores Hidalgo||MX|2116|-10093
Shajing Town||CN|2274|11381
Kenner||US|2999|-9024
Melati||ID|-773|11037
Santa Cruz Xoxocotlán|Santa Cruz Xoxocotlan|MX|1703|-9674
Aalen||DE|4884|1009
Washington||GB|5490|-152
Saint-Nazaire||FR|4728|-222
Fukutsu||JP|3378|13049
Przemyśl|Przemysl|PL|4978|2277
Estepona||ES|3643|-515
Nunukan||ID|414|11765
Mannargudi||IN|1067|7945
Dinslaken||DE|5156|674
Nizhyn||UA|5105|3189
Rockville||US|3908|-7715
Liuhe||CN|4228|12575
Jackson||US|3561|-8881|Tennessee
Embu-Guaçu|Embu-Guacu|BR|-2383|-4681
Târgovişte|Targoviste|RO|4493|2546
Kashima-shi||JP|3597|14064
Abū al Maţāmīr|Abu al Matamir|EG|3091|3017
Yuba City||US|3914|-12162
Hanyin Chengguanzhen||CN|3289|10850
Tataouine||TN|3293|1045
Jhālāwār|Jhalawar|IN|2460|7616
Solna||SE|5936|1800
Aleksin||RU|5450|3707
Portland||US|4366|-7026|Maine
Sidi Aïssa|Sidi Aissa|DZ|3589|377
Palo Alto||US|3744|-12214
Saiki||JP|3295|13190
Wacheng Neighborhood||CN|3378|11452
Seinäjoki|Seinaejoki|FI|6279|2283
Tarn Taran||IN|3145|7493
General Pico||AR|-3566|-6376
Neuwied||DE|5043|747
Ferrol||ES|4348|-823
Casas Adobes||US|3232|-11100
Phúc Lợi|Phuc Loi|VN|2105|10593
Bajos de Haina||DO|1842|-7003
Marysville||US|4805|-12218|Washington
Duoba||CN|3666|10153
Siddipet||IN|1810|7885
Unna||DE|5154|769
Shaozhuang||CN|3675|11832
Dambulla||LK|786|8065
Trang||TH|756|9961
Baní|Bani|DO|1828|-7033
Sayhāt|Sayhat|SA|2648|5005
Tēpī|Tepi|ET|720|3545
Bakıxanov|Bakixanov|AZ|4042|4997
Karlskrona||SE|5616|1559
Dinalupihan||PH|1488|12045
Bellampalli||IN|1906|7949
Focșani|Focsani|RO|4570|2718
South Jordan||US|4056|-11193
Santa Cruz||PH|1577|11991|Central Luzon
Tailai||CN|4639|12341
Lishi||CN|2908|10626
Quartu Sant'Elena||IT|3923|925
La Mohammedia||TN|3667|1016
Jidd Ḩafş|Jidd Hafs|BH|2622|5055
Chengyang||CN|3558|11883
Sanchazi||CN|4208|12660
Fort McMurray||CA|5673|-11138
Kurihara||JP|3875|14100
Daxu||CN|3428|11755
Oshkosh||US|4402|-8854
Ramos Arizpe||MX|2554|-10095
Aflao||GH|612|119
Qaraqash||CN|3727|7973
Barbil||IN|2210|8538
Taihe||CN|3010|10605
Koratla||IN|1882|7871
North Little Rock||US|3477|-9227
Lianyuan||CN|2769|11166
Goba||ET|702|3998
Stalowa Wola||PL|5058|2205
Mansehra||PK|3433|7320
Sokaraja||ID|-746|10929
Camaquã|Camaqua|BR|-3085|-5181
Smila||UA|4923|3188
Wuxi||CN|2658|11186|Hunan
Folkestone||GB|5108|117
Qipan||CN|3424|11822
Plauen||DE|5050|1214
Napier||NZ|-3949|17691
Hod HaSharon||IL|3216|3489
San Antonio del Táchira|San Antonio del Tachira|VE|781|-7244
Rishīkesh|Rishikesh|IN|3011|7829
Kungur||RU|5741|5697
Kituku||CD|-758|3021
Castelldefels||ES|4128|197
Goyerkāta|Goyerkata|IN|2670|8903
Klintsy||RU|5276|3224
Tōgane|Togane|JP|3555|14037
Tangxiang||CN|2970|10572
Neryungri||RU|5666|12472
Huinan||CN|4262|12626
Bayonne||US|4067|-7411
Hounslow||GB|5147|-36
Besbes||DZ|3670|785
Eagan||US|4480|-9317
Beimeng||CN|3660|11950
Leninogorsk||RU|5460|5245
Cataguases||BR|-2139|-4270
Bergen op Zoom||NL|5150|429
Delray Beach||US|2646|-8007
Algueirão|Algueirao|PT|3880|-934
Loures||PT|3883|-917
Rajin||KP|4226|13028
Granby||CA|4540|-7273
Marondera||ZW|-1819|3155
Gama||AO|-857|1348
Luoyang||CN|2496|11868|Fujian
Mandamarri||IN|1897|7947
Jesus Maria||PE|-1207|-7704
Muling||CN|4492|13052
Viladecans||ES|4131|201
Castellammare di Stabia||IT|4070|1449
Cheria||DZ|3527|775
Kasungu||MW|-1303|3348
Qionghu||CN|2884|11236
I‘zāz|I'zaz|SY|3659|3705
Thái Hòa|Thai Hoa|VN|1892|10497
Camucuio||AO|-1411|1324
Gamping Lor||ID|-780|11033
Nikki||BJ|994|321
Tanjong Malim||MY|368|10152
Oued Lill||TN|3683|1004
Beruniy||UZ|4169|6075
Huanan||CN|4624|13055
Tissemsilt||DZ|3561|181
Wamena||ID|-410|13895
Gukovo||RU|4805|3993
Sagunto||ES|3968|-27
Morón|Moron|CU|2211|-7863
Puliyankudi||IN|917|7740
Zamość|Zamosc|PL|5072|2325
Xiaolingwei||CN|3203|11885
Ambilobe||MG|-1320|4905
Johnson City||US|3631|-8235
Kitamoto||JP|3603|13954
Gwa||MM|1759|9458
Ţurayf|Turayf|SA|3167|3866
Calapan||PH|1341|12118
Johor Jaya||MY|154|10381
Kherson||UA|4664|3261
Ganshui||CN|2874|10671
Dale City||US|3864|-7731
Namyang-nodongjagu||KP|4295|12986
Silvan||TR|3814|4101
Salgueiro||BR|-807|-3912
Lesosibirsk||RU|5824|9248
Cedar Park||US|3051|-9782
Jablah||SY|3536|3593
Niitsu-honchō|Niitsu-honcho|JP|3780|13912
Lahat||ID|-379|10354
Tanabe||JP|3482|13577|Kyoto
Rotorua||NZ|-3814|17625
Duramē|Durame|ET|723|3788
Yaoji||CN|3407|11782
Qiantang||CN|3018|10632
Vilanova i la Geltrú|Vilanova i la Geltru|ES|4122|173
Mengyin||CN|3571|11793
Palín|Palin|GT|1440|-9070
Lichtenburg||ZA|-2615|2616
Tatabánya|Tatabanya|HU|4759|1838
Jietou||CN|2543|9865
Saint Cloud||US|4556|-9416|Minnesota
Ellicott City||US|3927|-7680
Xiangcheng||CN|3385|11349|Henan
Palāsa|Palasa|IN|1877|8441
Bayiji||CN|3427|11768
Finchley||GB|5160|-20
Laguna Niguel||US|3352|-11771
Polewali||ID|-343|11934
Chegutu||ZW|-1813|3014
Myŏngch’ŏn|Myongch'on|KP|4107|12943
Saint Charles||US|3878|-9048|Missouri
União dos Palmares|Uniao dos Palmares|BR|-916|-3603
Harlingen||US|2619|-9770
Shangkou||CN|3697|11888
Polevskoy||RU|5644|6019
Pavia||IT|4519|916
Ligezhuang||CN|3636|12014
Mitoyo||JP|3421|13367
Gohāna|Gohana|IN|2914|7670
Pulivendla||IN|1442|7823
Từ Sơn|Tu Son|VN|2110|10597
Wrexham||GB|5305|-299
Quwaysinā|Quwaysina|EG|3056|3116
Chengalpattu||IN|1269|7998
Dashitou||CN|4331|12851
Rovaniemi||FI|6650|2569
San Ildefonso||PH|1508|12094
San Miguel||PH|1514|12098|Central Luzon
Huanghua||CN|3589|11946
Kędzierzyn-Koźle|Kedzierzyn-Kozle|PL|5035|1823
Ipixuna do Pará|Ipixuna do Para|BR|-256|-4750
Tulcea||RO|4518|2881
Qingyang||CN|3750|12126|Shandong
Wadgaon Kolhati||IN|1984|7524
Babu||CN|2442|11152
Souq Sebt Oulad Nemma||MA|3230|-670
Barreirinhas||BR|-276|-4283
Chivilcoy||AR|-3490|-6002
Lādnūn|Ladnun|IN|2765|7440
Ioánnina|Ioannina|GR|3966|2085
Tupã|Tupa|BR|-2193|-5051
Wufeng||TW|2406|12070
Fleetwood||CA|4917|-12280
Bom Jesus da Lapa||BR|-1326|-4342
Nūrābād|Nurabad|IR|3407|4797|Lorestan Province
Coroatá|Coroata|BR|-413|-4412
Korba||TN|3658|1086
Basirpur||PK|3058|7384
Yebaishou||CN|4140|11964
Huaiyuan Chengguanzhen||CN|3296|11717
San Clemente||US|3343|-11761
West Lynchburg||US|3740|-7918
Iganga||UG|61|3347
Middletown||US|4039|-7412|New Jersey
Burām|Buram|SD|1086|2516
Dār Kulayb|Dar Kulayb|BH|2607|5050
Afgooye||SO|214|4512
Torremolinos||ES|3662|-450
Sattahip||TH|1267|10090
Sokhumi||GE|4301|4099
Supaul||IN|2612|8660
Ellesmere Port Town||GB|5328|-290
Narok||KE|-108|3587
Fīrūzābād|Firuzabad|IR|2884|5257
Framingham Center||US|4230|-7144
Dancheng||CN|3364|11518
Itapoã|Itapoa|BR|-1575|-4777|Federal District
Colmar||FR|4808|736
Ārān Bīdgol|Aran Bidgol|IR|3406|5148
Głogów|Glogow|PL|5166|1608
Tendō|Tendo|JP|3835|14037
Torquay||GB|5046|-353
Bāqershahr|Baqershahr|IR|3553|5140
Bianzhuang||CN|3485|11804
Aïn M’Lila|Ain M'Lila|DZ|3604|657
Meleuz||RU|5296|5593
Ban Khoan||LA|2035|10009
Tultepec||MX|1968|-9913
Suyangshan||CN|3439|11776
Kumertau||RU|5276|5579
Gangārāmpur|Gangarampur|IN|2540|8853
Ramanathapuram||IN|937|7883
Herten||DE|5160|714
Jagraon||IN|3079|7547
Schenectady||US|4281|-7394
Perai||MY|538|10038
Urgut Shahri||UZ|3942|6726
Sinnar||IN|1985|7400
Hepingjie||CN|4206|12692
Salamá|Salama|GT|1510|-9032
Kopargaon||IN|1988|7448
Skhirate||MA|3385|-703
Nioko I||BF|1240|-144
Tulungagung||ID|-807|11190
Liuxin||CN|3437|11712
Capelle aan den IJssel||NL|5193|458
Gushikawa||JP|2636|12787
Caoqiao||CN|3434|11811
Manhiça|Manhica|MZ|-2540|3281
Alīpur Duār|Alipur Duar|IN|2648|8952
Belize City||BZ|1750|-8820
Lala Musa||PK|3270|7396
Slavyansk-na-Kubani||RU|4525|3812
Longshan||CN|2460|9870|Yunnan
Irpin||UA|5052|3024
Januária|Januaria|BR|-1548|-4437
Fengrun||CN|3983|11814
Cheyenne||US|4114|-10482
Lalmonirhat||BD|2592|8945
Aquiraz||BR|-390|-3839
Tandur||IN|1725|7758
Ambarawa||ID|-726|11040
Ouezzane||MA|3480|-558
Kalush||UA|4902|2437
Villasis||PH|1590|12059
Estância|Estancia|BR|-1127|-3744
Broomfield||US|3992|-10509
Ames||US|4203|-9362
Shawnee||US|3904|-9472|Kansas
Mecheria||DZ|3354|-28
Maués|Maues|BR|-338|-5772
Kunyang||CN|2767|12057
Bezerros||BR|-823|-3580
Bāzārak|Bazarak|AF|3531|6952
Ganda||AO|-1302|1464
Patuakhali||BD|2237|9035
Cricklewood||GB|5156|-22
King Faisal Military City||SA|2845|4597
Itauguá|Itaugua|PY|-2539|-5735
Pampatar||VE|1100|-6379
Conway||US|3509|-9244|Arkansas
Embu||KE|-54|3746
Sumusţā al Waqf|Sumusta al Waqf|EG|2892|3085
Tianzhuang||CN|3680|11974
Villa del Rosario||CO|783|-7247
East Orange||US|4077|-7420
Khulm||AF|3670|6770
Gitega||BI|-343|2992
Sodegaura||JP|3541|14002
Bodītī|Boditi|ET|697|3787
Busia||UG|47|3409
Oas||PH|1326|12350
Kolonnawa||LK|693|7988
Azul||AR|-3678|-5986
Loughborough||GB|5277|-120
Herford||DE|5211|867
Lingao||CN|1991|10969
Hita||JP|3332|13094
Igarapé Miri|Igarape Miri|BR|-198|-4896
Tongaat||ZA|-2957|3112
Skokie||US|4203|-8773
Shikang||CN|2177|10932
Massa||IT|4404|1014
Grevenbroich||DE|5109|658
Čair|Cair|MK|4202|2144
Tecate||MX|3257|-11663
Dishnā|Dishna|EG|2612|3247
Rechytsa||BY|5236|3039
Khatauli||IN|2928|7773
Weimar||DE|5098|1133
Bertioga||BR|-2385|-4614
Habirbāri|Habirbari|BD|2432|9040
Hwawŏn|Hwawon|KR|3580|12850
Fenggang||CN|2755|11621
Vīrarāghavapuram|Viraraghavapuram|IN|1307|8011
Ahlat||TR|3875|4248
Asahi||JP|3572|14065
West Bloomfield Township||US|4257|-8338
Tamarac||US|2621|-8025
Yendi||GH|944|-1
Siuri||IN|2391|8753
Rāipur|Raipur|BD|2304|9077
Itaberaba||BR|-1253|-4031
Meulaboh||ID|414|9613
Dondo||AO|-968|1443|Cuanza Norte
Dondo||AO|-905|1532|Cuanza Norte
Malanville||BJ|1187|338
Usta Muhammad||PK|2818|6804
Youngstown||US|4110|-8065
Taunton||GB|5101|-310
Tomigusuku||JP|2619|12768
Talavera||PH|1559|12092
Chacao||VE|1050|-6685
Guasdualito||VE|724|-7073
Crotone||IT|3908|1713
Lodi||US|3813|-12127|California
La Línea de la Concepción|La Linea de la Concepcion|ES|3617|-535
Picheng||CN|3447|11797
Greenville||US|3485|-8239|South Carolina
Renzhao||CN|3664|12020
Kotikawatta||LK|693|7991
Haskovo||BG|4193|2556
Puerto Madryn||AR|-4277|-6504
Fujioka||JP|3625|13907|Gunma
Muncar||ID|-843|11433
Bīna|Bina|IN|2417|7819|Madhya Pradesh
Koboko||UG|341|3096
Pālitāna|Palitana|IN|2153|7182
Taman Senawang Indah||MY|269|10199
Changli||CN|3971|11916
Yanagawa||JP|3317|13040
Afragola||IT|4092|1431
Preaek Prasab||KH|1235|10604
Itamaraju||BR|-1704|-3953
Afula||IL|3261|3529
Akşehir|Aksehir|TR|3836|3142
Sahuayo de Morelos||MX|2006|-10272
Celina||US|3332|-9678
Chaumu||IN|2717|7572
Bandar Seri Begawan||BN|489|11494
Kaihua||CN|2337|10428
Yunmeng Chengguanzhen||CN|3106|11377
Tikhoretsk||RU|4585|4012
Gelang Patah||MY|145|10359
Bantul||ID|-789|11033
Waterlooville||GB|5088|-103
Yangzhou||CN|3322|10754|Shaanxi
Sandefjord||NO|5913|1022
Imaichi||JP|3672|13968
Rossosh’|Rossosh'|RU|5112|3851|Voronezh Oblast
Montenegro||BR|-2969|-5146
Maison Blanche||FR|4883|235
Gimbi||ET|917|3583
Sheptytskyi||UA|5039|2424
Tamana||JP|3295|13057
Enrique B. Magalona||PH|1088|12298
Kaposvár|Kaposvar|HU|4637|1780
Mansfield||US|3256|-9714|Texas
Hālol|Halol|IN|2250|7347
T’aet’an-ŭp|T'aet'an-up|KP|3809|12530
Taloqan||AF|3674|6953
Ongjin||KP|3793|12536
Punta Alta||AR|-3888|-6208
Kodār|Kodar|IN|1700|7997
Tuapse||RU|4410|3908
Alba Iulia||RO|4607|2358
Kerpen||DE|5087|670
Skanes||TN|3577|1079
Santa Cruz||US|3697|-12203
Pico Rivera||US|3398|-11810
Bāngarda Chhota|Bangarda Chhota|IN|2274|7581
Tshela||CD|-500|1295
Madera||US|3696|-12006
Vacaria||BR|-2851|-5093
Qinggang||CN|4670|12609|Heilongjiang
Uga||NG|594|708
Fria||GN|1037|-1358
Tādepalle|Tadepalle|IN|1648|8060
Koulikoro||ML|1286|-756
Tirupattur||IN|1249|7857
Janesville||US|4268|-8902
Surubim||BR|-783|-3575
Ali Mendjeli||DZ|3625|657
Boryspil||UA|5035|3095
West Des Moines||US|4158|-9371
Villa Elisa||PY|-2537|-5759
Aleksandrov||RU|5640|3871
Narutochō-mitsuishi|Narutocho-mitsuishi|JP|3420|13461
Santiago||PE|-1353|-7198
Sibi||PK|2954|6788
Molina de Segura||ES|3805|-121
Ihnāsīyah|Ihnasiyah|EG|2909|3102
Mutengene||CM|409|931
Chinnachowk||IN|1448|7884
Bishnupur||IN|2307|8732
Paterna||ES|3950|-44
Āmūr|Amur|IN|1879|7828
Palaió Fáliro|Palaio Faliro|GR|3793|2370
Wik’ro|Wik'ro|ET|1380|3960
Polomolok||PH|622|12506
Ensenada||AR|-3486|-5791
Baheri||IN|2877|7950
Nawalgarh||IN|2785|7527
Paranoá|Paranoa|BR|-1578|-4778
Montebello||US|3401|-11811
Ānaiyūr|Anaiyur|IN|996|7811
Camocim||BR|-290|-4084
Kunnamkulam||IN|1065|7607
Tulangan Utara||ID|-747|11265
Bognor Regis||GB|5078|-68
Ambanja||MG|-1367|4845
Colón|Colon|CU|2272|-8090
Rāghogarh|Raghogarh|IN|2444|7720
San Antonio de Los Altos||VE|1039|-6695
Tohāna|Tohana|IN|2971|7590
Kangar||MY|644|10020
Valence||FR|4493|491
Newtownabbey||GB|5466|-591
Cosenza||IT|3930|1625
Quimper||FR|4800|-410
Pateros||PH|1454|12107
San Pedro de Copán|San Pedro de Copan|HN|1462|-8887
Thành Phố Uông Bí|Thanh Pho Uong Bi|VN|2103|10677
Dengbu||CN|2821|11682
Pindi Gheb||PK|3324|7226
Piripiri||BR|-427|-4178
Machakos||KE|-152|3727
Kulai||MY|166|10360
Fulda||DE|5055|968
Yangcun||CN|3936|11706
Zhicheng||CN|3101|11991|Zhejiang
Shendi||SD|1669|3343
Magong||TW|2357|11959
Mpika||ZM|-1183|3145
Boké|Boke|GN|1093|-1429
Georgetown||US|3063|-9768|Texas
Mangai||CD|-402|1953
As Safīrah|As Safirah|SY|3608|3737
Lulou||CN|3472|11677
‘Alemaya|'Alemaya|ET|939|4201
Bongor||TD|1028|1537
Kanchanaburi||TH|1400|9955
Jatani||IN|2016|8571
Chokwé|Chokwe|MZ|-2453|3298
Alpharetta||US|3408|-8429
Fujiidera||JP|3457|13560
Arni||IN|1267|7929
Genk||BE|5096|550
Shimodate||JP|3630|13998
Yambol||BG|4248|2650
Chik Ballāpur|Chik Ballapur|IN|1344|7773
Kilju||KP|4096|12933
Lorain||US|4145|-8218
Baihecun||CN|2211|10724
Dédougou|Dedougou|BF|1246|-346
Bowling Green||US|3699|-8644|Kentucky
Nong Khai||TH|1788|10274
Guanyin||CN|2910|10439
Dundalk||US|3925|-7652
Capão da Canoa|Capao da Canoa|BR|-2975|-5001
New Halfa||SD|1533|3560
Dormagen||DE|5110|683
Zarechnyy||RU|5320|4519|Penza Oblast
Užice|Uzice|RS|4386|1985
Buckley||GB|5317|-308
Mabai||CN|2301|10445
Benevides||BR|-136|-4824
Leszno||PL|5184|1657
Bergheim||DE|5096|664
Nago||JP|2662|12799
El Mgarsa||TN|3382|1099
Ganta||LR|724|-898
Jelutong||MY|539|10032
Samut Sakhon||TH|1355|10027
Eden Prairie||US|4485|-9347
Jitra||MY|627|10042
Slatina||RO|4443|2437
North Bergen||US|4080|-7401
Zayed City||AE|2365|5371
Most||CZ|5050|1364
Korydallós|Korydallos|GR|3798|2365
Great Yarmouth||GB|5261|173
Buin||CL|-3373|-7074
El Prat de Llobregat||ES|4133|209
Nanlong||CN|3135|10606
Mitcham||GB|5140|-17
Dhubri||IN|2602|8999
Florence-Graham||US|3397|-11824
Youxi||CN|2921|10614
Waltham||US|4238|-7124
Borsad||IN|2241|7290
Feltham||GB|5145|-41
Siddharthanagar||NP|2750|8345
Garbsen||DE|5242|960
Zagné|Zagne|CI|621|-748
Pavlovo||RU|5597|4309
Margate||GB|5138|139
Githunguri||KE|-106|3678|Kiambu County
Githunguri||KE|-130|3699|Machakos County
Kenge||CD|-577|1366
Xiazhuang||CN|3492|11864|Shandong
Mercedes||AR|-3465|-5943|Buenos Aires
West Hartford||US|4176|-7274
Kelaa Kebira||TN|3587|1054
Mila||DZ|3645|626
Padre Hurtado||CL|-3357|-7081
Cajazeiras||BR|-689|-3856
Buduburam||GH|552|-48
Gorno-Altaysk||RU|5196|8592
Changcheng||CN|3609|11945
Shanwang||CN|3655|11871
Lugano||CH|4601|896
Gadwāl|Gadwal|IN|1624|7780
Kuşadası|Kusadasi|TR|3786|2726
Tetovo||MK|4201|2097
Żory|Zory|PL|5005|1870
Godean||ID|-777|11029
Rogers||US|3633|-9412
Medicine Hat||CA|5004|-11068
Lushnjë|Lushnje|AL|4094|1970
Qurayyāt|Qurayyat|OM|2326|5892
Fredericton||CA|4595|-6667
Acaraú|Acarau|BR|-289|-4012
Pidugurālla|Piduguralla|IN|1648|7989
Melipilla||CL|-3369|-7122
Novaya Balakhna||RU|5649|4360
Limón|Limon|CR|999|-8304
Collado-Villalba||ES|4064|-400
Botou||CN|3807|11657
Orion||PH|1462|12058
Uiwang||KR|3737|12695
Vaslui||RO|4663|2773
Carol City||US|2594|-8025
Pubal||KR|3729|12751
Agnibilékrou|Agnibilekrou|CI|713|-320
Liuku||CN|2585|9886
Los Andes||CL|-3283|-7060
Florida||CU|2153|-7823
Kélibia|Kelibia|TN|3685|1109
Baoqing||CN|4632|13219
Urla||TR|3832|2676
Horad Zhodzina||BY|5410|2833
Nkwerre||NG|576|710
Mong Kok||HK|2232|11417
Al Bājūr|Al Bajur|EG|3043|3104
Shizhai||CN|3481|11664
Halton Hills||CA|4364|-7993
Portel||BR|-194|-5082
Encinitas||US|3304|-11729
Sheikhpura||IN|2514|8584
Jinggou||CN|3628|11955
Māhdāsht|Mahdasht|IR|3573|5081
Auchi||NG|707|626
Bełchatów|Belchatow|PL|5137|1936
Graaff Reinet||ZA|-3225|2453
Campo Bom||BR|-2968|-5105
Sirsi||IN|1462|7484|Karnataka
Nipāni|Nipani|IN|1640|7438
Sorgun||TR|3981|3519
Fanlou||CN|3448|11685
Nasugbu||PH|1407|12063
Kannur||IN|1187|7536
Tagajō-shi|Tagajo-shi|JP|3830|14100
Butare||RW|-260|2974
Trnava||SK|4838|1759
Randers||DK|5646|1004
Moknine||TN|3563|1090
Qingshuping||CN|2738|11202
Caltanissetta||IT|3749|1406
Ashford||GB|5115|87|England
Haverhill||US|4278|-7108
Changle||CN|2183|10942|Guangxi
Sumbawa Besar||ID|-849|11742
Gus’-Khrustal’nyy|Gus'-Khrustal'nyy|RU|5561|4065
Pesqueira||BR|-836|-3670
Bāri|Bari|IN|2665|7762
Jupiter||US|2693|-8009
Nokha||IN|2756|7347|Rajasthan
Santa Lucía|Santa Lucia|AR|-3154|-6850
Dovzhansk||UA|4808|3965
Puerto Peñasco|Puerto Penasco|MX|3132|-11354
Buynaksk||RU|4282|4713
Tiquipaya||BO|-1734|-6622
Semporna||MY|448|11861
Mustafakemalpaşa|Mustafakemalpasa|TR|4004|2841
Çubuk|Cubuk|TR|4024|3303
Krasnoturinsk||RU|5977|6021
Council Bluffs||US|4126|-9586
Qiryat Ata||IL|3281|3511
Phitsanulok||TH|1682|10026
Belebey||RU|5411|5412
Pedro Leopoldo||BR|-1962|-4404
Nyunzu||CD|-596|2802
Wellington||US|2666|-8024
Sale||GB|5343|-232
Vinukonda||IN|1605|7974
Tonypandy||GB|5162|-346
Miaojie||CN|2531|10028
Kaitong||CN|4481|12308
West Coon Rapids||US|4516|-9335
Colón|Colon|VE|803|-7226
Zhangjiachuan||CN|3499|10621
Drancy||FR|4893|245
Pingnan||CN|2354|11039
Acton||GB|5151|-28
Phalia||PK|3243|7358
Kosong||KR|3838|12847
Ntoum||GA|39|976
Shiroi||JP|3580|14007
North Miami||US|2589|-8019
Pervomaysk||UA|4804|3085
Noisy-le-Grand||FR|4885|256
Fochville||ZA|-2649|2749
Renukūt|Renukut|IN|2422|8304
Mohammadia||DZ|3559|7
Érd|Erd|HU|4739|1891
Hamilton||US|3940|-8456
Dêqên|Deqen|CN|2996|9072
Villeneuve-d'Ascq||FR|5062|317
Songyang||CN|3446|11303
Grao de Murviedro||ES|3964|-24
Yucheng||CN|3493|11647
Benslimane||MA|3362|-712
North Port||US|2704|-8224
Marechal Deodoro||BR|-971|-3590
La Seyne-sur-Mer||FR|4310|588
Dom Eliseu||BR|-428|-4750
Shuikou||CN|2398|11590|Guangdong
Tulare||US|3621|-11935
Ras Tanura||SA|2671|5007
Kogon||UZ|3973|6455
Carazinho||BR|-2828|-5279
Nagari||IN|1332|7959
Abepura||ID|-260|14063
Sopron||HU|4769|1659
Rzhev||RU|5626|3433
Coon Rapids||US|4512|-9329
Berat||AL|4071|1995
Chistopol’|Chistopol'|RU|5537|5064
Asaka||UZ|4064|7224
Levallois-Perret||FR|4889|229
Escada||BR|-836|-3522
Huaral||PE|-1150|-7721
Inhulets||UA|4773|3325
Boituva||BR|-2328|-4767
Viareggio||IT|4387|1025
Nioki||CD|-272|1769
Chidambaram||IN|1140|7969
Tanba||JP|3516|13504
Tinongan||PH|1022|12304
Zarechnyy||RU|5313|4658|Penza Oblast
Millcreek||US|4069|-11188
Shuangyang||CN|4352|12566
Nianzishan||CN|4751|12289
La Habra||US|3393|-11795
Blaine||US|4516|-9323
Dabwāli|Dabwali|IN|2995|7474
Sibsāgar|Sibsagar|IN|2698|9464
Narwāna|Narwana|IN|2960|7612
Yangambi||CD|77|2444
Tikhvin||RU|5964|3353
Sagua la Grande||CU|2281|-8007
Auburn||US|3261|-8548|Alabama
Minglanilla||PH|1024|12380
Okha||IN|2247|6907
Kiffa||MR|1662|-1140
Lār|Lar|IR|2768|5434
Floriano||BR|-677|-4302
Sanghar||PK|2605|6895
Korogwe||TZ|-515|3848
Nova Odessa||BR|-2278|-4730
Łomża|Lomza|PL|5318|2206
Bin Xian||CN|4574|12746
Kempas||MY|155|10370
Meshkīn Dasht|Meshkin Dasht|IR|3575|5094
Mīzan Teferī|Mizan Teferi|ET|700|3559
Nani Daman||IN|2041|7283
Seremban 2||MY|269|10191
Smederevo||RS|4466|2093
Rossosh’|Rossosh'|RU|5020|3957|Voronezh Oblast
gorod Solnetchnogorsk||RU|5619|3698
Irun||ES|4334|-179
Lake Elsinore||US|3367|-11733
Zhaobaoshan||CN|2997|12169
Hushitai||CN|4194|12350
Petrodvorets||RU|5990|2980
Kuchāman|Kuchaman|IN|2715|7486
Miyoshi||JP|3509|13709|Aichi
Nīmbāhera|Nimbahera|IN|2462|7468
Labinsk||RU|4464|4074
Tenkodogo||BF|1178|-37
Zhangji||CN|3414|11738
Marseille 14||FR|4334|538
Maputsoe||LS|-2889|2790
Asker||NO|5983|1044
Huoqiu Chengguanzhen||CN|3235|11629
Mudu||CN|3126|12052
Zalaegerszeg||HU|4684|1684
Fengyi||CN|2558|10031
Nandu||CN|2285|11082
Pisco||PE|-1371|-7621
Siddhapur||IN|2392|7237
Bāmyān|Bamyan|AF|3482|6783
Longfeng||CN|3039|10951|Hubei
Taoluo||CN|3527|11937
Bassar||TG|925|78
Moca||DO|1939|-7052
Zamora||ES|4151|-574
Iskitim||RU|5464|8330
Svetlogorsk||BY|5263|2974
São Miguel dos Campos|Sao Miguel dos Campos|BR|-978|-3609
Diphu||IN|2584|9343
Attur||IN|1159|7860
Darāw|Daraw|EG|2441|3292
Beni Enzar||MA|3526|-293
Revda||RU|5680|5994
Long Mỹ|Long My|VN|968|10557
Kōshi|Koshi|JP|3289|13078
Lobnya||RU|5603|3747
Yingshang Chengguanzhen||CN|3263|11627
San Andrés Tuxtla|San Andres Tuxtla|MX|1845|-9521
Carmichael||US|3862|-12133
Songkhla||TH|720|10060
Kokstad||ZA|-3055|2942
Kampong Cham||KH|1199|10546
Scarborough||GB|5428|-40
Rāyadrug|Rayadrug|IN|1470|7685
Xiangzhou||CN|3616|11942
Yamato-Takada||JP|3452|13575
Morada Nova||BR|-511|-3837
Rāth|Rath|IN|2559|7957
Ngozi||BI|-291|2983
Al Shamkhah City||AE|2439|5471
Lakshmīpur|Lakshmipur|BD|2294|9083
Yangiyŭl|Yangiyul|UZ|4111|6905
Yongning||CN|2276|10848|Guangxi
Wesel||DE|5167|662
Penápolis|Penapolis|BR|-2142|-5008
Vyksa||RU|5532|4217
Cortazar||MX|2048|-10096
Tríkala|Trikala|GR|3955|2177
Kolea||DZ|3664|277
Chambéry|Chambery|FR|4557|592
Kolding||DK|5549|947
Extremoz||BR|-571|-3531
Xinye||CN|3253|11237
Cheruvannur||IN|1119|7583
Ad Dir‘īyah|Ad Dir'iyah|SA|2475|4654
Dmitrov||RU|5634|3752
Ueno-ebisumachi||JP|3476|13613
Sibay||RU|5272|5867
Faqirwali||PK|2947|7303
Lishu||CN|4331|12433
Oroqen Zizhiqi||CN|5057|12372
Béja|Beja|TN|3673|918
Taylor||US|4224|-8327|Michigan
La Fría|La Fria|VE|822|-7225
Alcoy||ES|3871|-47
Cayenne||GF|494|-5233
Hasuda||JP|3597|13965
Gaya||NE|1188|345
Xianju||CN|2885|12073
Aş Şaff|As Saff|EG|2956|3128
Malaybalay||PH|816|12513
Mora||CM|1105|1414
Porirua||NZ|-4113|17485
Vriddhāchalam|Vriddhachalam|IN|1152|7932
Korosten||UA|5095|2864
Karlstad||SE|5938|1350
Nieuwegein||NL|5203|508
Burnsville||US|4477|-9328
Tamba||JP|3517|13503
Bārh|Barh|IN|2548|8571
Jianguang||CN|2819|11578
Monterey Park||US|3406|-11812
Widnes||GB|5336|-273
Djibo||BF|1410|-163
Euclides da Cunha||BR|-1051|-3902
Issy-les-Moulineaux||FR|4882|228
Dongning||CN|4408|13112
Aketi||CD|274|2378
Dashi||CN|3009|10622|Chongqing
Viçosa do Ceará|Vicosa do Ceara|BR|-356|-4109
Stryi||UA|4926|2385
Kempten (Allgäu)|Kempten (Allgaeu)|DE|4773|1031
Mdiq||MA|3568|-533
Abū Ḩummuş|Abu Hummus|EG|3109|3031
Castro Valley||US|3769|-12209
Mariana||BR|-2038|-4342
Shāhāda|Shahada|IN|2155|7447
Tunasan||PH|1438|12105
Sig||DZ|3553|-19
San Salvador Tizatlalli||MX|1926|-9959
Arrecife||ES|2896|-1355
Savona||IT|4431|848
Mushie||CD|-302|1692
Irvington||US|4073|-7423
Sindelfingen||DE|4870|902
Výronas|Vyronas|GR|3796|2375
Mojo||ET|859|3912
Neuilly-sur-Seine||FR|4888|227
Tianchang||CN|3800|11402
Mizusawa||JP|3913|14113
Dabra||IN|2589|7833
Veenendaal||NL|5203|556
Mateare||NI|1224|-8643
La Chorrera||PA|888|-7978
Kuroiso||JP|3697|14005
Barbalha||BR|-731|-3930
Schwäbisch Gmünd|Schwaebisch Gmuend|DE|4880|980
Rocklin||US|3879|-12124
Slawi||ID|-698|10914
Gaalkacyo||SO|677|4743
Apatity||RU|6758|3341
Chichibu||JP|3599|13908
Kesennuma||JP|3890|14158
Caicó|Caico|BR|-646|-3710
Runcorn||GB|5334|-273
Barra do Garças|Barra do Garcas|BR|-1589|-5226
Udumalaippettai||IN|1059|7725
Dembī Dolo|Dembi Dolo|ET|853|3480
Utica||US|4310|-7523
Gubat||PH|1292|12412
Dar Naim||MR|1811|-1593
Xifeng||CN|4274|12472
Datong||CN|3262|11706|Anhui
Punta de Mata||VE|969|-6361
Horsens||DK|5586|985
Banfield||AR|-3475|-5839
Malden||US|4243|-7107
Biga||TR|4023|2724
Hashimoto||JP|3432|13562
National City||US|3268|-11710
Novoaltaysk||RU|5341|8394
Pecangaan||ID|-670|11071
Bury||GB|5360|-230
Dewsbury||GB|5369|-163
Valjevo||RS|4428|1990
Nanhu||CN|3549|11935
Yicheng||CN|3170|11226
Svobodnyy||RU|5137|12814
Bangor||GB|5466|-567|Northern Ireland
Ban Tha Kham||TH|1364|10044
Itoman||JP|2613|12767
Felege Neway||ET|630|3688
Villa Poeta José Gálvez Barrenechea|Villa Poeta Jose Galvez Barrenechea|PE|-1221|-7691
Sal’sk|Sal'sk|RU|4647|4154
Stupino||RU|5490|3807
Nekā|Neka|IR|3665|5330
Parit||MY|448|10092
Kampong Sidam||MY|553|10057
Granollers||ES|4161|229
Fano||IT|4384|1302
Chinch'ŏn|Chinch'on|KR|3686|12744
Tiptūr|Tiptur|IN|1326|7648
Sahaswān|Sahaswan|IN|2807|7875
Wanparti||IN|1637|7807
Zeist||NL|5209|523
Sidi Bennour||MA|3265|-843
Anuradhapura||LK|831|8041
Tarnowskie Góry|Tarnowskie Gory|PL|5045|1886
Xiema||CN|2977|10637
Buluan||PH|672|12480
Grosseto||IT|4276|1111
Kırıkhan|Kirikhan|TR|3650|3636
Soroti||UG|171|3361
Yanliang||CN|3466|10923
Tahe||CN|5232|12470
Springfield||US|4405|-12302|Oregon
Mbinga||TZ|-1093|3502
Bethesda||US|3898|-7710
San Miguel||PE|-1548|-7012
Uyovu||TZ|-328|3153
Norfolk County||CA|4283|-8038
Sirhind||IN|3064|7638
Dayr Mawās|Dayr Mawas|EG|2764|3085
Jōsō|Joso|JP|3604|13996
Erdaojiang||CN|4178|12603
Aisai||JP|3516|13673
Terre Haute||US|3947|-8741
Bārdoli|Bardoli|IN|2112|7311
Kolomyia||UA|4852|2504
Tartagal||AR|-2252|-6381
Vineland||US|3949|-7503
Prokhladnyy||RU|4376|4403
Fort Portal||UG|66|3027
Tianpeng||CN|3099|10394
Troyes||FR|4830|409
Kertosono||ID|-758|11210
Stodůlky|Stodulky|CZ|5005|1432
Monte Mor||BR|-2295|-4732
Sarandí|Sarandi|AR|-3468|-5835
Xixiang||CN|3516|11286|Henan
Beckenham||GB|5141|-3
Yazman||PK|2912|7174
Seraing||BE|5058|550
San Marcos||CO|866|-7513
Chicacao||GT|1454|-9133
El Wak||KE|281|4093
Gilgil||KE|-50|3632
Upper Gilgil||KE|-21|3627
Shuya||RU|5685|4139
Shchëkino|Shchekino|RU|5401|3751
Ban Lam Luk Ka||TH|1398|10078
Towada||JP|4062|14121
San Marcos||US|2988|-9794|Texas
Mokameh||IN|2540|8592
Yaowan||CN|3418|11807
Brentwood||US|4078|-7325|New York
Farnborough||GB|5129|-76
Bor||RU|5636|4407
Givatayim||IL|3207|3481
Arāmbāgh|Arambagh|IN|2288|8778
Lakeville||US|4465|-9324
Mujiayingzi||CN|4212|11878
West Allis||US|4302|-8801
Yame||JP|3323|13065
Poonamalle||IN|1305|8011
Tynemouth||GB|5502|-143
Akim Oda||GH|593|-99
Dubna||RU|5674|3719
Ibitinga||BR|-2176|-4883
Redmond||US|4767|-12212|Washington
Motril||ES|3675|-352
Kinokawa||JP|3427|13541
Keonjhargarh||IN|2163|8560
Tacuarembó|Tacuarembo|UY|-3172|-5598
Dingjia||CN|2941|10614
Mene Grande||VE|985|-7093
Lokoja||NG|780|674
Cupertino||US|3732|-12203
Bhadravati||IN|2010|7911|Maharashtra
Ualog||PH|1057|12339
Langzhong||CN|3155|10599
Ciudad Hidalgo||MX|1969|-10056
Taylorsville||US|4067|-11194
Takaishi||JP|3452|13543
Liancheng||CN|2572|11675
Jiangbei||CN|2973|10664
Moramanga||MG|-1895|4823
Bristol||US|4167|-7295|Connecticut
Moore||US|3534|-9749
Gardena||US|3389|-11831
Longgang||CN|3765|12033|Shandong
Novo Repartimento||BR|-433|-4980
Petaluma||US|3823|-12264
Fethiye||TR|3664|2913
Bensalem||US|4010|-7495
District of Taher||DZ|3677|590
Zacapa||GT|1497|-8953
Hereford||GB|5206|-271
Matera||IT|4067|1660
Midelt||MA|3269|-475
Grand Junction||US|3906|-10855
Taitou||CN|3703|11863
Świdnica|Swidnica|PL|5084|1649
Cruz das Almas||BR|-1267|-3910
Olbia||IT|4092|950
Mangochi||MW|-1448|3526
Gushu||CN|3156|11848
Sanyōonoda|Sanyoonoda|JP|3403|13116
Panruti||IN|1178|7955
Al Burj||EG|3158|3098
Fenshui||CN|3072|10808
Mirassol||BR|-2082|-4952
Casper||US|4287|-10631
Monze||ZM|-1627|2748
Setia Tropika||MY|155|10372
Shimotsuke||JP|3641|13987
Wujing||CN|3645|11840
Ilkal||IN|1596|7611
Rowlett||US|3290|-9656
Vejle||DK|5571|954
Chełm|Chelm|PL|5114|2347
Cogan||PH|1059|12402
Kīratpur|Kiratpur|IN|2951|7821
Wucheng||CN|2960|11817
Cristalina||BR|-1677|-4762
Umm el Faḥm|Umm el Fahm|IL|3252|3515
Yuxia||CN|3406|10863
Trinidad||CU|2180|-7998
Tahara||JP|3467|13727
Runan||CN|3300|11435
Parkent||UZ|4129|6968
Vrindāvan|Vrindavan|IN|2758|7770
Douane||TN|3645|1076
Kodungallūr|Kodungallur|IN|1023|7620
Penedo||BR|-1029|-3659
Bandar-e Kangān|Bandar-e Kangan|IR|2783|5206
Vavuniya||LK|875|8050
Ech Chettia||DZ|3620|126
Rosenheim||DE|4786|1212
Nagakute||JP|3517|13706
Nedumangād|Nedumangad|IN|860|7700
Stroud||GB|5175|-220
Gucheng||CN|3695|11876
Bambang||PH|1639|12111
Taozhuang||CN|3485|11733
Tczew||PL|5409|1878
Santo Amaro||BR|-1255|-3871
Sandaohezi||CN|4433|8562
Pokrovsk||UA|4828|3718
Hpākān|Hpakan|MM|2561|9631
Ābyek|Abyek|IR|3604|5053|Qazvin Province
Sennan||JP|3435|13527
Laascaanood||SO|848|4736
Yongbei||CN|2665|10078
Halesowen||GB|5245|-205
La Mesa||US|3277|-11702
Waterford||IE|5226|-711
Pine Hills||US|2856|-8145
Martínez de la Torre|Martinez de la Torre|MX|2007|-9706
Kuwait City||KW|2937|4797
Zushi||JP|3529|13958
Pavlovskiy Posad||RU|5578|3865
Hyūga|Hyuga|JP|3242|13164
Dazeshan||CN|3699|11992
São Borja|Sao Borja|BR|-2866|-5600
Sarāvān|Saravan|IR|2737|6233
Villa Vicente Guerrero||MX|1912|-9817
Nzagi||AO|-839|1530
Hurlingham||AR|-3459|-5863
Zhujiajiao||CN|3111|12106
Wuzhen||CN|3075|12049
Santutxu||ES|4325|-292
Juan-les-Pins||FR|4357|711
Bangaon||IN|2587|8651|Bihar
Mbale||KE|8|3472
Néma|Nema|MR|1662|-726
Putra Heights||MY|299|10157
Ara Damansara||MY|312|10159
Bukit Indah||MY|148|10366
Faruka||PK|3189|7241
Vinhomes Ocean Park||VN|2099|10595
Meriden||US|4154|-7281
Dại Mỗ|Dai Mo|VN|2099|10577
Narsimhapur||IN|2295|7918
Tanay||PH|1450|12128
Obando||PH|1471|12094
Uki||JP|3262|13066
Heroica Caborca||MX|3072|-11216
Pontiac||US|4264|-8329
Temerluh||MY|345|10242
Hwasun||KR|3506|12699
Ponnur||IN|1607|8055
Acerra||IT|4094|1437
Jiangkou||CN|2549|11920|Fujian
Maqin County||CN|3447|10024
Limoeiro do Norte||BR|-515|-3810
Yamethin||MM|2043|9614
Kathua||IN|3237|7553
Port Orange||US|2914|-8100
Mérida|Merida|ES|3892|-634
Boyolali||ID|-753|11060
Hamden||US|4140|-7290
Antony||FR|4875|230
Jacundá|Jacunda|BR|-445|-4912
North Lakhimpur||IN|2724|9410
Pucheng||CN|2792|11853
Lakewood||US|4717|-12252|Washington
Brandenburg an der Havel||DE|5242|1255
Balagtas||PH|1482|12087
Buyeo||KR|3627|12691
Masaurhi Buzurg||IN|2535|8503
Nerkunram||IN|1306|8021
Kosai||JP|3470|13752
Fountainebleau||US|2577|-8035
Piekary Śląskie|Piekary Slaskie|PL|5038|1893
Itogon||PH|1636|12068
Békéscsaba|Bekescsaba|HU|4668|2110
Rüsselsheim am Main|Ruesselsheim am Main|DE|4999|842
Zvishavane||ZW|-2033|3007
Saint Clair Shores||US|4250|-8289
Agía Paraskeví|Agia Paraskevi|GR|3802|2383
Metu||ET|830|3558
Prachantakham||TH|1406|10152
Springfield||US|3992|-8381|Ohio
Shegaon||IN|2079|7670
Pampán|Pampan|VE|945|-7048
Mandideep||IN|2308|7753
Katiola||CI|814|-510
Great Falls||US|4750|-11130|Montana
Ksar el Boukhari||DZ|3589|275
São Miguel do Guamá|Sao Miguel do Guama|BR|-163|-4748
Date||JP|3782|14050|Fukushima
Ekpoma||NG|674|614
Pāchora|Pachora|IN|2067|7535
Nag Hammâdi|Nag Hammadi|EG|2605|3224
Baimajing||CN|1971|10922
Tuanbao||CN|3034|10913
San Cristobal||CU|2272|-8306
Den Helder||NL|5296|476
Chapel Hill||US|3591|-7906
Molfetta||IT|4120|1660
Altamira||MX|2239|-9794
Sengkang||ID|-413|12003
Gobichettipalayam||IN|1145|7744
Gangoh||IN|2978|7726
Mielec||PL|5029|2142
Dayr al Balaḩ|Dayr al Balah|PS|3142|3435
Ferizaj||XK|4237|2116
Shirakawa||JP|3712|14026
Itanagar||IN|2709|9361
Esfarāyen|Esfarayen|IR|3708|5751
Drummondville||CA|4588|-7248
Comitancillo||GT|1509|-9175
Sonsonate||SV|1372|-8972
Wenshang||CN|3573|11650
Ipirá|Ipira|BR|-1216|-3974
Mölndal|Moelndal|SE|5766|1201
Huntington Park||US|3398|-11823
Meïganga|Meiganga|CM|652|1430
La Roche-sur-Yon||FR|4667|-143
Tutóia|Tutoia|BR|-276|-4227
Kurkali Sindh Pakistan||PK|2594|6882
Chikuma||JP|3653|13809
Mingshui||CN|4718|12590|Heilongjiang
Ogōri|Ogori|JP|3339|13055
Azrou||MA|3343|-522
Galátsi|Galatsi|GR|3802|2375
Lancaster||US|4004|-7631|Pennsylvania
Jaitpur||IN|2851|7733
Huiqu||CN|3627|11905
Aş Şāliḩīyah al Jadīdah|As Salihiyah al Jadidah|EG|3063|3194
Narasapur||IN|1643|8170
Cachoeiras de Macacu||BR|-2246|-4265
Coconut Creek||US|2625|-8018
Wendo||ET|660|3842
San Felipe||CL|-3275|-7073
Dhone||IN|1540|7787
Irati||BR|-2547|-5065
Gannan||CN|4792|12350
Offenburg||DE|4847|794
Craigavon||GB|5445|-639
Aboisso||CI|547|-321
Lamongan||ID|-712|11242
Pánlóngchéng Jīngjì Kāifāqū|Panlongcheng Jingji Kaifaqu|CN|3069|11427
Nabarūh|Nabaruh|EG|3110|3130
Leander||US|3058|-9785
Mikhaylovsk||RU|4513|4203
Rājgarh|Rajgarh|IN|2864|7539|Rajasthan
Sahagún|Sahagun|CO|895|-7544
Jian’ou|Jian'ou|CN|2704|11832
Idaho Falls||US|4347|-11203
Kotlas||RU|6126|4665
Fundación|Fundacion|CO|1052|-7419
Veliko Tŭrnovo|Veliko Turnovo|BG|4308|2563
Tashan||CN|3434|11757
San Rafael||US|3797|-12253
Jixian||CN|4673|13113
Hezuo||CN|3499|10291
Azua||DO|1845|-7073
Wanchaq||PE|-1352|-7197
Chalkída|Chalkida|GR|3846|2360
Oltinko‘l|Oltinko'l|UZ|4307|5890
Ullal||IN|1281|7486
Ābādeh|Abadeh|IR|2883|5317|Fars
Abadeh||IR|3116|5265|Fars
Manaoag||PH|1604|12049
Rio Bonito||BR|-2271|-4261
Langenfeld||DE|5111|695
Umm Al Quwain City||AE|2556|5556
Haizhou||CN|3458|11913
Pierrefonds||CA|4546|-7389
Noblesville||US|4005|-8601
Panna||IN|2472|8019
Dilling||SD|1205|2965
Longgu||CN|3490|11681
Yigou||CN|3581|11432
Santo Tomé|Santo Tome|AR|-3166|-6077|Santa Fe
Yagoua||CM|1034|1523
Marietta||US|3395|-8455
San Francisco||AR|-3142|-6208
Tauá|Taua|BR|-600|-4029
Verkhnyaya Pyshma||RU|5697|6058
As-Suwayda||SY|3271|3657
Fairfield||US|4114|-7326|Connecticut
Talnakh||RU|6949|8840
Langtoucun||CN|4004|12434
Owensboro||US|3777|-8711
Jose Rizal||PH|888|11750
Eastvale||US|3396|-11756
Sarpsborg||NO|5928|1111
Simpang Renggam||MY|182|10331
El Palomar||AR|-3462|-5860
Acará|Acara|BR|-196|-4820
Royal Oak||US|4249|-8314
Minami-Sōma|Minami-Soma|JP|3763|14098
Camacupa||AO|-1202|1748
Mot’a|Mot'a|ET|1108|3787
Slutsk||BY|5302|2754
Gola Gokarannāth|Gola Gokarannath|IN|2808|8047
Mbera||MR|1586|-579
Zarand||IR|3081|5656
Petroúpolis|Petroupolis|GR|3804|2368
Stralsund||DE|5431|1308
Brentwood||US|3793|-12170|California
Juruti||BR|-215|-5609
Goz Beida||TD|1223|2141
Gohad||IN|2643|7844
Golpāyegān|Golpayegan|IR|3345|5029
Fraijanes||GT|1447|-9044
Kitahiroshima||JP|4298|14157
Mpanda||BI|-317|2940
Cruz Alta||BR|-2864|-5361
Xiaoweizhai||CN|2619|10751
Baki||ID|-761|11078
Cerro de Pasco||PE|-1067|-7625
Mikhaylovka||RU|5006|4323
Solnechnogorsk||RU|5618|3697
Villach||AT|4661|1386
Antu||CN|4310|12891
Bañga|Banga|PH|642|12478|Soccsksargen
Benalmádena|Benalmadena|ES|3660|-457
Wani||IN|2006|7895
Ardakān|Ardakan|IR|3231|5402
Menzel Bourguiba||TN|3715|979
Dubuque||US|4250|-9066
Wallasey||GB|5342|-306
Kamphaeng Phet||TH|1648|9952
Koga||JP|3373|13047|Fukuoka
Comayagua||HN|1446|-8764
Thiruvarur||IN|1077|7964
Upleta||IN|2174|7028
Suozhen||CN|3695|11810
Ishikari||JP|4324|14135
Tessaoua||NE|1376|799
Cerdanyola del Vallès|Cerdanyola del Valles|ES|4149|214
Vinto||BO|-1739|-6632
Kayes||CG|-420|1329
Marseille 12||FR|4330|544
Brookline||US|4233|-7112
Novi||US|4248|-8348
Jaguariúna|Jaguariuna|BR|-2271|-4699
Littlehampton||GB|5081|-54
Er Roseires||SD|1187|3439
Tokoname||JP|3488|13685
Arsen’yev|Arsen'yev|RU|4416|13327
Shwegu||MM|2423|9679
Viseu||BR|-120|-4614
Hanyū|Hanyu|JP|3617|13953
Ṣāleḥīeh|Salehieh|IR|3551|5119
Des Plaines||US|4203|-8788
Beliatta||LK|605|8073
Kampong Dungun||MY|322|10132
Hameln||DE|5210|936
Carrara||IT|4408|1010
Taifu||CN|2898|10564
Los Patios||CO|784|-7250
Mnihla||TN|3685|1011
Carson City||US|3916|-11977
Padangpanjang||ID|-46|10041
Orland Park||US|4163|-8785
San Pedro Ayampuc||GT|1478|-9045
Oumé|Oume|CI|638|-542
Mpondwe||UG|4|2972
Nūzvīd|Nuzvid|IN|1679|8085
Frutal||BR|-2002|-4894
Ngã Năm|Nga Nam|VN|957|10560
Bartlett||US|3520|-8987|Tennessee
Glogovac||XK|4263|2089
Beitbridge||ZW|-2222|3000
Guerara||DZ|3279|450
Toki||JP|3535|13718
Woodland||US|3868|-12177
Lonavla||IN|1875|7341
Loum||CM|472|974
Shiqiaozi||CN|3616|11926
Una||IN|2082|7104|Gujarat
Jidong||CN|4526|13112
São Gabriel|Sao Gabriel|BR|-3034|-5432|Rio Grande do Sul
Lehi||US|4039|-11185
Ouled Djellal||DZ|3443|506
Fenyi||CN|2781|11467
Racibórz|Raciborz|PL|5009|1822
White Plains||US|4103|-7376
Uzlovaya||RU|5398|3816
Paombong||PH|1483|12079
Weleri||ID|-697|11007
Chonglong||CN|2978|10485
Sayama||JP|3452|13556|Osaka
Xinglongshan||CN|4396|12547
Choshi||JP|3573|14083
San Pedro de Jujuy||AR|-2423|-6487
Al Ḩāmūl|Al Hamul|EG|3131|3115
Fort Beaufort||ZA|-3277|2663
Benevento||IT|4113|1478
Arcadia||US|3414|-11804
Reston||US|3897|-7734
Friedrichshafen||DE|4766|948
Batatais||BR|-2089|-4758
Finote Selam||ET|1070|3727
Barkam||CN|3190|10222
Sakurai||JP|3450|13585
Chaiyaphum||TH|1581|10203
Tongchuan||CN|3109|10509|Sichuan
Shibuzi||CN|3612|11910
Uttaradit||TH|1763|10009
Lixian||CN|3419|10517
Murakami||JP|3823|13948
Larbaâ|Larbaa|DZ|3656|315
Hongqiao||CN|2677|11211|Hunan
Sérres|Serres|GR|4108|2355
Antsalova||MG|-1867|4462
Trenčín|Trencin|SK|4889|1804
Žižkov|Zizkov|CZ|5008|1445
Changbai||CN|4142|12820
Zhutuo||CN|2902|10585
Korçë|Korce|AL|4062|2078
San Andrés|San Andres|CO|1258|-8170
Patzún|Patzun|GT|1468|-9101
Będzin|Bedzin|PL|5033|1913
Sillod||IN|2030|7565
Kırklareli|Kirklareli|TR|4174|2723
Colón|Colon|AR|-3222|-5814|Entre Rios
Ocala||US|2919|-8214
Kisela Voda||MK|4195|2150
Nikšić|Niksic|ME|4277|1894
Dingtao||CN|3507|11557
Clay||US|4319|-7617
Myaungmya||MM|1660|9492
Omoa||HN|1578|-8804
Dongxi||CN|2876|10666
Los Dos Caminos||VE|1049|-6683
Monte Alegre||BR|-200|-5408|Pará
Arzew||DZ|3585|-32
Petauke||ZM|-1424|3132
Kanbe||MM|1671|9600
Täby|Taby|SE|5944|1807
South Vineland||US|3945|-7503
Lorient||FR|4775|-337
Sanford||US|2880|-8127|Florida
Juye||CN|3539|11607
Ekangala||ZA|-2567|2873
Yavné|Yavne|IL|3188|3474
Dapaong||TG|1086|21
Felgueiras||PT|4137|-819
Serian||MY|117|11057
Streatham||GB|5143|-13
Göppingen|Goeppingen|DE|4870|965
Zgierz||PL|5186|1941
Caucasia||CO|799|-7519
Bowie||US|3894|-7673
Simpang Empat||MY|495|10063
Port Coquitlam||CA|4927|-12277
Invercargill||NZ|-4640|16835
Volzhsk||RU|5587|4836
Kokomo||US|4049|-8613
Chornomors’k|Chornomors'k|UA|4630|3066
Sarcelles||FR|4900|238
Jatiwangi||ID|-673|10826
Acámbaro|Acambaro|MX|2003|-10072
Vigevano||IT|4531|885
Kawthoung||MM|998|9855
Pessac||FR|4481|-63
Imarichō-kō|Imaricho-ko|JP|3327|12988
Magsaysay||PH|677|12518
Patnos||TR|3922|4286
Santa Rosa de Cabal||CO|487|-7562
Sīra|Sira|IN|1374|7690
Baekrajan||ID|-677|11085
Wayne||US|4093|-7428|New Jersey
União da Vitória|Uniao da Vitoria|BR|-2623|-5109
Kraaifontein||ZA|-3385|1872
Hardenberg||NL|5258|662
Ivry-sur-Seine||FR|4882|238
Kokubu-matsuki||JP|3173|13077
San Francisco El Alto||GT|1494|-9144
Chikhli||IN|2035|7626
Veles||MK|4172|2177
Al Wāsiţah|Al Wasitah|EG|2934|3121
Tabaco||PH|1336|12373
Jing'an||CN|3450|11692|Jiangsu
Pianura||IT|4086|1417
Kogalym||RU|6227|7448
Jhārgrām|Jhargram|IN|2245|8699
Évreux|Evreux|FR|4902|115
Bootle||GB|5347|-302
Santee||US|3284|-11697
Emin||CN|4653|8363
Ponte Nova||BR|-2042|-4291
Orito||CO|67|-7687
Longtan||CN|2876|10896|Chongqing
Shenliu||CN|2941|11216
Lop Buri||TH|1480|10065
Ksar||MR|1810|-1596
Görlitz|Goerlitz|DE|5116|1499
Dublin||US|3770|-12194|California
St. Albert||CA|5363|-11364
Hagere Maryam||ET|563|3824
Stolberg||DE|5077|623
Ash Shāmīyah|Ash Shamiyah|IQ|3196|4460
Ávila|Avila|ES|4066|-470
Moreno||BR|-812|-3509
Maocun||CN|3438|11725
Mongaguá|Mongagua|BR|-2409|-4662
Harsīn|Harsin|IR|3427|4759
Santa Luzia||BR|-396|-4566|Maranhão
Sundsvall||SE|6239|1731
Bebington||GB|5335|-302
El Hatillo||VE|1042|-6683
Legnano||IT|4560|892
Taquara||BR|-2965|-5078|Rio Grande do Sul
Vénissieux|Venissieux|FR|4570|489
Kagaznāgār|Kagaznagar|IN|1933|7947
Cergy||FR|4904|208
Ālbū Kamāl|Albu Kamal|SY|3445|4092
Trảng Bom|Trang Bom|VN|1095|10701
Ban Pong||TH|1382|9988
Krymsk||RU|4493|3799
Huangpi||CN|3088|11438
Shanhecun||CN|4571|12858
Biała Podlaska|Biala Podlaska|PL|5203|2312
Bhātāpāra|Bhatapara|IN|2174|8195
Yantongshan||CN|4329|12601
Kāsībugga|Kasibugga|IN|1876|8442
Guarabira||BR|-685|-3549
Hasanpur||IN|2872|7828
Clichy||FR|4890|231
Na Di||TH|1412|10178
Guiren||CN|3367|11819
Chongwe||ZM|-1533|2868
Maulavi Bāzār|Maulavi Bazar|BD|2449|9177
Palm Harbor||US|2808|-8276
Kan’onjichō|Kan'onjicho|JP|3413|13365
Santo Tomas||PH|1411|12114
Linares||ES|3810|-364
Lohārdagā|Lohardaga|IN|2343|8468
Kentau||KZ|4352|6850
Manicoré|Manicore|BR|-581|-6130
Marinilla||CO|617|-7534
Medford||US|4242|-7111|Massachusetts
Kidderminster||GB|5239|-225
Myaydo||MM|1937|9522
Cheremkhovo||RU|5315|10308
Morley||GB|5374|-160
Taquaritinga||BR|-2141|-4850
Jahāngīrābād|Jahangirabad|IN|2841|7811
Sherkot||IN|2933|7857
Siu Lek Yuen||HK|2238|11421
Kātrās|Katras|IN|2380|8630
El Menia||DZ|3058|288
Minbu||MM|2018|9488
Zhongxing||CN|3370|11868
Halabja||IQ|3518|4599
Talagante||CL|-3366|-7093
Langxiang||CN|4695|12887
Kaffrine||SN|1411|-1555
Catacaos||PE|-527|-8068
Garoowe||SO|840|4848
Kota Sambas||ID|136|10930
Coruripe||BR|-1013|-3618
Mācherla|Macherla|IN|1648|7944
Naksalbāri|Naksalbari|IN|2668|8822
Sankarankovil||IN|917|7754
Mulbāgal|Mulbagal|IN|1316|7839
Paris 09 Opéra|Paris 09 Opera|FR|4887|234
Kolaboui||GN|1080|-1440
Midwest City||US|3545|-9740
Içara|Icara|BR|-2871|-4930
Kandukūr|Kandukur|IN|1522|7990
Nonoichi||JP|3653|13662
Margate||US|2624|-8021
Tiruvalla||IN|938|7657
Roshanpura||IN|2860|7699
Villa Hayes||PY|-2509|-5753
Thanbyuzayat||MM|1597|9773
Andradina||BR|-2090|-5138
Andradas||BR|-2207|-4657
Bergama||TR|3912|2718
Ponnūru|Ponnuru|IN|1607|8055
Vargem Grande||BR|-354|-4392
Boufarik||DZ|3657|291
Chitral||PK|3585|7179
South Whittier||US|3395|-11804
Bageqi||CN|3714|7984
Saint-André|Saint-Andre|RE|-2096|5565
Kollegāl|Kollegal|IN|1215|7711
Tinley Park||US|4157|-8778
Hamada||JP|3488|13208
Mukandpur||IN|2874|7718
Bandō|Bando|JP|3607|13987
Anamur||TR|3608|3284
Suiling||CN|4723|12711
Pflugerville||US|3044|-9762
Mafraq||JO|3234|3621
Wenxing||CN|2868|11288
Unjha||IN|2380|7239
Frankfurt (Oder)||DE|5235|1455
Fichē|Fiche|ET|980|3873
Zhigulëvsk|Zhigulevsk|RU|5340|4951
Alenquer||BR|-194|-5474
Yingli||CN|3706|11881
Sakaidechō|Sakaidecho|JP|3432|13384
Kāmyārān|Kamyaran|IR|3480|4694
Chhibrāmau|Chhibramau|IN|2715|7950
Borūjen|Borujen|IR|3197|5129
As Sawānī|As Sawani|LY|3272|1307
Nūrābād|Nurabad|IR|3011|5152|Fars
Tilhar||IN|2796|7974
Dehdasht||IR|3079|5057
New Brunswick||US|4049|-7445
Annaka||JP|3633|13890
Lunglei||IN|2289|9274
Jahangira||PK|3396|7222
Grand Forks||US|4793|-9703
Emmen||NL|5278|691
Phra Phutthabat||TH|1473|10080
Reyhanlı|Reyhanli|TR|3627|3657
Baishishan||CN|4358|12757
Fountain Valley||US|3371|-11795
Hoskote||IN|1307|7780
Hendala||LK|699|7988
Haripur||PK|3400|7293
Minokamo||JP|3548|13702
Roslavl’|Roslavl'|RU|5395|3286
Stourbridge||GB|5246|-214
Byasanagar||IN|2096|8613
Três Pontas|Tres Pontas|BR|-2137|-4551
Ninghai||CN|3738|12161|Shandong
Manfredonia||IT|4163|1592
Veszprém|Veszprem|HU|4709|1791
Anlong Veaeng||KH|1423|10408
Bayt Lāhyā|Bayt Lahya|PS|3155|3450
Foligno||IT|4295|1270
Zhuzhai||CN|3476|11681
Purbalingga||ID|-739|10936
Xam Nua||LA|2042|10404
Diamond Bar||US|3403|-11781
Kitgum||UG|328|3289
Baden-Baden||DE|4876|824
Bada Barabīl|Bada Barabil|IN|2211|8539
Hattingen||DE|5140|719
Sāmalkot|Samalkot|IN|1706|8218
Caacupé|Caacupe|PY|-2539|-5714
Mukō|Muko|JP|3497|13570
Karīmganj|Karimganj|IN|2487|9236
Livingston||GB|5590|-352
Umm Ruwaba||SD|1291|3122
Ushuaia||AR|-5481|-6832
Nōgata|Nogata|JP|3374|13072
Bobbili||IN|1857|8336
Jinji||CN|2323|11083
Fana||ML|1278|-696
Marseille 11||FR|4329|544
Taunton||US|4190|-7109
Fussa||JP|3574|13932
Ambalangoda||LK|624|8005
Batac City||PH|1806|12056
Oak Lawn||US|4171|-8776
Union||US|4070|-7426
Ankeny||US|4173|-9361
Battir||PS|3170|3512
Malārd|Malard|IR|3567|5098
Weining||CN|2685|10423
Mettur||IN|1179|7780
Chicopee||US|4215|-7261
Sattenapalle||IN|1639|8015
San Vicent del Raspeig||ES|3840|-53
Castlereagh||GB|5457|-588
Kettering||GB|5240|-73
Morondava||MG|-2029|4428
Paudalho||BR|-790|-3518
Qingfu||CN|2844|10452
Jamrud||PK|3400|7138
Pirapora||BR|-1734|-4494
Daokou||CN|3557|11452
Okcheon||KR|3630|12757
Tirūrangādi|Tirurangadi|IN|1104|7592
Yashan||CN|2220|10994
Woluwe-Saint-Lambert||BE|5084|443
Lingayen||PH|1602|12023
Masinloc||PH|1554|11995
Borovichi||RU|5839|3392
Hilden||DE|5117|693
Wellingborough||GB|5230|-69
Mafra||BR|-2611|-4981
Tennala||IN|1099|7594
Aylmer||CA|4540|-7581
Chakradharpur||IN|2268|8563
Oberá|Obera|AR|-2749|-5512
Dörtyol|Doertyol|TR|3684|3623
Limoeiro||BR|-787|-3545
Ureña|Urena|VE|792|-7244
Capitão Poço|Capitao Poco|BR|-175|-4706
Porto Ferreira||BR|-2185|-4748
Açu|Acu|BR|-558|-3691
Sendhwa||IN|2169|7510
Nantai||CN|4092|12280
São Francisco|Sao Francisco|BR|-1595|-4486
Palmares||BR|-868|-3559
Sukuta||GM|1341|-1671
Balai Pungut||ID|106|10129
Talegaon Dābhāde|Talegaon Dabhade|IN|1874|7368
Potenza||IT|4064|1581
Changleng||CN|2870|11582
Saint-Michel||CA|4557|-7362
Hiriyūr|Hiriyur|IN|1394|7662
Rolim de Moura||BR|-1180|-6180
Chino||JP|3599|13815
Mocoa||CO|115|-7665
Boudouaou||DZ|3673|341
Registro||BR|-2449|-4784
Mizuho||JP|3539|13667
Anjangaon||IN|2117|7731
Mon Repos||TT|1028|-6145
Canguçu|Cangucu|BR|-3140|-5268
Hutang||CN|3153|11949
Pul-e Khumrī|Pul-e Khumri|AF|3594|6872
Berwyn||US|4185|-8779
Sanchuan||CN|2675|10066
Charkhi Dādri|Charkhi Dadri|IN|2859|7627
Châu Phong|Chau Phong|VN|1072|10513
Caleta Olivia||AR|-4645|-6752
Ujhāni|Ujhani|IN|2800|7901
Manhattan||US|3918|-9657|Kansas
Honiara||SB|-943|15995
Fier||AL|4073|1956
Trairi||BR|-328|-3927
Sitou||CN|3631|11841
Kaédi|Kaedi|MR|1615|-1351
Bankra||IN|2260|8828
Mendaha||ID|-102|10359
Forest||BE|5082|433
Dabhoi||IN|2218|7343
Kūt-e ‘Abdollāh|Kut-e 'Abdollah|IR|3124|4866
Zibihu||CN|2611|9995
Mutsu||JP|4129|14122
Teghra||IN|2549|8594
Baidi||CN|3106|10959
Sleman||ID|-772|11036
Gaogou||CN|3402|11919
Espinal||CO|415|-7488
Huauchinango||MX|2017|-9805
Vranje||RS|4255|2190
Kirishi||RU|5947|3204
Gölcük|Goelcuek|TR|4072|2982
Khartsyzk||UA|4804|3814
Linghai||CN|4117|12137
Turbaco||CO|1033|-7541
Dongola||SD|1918|3048
Paita||PE|-509|-8111
Kendale Lakes||US|2571|-8041
Smyrna||US|3388|-8451|Georgia
Dearborn Heights||US|4234|-8327
Humaitá|Humaita|BR|-752|-6303
Longshi||CN|3021|10646
Hermanus||ZA|-3442|1923
Moncalieri||IT|4500|768
Rhodes||GR|3644|2822
Obra||IN|2442|8299
Kobo||ET|1003|3985
Xuzhuang||CN|3430|11746
Sankt Augustin||DE|5078|720
Dương Nội|Duong Noi|VN|2098|10575
Ayapel||CO|831|-7514
Tiruvallur||IN|1314|7991
Mandapeta||IN|1686|8193
Kutu||CD|-272|1815
Tirur||IN|1091|7592
Porterville||US|3607|-11902
Kimilili||KE|79|3472
Piscataway||US|4050|-7440
Kandi||BJ|1113|294
Pandak||ID|-791|11029
Ropar||IN|3097|7653
Gongyi||CN|3476|11301
Al Badārī|Al Badari|EG|2699|3142
Netivot||IL|3142|3459
Hendersonville||US|3630|-8662
Roeselare||BE|5095|312
Melo||UY|-3237|-5416
Papatoetoe||NZ|-3697|17484
Eisen||KR|3597|12893
Eilat||IL|2956|3495
Dangila||ET|1127|3683
Bonga||ET|729|3624
Kapenguria||KE|124|3511
Ezhva||RU|6181|5073
Nāmakkal|Namakkal|IN|1122|7817
Toumodi||CI|656|-502
Cuneo||IT|4439|755
Qinnan||CN|3325|11991
Barabai||ID|-258|11538
Arcot||IN|1291|7932
Liski||RU|5098|3950
Gelan||CN|3004|10712
Zvyahel||UA|5059|2761
Lāharpur|Laharpur|IN|2771|8090
Impasugong||PH|831|12500
Trần Văn Thời|Tran Van Thoi|VN|908|10498
Kudamatsu||JP|3401|13187
Kuala Selangor||MY|335|10125
Vryburg||ZA|-2696|2473
Bolvadin||TR|3871|3105
Dalianwan||CN|3903|12170
Changling||CN|4427|12398|Jilin
Chumphon||TH|1050|9918
Mozambique||MZ|-1503|4073
Tirhanimîne|Tirhanimine|MA|3524|-395
Viramgām|Viramgam|IN|2313|7205
Hoàng Liệt|Hoang Liet|VN|2096|10584
Zarrīn Shahr|Zarrin Shahr|IR|3239|5138
San Rafael||VE|1096|-7173
Rocky Mount||US|3594|-7779
Corvallis||US|4456|-12326
Eschweiler||DE|5082|627
Berrouaghia||DZ|3614|291
Tsévié|Tsevie|TG|643|121
Ełk|Elk|PL|5383|2236
San Antonio||PY|-2542|-5755
Aïn Touta|Ain Touta|DZ|3538|590
Olympia||US|4704|-12290
Valdosta||US|3083|-8328
Asadābād|Asadabad|IR|3478|4812
Islāmpur|Islampur|IN|2627|8819|West Bengal
Naviraí|Navirai|BR|-2306|-5419
Bonan||CN|2546|9953
Zile||TR|4030|3589
Serowe||BW|-2239|2671
Dibaya-Lubwe||CD|-416|1986
Karād|Karad|IN|1729|7418
Hanford||US|3633|-11965
Kampung Bukit Baharu||MY|222|10229
Kawm Ḩamādah|Kawm Hamadah|EG|3076|3070
Lubao||PH|1494|12060
Shibirghān|Shibirghan|AF|3667|6575
Hashtgerd||IR|3596|5068
'Ārdamatā|'Ardamata|SD|1348|2249
My Drarga||MA|3038|-947
Zhuyi||CN|3103|10939
Yanam||IN|1673|8221
Klaeng||TH|1278|10165
Świętochłowice|Swietochlowice|PL|5030|1892
Rumonge||BI|-397|2944
Ābu Road|Abu Road|IN|2448|7278
Yongqing||CN|3475|10613
Castle Rock||US|3937|-10486
Linqiong||CN|3042|10346
Snizhne||UA|4802|3876
Greenwood||US|3961|-8611|Indiana
Takizawa||JP|3980|14113
Brazlândia|Brazlandia|BR|-1568|-4820
At Tall||SY|3361|3631
Amuntai||ID|-242|11525
Hà Giang|Ha Giang|VN|2282|10498
Nuevo Casas Grandes||MX|3042|-10791
Hempstead||US|4071|-7362
Buthidaung Town||MM|2088|9253
Wellington||ZA|-3364|1901
Piedade||BR|-2371|-4743
Raxaul||IN|2698|8485
Moonniyur||IN|1106|7590
Novato||US|3811|-12257
Kettering||US|3969|-8417
Bellevue||US|4114|-9589|Nebraska
Tlokweng||BW|-2467|2597
Barwāni|Barwani|IN|2203|7490
Qishan||CN|2984|11772|Anhui
Vyaz’ma|Vyaz'ma|RU|5521|3430
Buriticupu||BR|-432|-4645
Barrow in Furness||GB|5411|-323
Videira||BR|-2701|-5115
Besuki||ID|-773|11370
Rîbniţa|Ribnita|MD|4777|2901
Aurora||CA|4400|-7947
Lanshan||CN|3394|11772
Mangina||CD|60|2931
Shoreline||US|4776|-12234
Decatur||US|3461|-8698|Alabama
Luau||AO|-1071|2222
Oued Rhiou||DZ|3596|92
Anjiang||CN|2732|11010
San Fernando||TT|1028|-6147
Xinqing||CN|4829|12952
Gapyeong||KR|3783|12751
Ksar Hellal||TN|3565|1089
Paramount||US|3389|-11816
Beledweyne||SO|474|4520
Placetas||CU|2231|-7965
Saint-Quentin||FR|4985|329
Mpulungu||ZM|-876|3111
Tønsberg|Tonsberg|NO|5927|1041
Bisceglie||IT|4124|1650
Kottayam||IN|959|7652|Kerala
Pruszków|Pruszkow|PL|5217|2081
Bozüyük|Bozueyuek|TR|3991|3004
Tiruttangal||IN|948|7783
Minamiuonuma||JP|3708|13887
Bossangoa||CF|649|1746
Artur Nogueira||BR|-2257|-4717
Taliwang||ID|-874|11685
Port Arthur||US|2989|-9394
Petlād|Petlad|IN|2248|7280
Dorbod||CN|4686|12444
Sesvete||HR|4583|1612
Yutan||CN|2826|11256
Abington||US|4012|-7512|Pennsylvania
Anderson||US|4011|-8568|Indiana
Wedi||ID|-774|11058
Jālaun|Jalaun|IN|2615|7934
Ahu||CN|3438|11860
Pátzcuaro|Patzcuaro|MX|1951|-10161
Torrelavega||ES|4335|-405
Hidaka||JP|3592|13936
Satte||JP|3607|13973
Djemmal||TN|3562|1076
Periya Semūr|Periya Semur|IN|1136|7769
Ahlen||DE|5176|789
Tamiami||US|2576|-8040
Aïn Defla|Ain Defla|DZ|3626|197
Kas||SD|1251|2429
Paris 05 Panthéon|Paris 05 Pantheon|FR|4884|235
Nazarovo||RU|5601|9042
Hulu Langat||MY|311|10181
Rubizhne||UA|4901|3838
Villa Bruzual||VE|933|-6912
Rāmganj|Ramganj|BD|2310|9085
Madhupur||IN|2427|8664
Dhūri|Dhuri|IN|3037|7587
Pazardzhik||BG|4220|2433
Klimovsk||RU|5536|3753
South Croydon||GB|5136|-9
Towson||US|3940|-7660
Naic||PH|1432|12077
Challakere||IN|1432|7665
Bayan||CN|4608|12739
Etāwa|Etawa|IN|2418|7820
Zouérat|Zouerat|MR|2274|-1247
North Chicopee||US|4218|-7260
Shijōnawate|Shijonawate|JP|3473|13568
Elda||ES|3848|-79
Drean||DZ|3668|775
Licha||CN|3606|11978
Pingjin||CN|3061|10754
Chiplūn|Chiplun|IN|1753|7351
Cần Giờ|Can Gio|VN|1041|10695
Mandlā|Mandla|IN|2260|8037
Olímpia|Olimpia|BR|-2074|-4891
Ābyek|Abyek|IR|3607|5055|Markazi
São José do Rio Pardo|Sao Jose do Rio Pardo|BR|-2160|-4689
Biel/Bienne||CH|4714|725
Sarasota||US|2734|-8253
Šabac|Sabac|RS|4475|1969
Narail||BD|2316|8950
Kalasin||TH|1643|10351
Lesnoy||RU|5762|6308|Sverdlovsk Oblast
Canterbury||GB|5128|108
Bhīmunipatnam|Bhimunipatnam|IN|1789|8345
Eqbāliyeh|Eqbaliyeh|IR|3623|4992|Qazvin Province
Cepu||ID|-715|11159
Kaga-Bandoro||CF|699|1919
Luang Prabang||LA|1989|10215
Sharifabad||PK|3343|7336
Canoinhas||BR|-2618|-5039
Mawlai-Mawïong|Mawlai-Mawiong|IN|2562|9188
Cuango-Luzamba||AO|-915|1804
Caxito||AO|-858|1366
Shilin||CN|2482|10333
Jinotega||NI|1309|-8600
Berëzovskiy|Berezovskiy|RU|5567|8627
Waterloo||SL|834|-1307
Dunfermline||GB|5607|-346
Dompu||ID|-854|11846
Kavanur||IN|1300|8008
Granja||BR|-312|-4083
Reghaïa|Reghaia|DZ|3674|334
Liguo||CN|3455|11733
Huangnihe||CN|4356|12802
Viljoenskroon||ZA|-2721|2695
Tallang-dong||KR|3349|12648
Saint-Jérôme|Saint-Jerome|CA|4578|-7400
West Haven||US|4127|-7295
Miyakojima||JP|2479|12531
Rosemead||US|3408|-11807
Sabinas||MX|2786|-10112
Bad Salzuflen||DE|5209|874
Cuenca||ES|4007|-213
Derbendîxan|Derbendixan|IQ|3511|4569
Euskirchen||DE|5066|679
Estancia||PH|1146|12315
Opava||CZ|4994|1790
Yecheon||KR|3666|12846
Pithāpuram|Pithapuram|IN|1712|8225
Al Khafjī|Al Khafji|SA|2844|4849
Jackson||US|3978|-7486|New Jersey
Highland||US|3413|-11721|California
Kāndi|Kandi|IN|2396|8804
San José de las Lajas|San Jose de las Lajas|CU|2296|-8215
Jelgava||LV|5665|2371
Mamoudzou||YT|-1278|4523
Meerbusch||DE|5125|669
Sangarédi|Sangaredi|GN|1110|-1377
Idappadi||IN|1159|7784
Manzhouli||CN|4960|11743
Caaguazú|Caaguazu|PY|-2547|-5602
Huguo||CN|2859|10537
Liuji||CN|3436|11705
Asenovgrad||BG|4202|2487
Sāhibābād Daulotpur|Sahibabad Daulotpur|IN|2875|7711
Bandar Labuan||MY|528|11525
Mount Prospect||US|4207|-8794
Punganūru|Punganuru|IN|1337|7857
Liangzhai||CN|3450|11675
Wolfenbüttel|Wolfenbuettel|DE|5216|1054
Huyton||GB|5341|-284
Bhamo||MM|2425|9723
Rio de Mouro||PT|3877|-933
Hürth|Huerth|DE|5087|687
Luputa||CD|-716|2370
Jaguaquara||BR|-1353|-3997
Barry||GB|5140|-328
Odienné|Odienne|CI|951|-756
San Josecito||VE|766|-7222
Boghni||DZ|3654|395
Niort||FR|4632|-46
Ghātāl|Ghatal|IN|2266|8773
Burauen||PH|1098|12489
Odivelas||PT|3879|-918
Hamura||JP|3576|13932
Colton||US|3407|-11731
San Marcos||SV|1366|-8918
Sibonga||PH|1002|12362
Konan||JP|3500|13610|Shiga
Wangji||CN|3398|11775
Boa Viagem||BR|-513|-3973
Belfort||FR|4764|685
Giurgiu||RO|4389|2596
Sāgar|Sagar|IN|1416|7503
Sihor||IN|2171|7196
Huacho||PE|-1112|-7761
Mūndka|Mundka|IN|2868|7703
Al Mayādīn|Al Mayadin|SY|3502|4045
Belorechensk||RU|4477|3987
El Banco||CO|900|-7398
San Bernardino Tlaxcalancingo||MX|1903|-9828
Himimachi||JP|3686|13699
Dumyāţ al Jadīdah|Dumyat al Jadidah|EG|3143|3168
Bafang||CM|516|1018
Chelghoum el Aïd|Chelghoum el Aid|DZ|3616|617
Deglur||IN|1855|7758
Acopiara||BR|-610|-3945
Meikle Earnock||GB|5575|-403
Hamilton||GB|5577|-403
Madhepura||IN|2592|8679
Modica||IT|3686|1476
Bāndarban|Bandarban|BD|2220|9222
Nanzhou||CN|2936|11241
Pocatello||US|4287|-11245
Bradenton||US|2750|-8257
Pirojpur||BD|2258|8998
Swedru||GH|554|-70
Bukit Tengah||MY|535|10044
Bārāmati|Baramati|IN|1815|7458
Mahāsamund|Mahasamund|IN|2111|8209
Narva||EE|5938|2819
Jinka||ET|565|3665
Nelson||NZ|-4127|17328
Ain El Aouda||MA|3380|-679
Weymouth||US|4222|-7094
Sittingbourne||GB|5134|73
Port Charlotte||US|2698|-8209
Tharyarwady||MM|1765|9579
Yunjin||CN|2908|10564
Bom Despacho||BR|-1974|-4525
Normal||US|4051|-8899
Ajaccio||FR|4192|874
Jagüey Grande|Jagueey Grande|CU|2253|-8113
Javānrūd|Javanrud|IR|3481|4649
Macclesfield||GB|5326|-213
Az̧ Z̧a‘āyin|Az Za'ayin|QA|2558|5148
Teramo||IT|4266|1370
Bahlā’|Bahla'|OM|2298|5730
Sidhi||IN|2440|8188
Luojing||CN|3148|12134
Krasnokamensk||RU|5009|11803
Guapimirim||BR|-2254|-4298
Spring||US|3008|-9542
Presidente Franco||PY|-2556|-5461
Allapattah||US|2581|-8022
Okaya||JP|3606|13805
Durbanville||ZA|-3383|1865
Dullewala||PK|3183|7144
Kérou|Kerou|BJ|1083|210
Pir Jo Goth||PK|2759|6862
Gravesend||GB|5144|37
Pemangkat||ID|117|10897
Richland||US|4629|-11928
Eastleigh||GB|5097|-135
San Miguel Zinacantepec||MX|1928|-9974
Euless||US|3284|-9708
Sau Mau Ping||HK|2232|11423
Eldorado||AR|-2640|-5462
Campo Belo||BR|-2090|-4528
Kāsaragod|Kasaragod|IN|1250|7499
Garhchiroli||IN|2018|8001
Blue Springs||US|3902|-9428
Cajicá|Cajica|CO|492|-7403
Koumra||TD|892|1755
East Pensacola Heights||US|3043|-8718
Kalamata||GR|3704|2211
As Sāḩil|As Sahil|EG|2706|3134
Puttūr|Puttur|IN|1344|7955|Andhra Pradesh
Diffa||NE|1332|1261
Jalor||IN|2535|7262
Nirgua||VE|1015|-6856
Samāna|Samana|IN|3015|7620
Bangassou||CF|474|2282
Cerignola||IT|4127|1590
Aranjuez||ES|4003|-360
Rāzampeta|Razampeta|IN|1420|7916
Wāri|Wari|IN|2115|7901
Chilanga Township||ZM|-1557|2827
Kwaggafontein||ZA|-2533|2894
Shella||IN|2518|9164
Hacienda Heights||US|3399|-11797
Fangcun||CN|3409|11747
Palmaner||IN|1320|7875
Xihu||TW|2396|12048
Kavála|Kavala|GR|4094|2441
Deolāli|Deolali|IN|1994|7383|Maharashtra
Lozova||UA|4889|3631
Nuevitas||CU|2154|-7726
Suzaka||JP|3665|13832
Vannes||FR|4766|-276
Kanakapura||IN|1255|7742
Schweinfurt||DE|5005|1022
Wokha||IN|2610|9426
Neustadt an der Weinstraße|Neustadt an der Weinstrasse|DE|4935|814
Trani||IT|4128|1641
Sartrouville||FR|4895|219
Umred||IN|2085|7932
Şabbāshahr|Sabbashahr|IR|3558|5111
Yongjian||CN|2543|10021
Bandar-e Torkaman||IR|3690|5407
Iwade||JP|3425|13532
Maisons-Alfort||FR|4881|244
Kālna|Kalna|IN|2322|8836
Ribeira do Pombal||BR|-1083|-3854
Huesca||ES|4214|-41
Xiazhuang||CN|2540|10083|Yunnan
Beberibe||BR|-418|-3813
Barbosa||CO|644|-7533|Antioquia
Timashyovsk||RU|4562|3895
Saint-Louis||RE|-2129|5541
Lagoa da Prata||BR|-2002|-4554
Mingcun||CN|3675|11964
Severomorsk||RU|6907|3341
Pandamaran||MY|301|10142
Phong Thạnh|Phong Thanh|VN|932|10535
Barra||BR|-1109|-4314
Chaniá|Chania|GR|3551|2403
Siena||IT|4332|1133
Mondlo||ZA|-2798|3072
Domodedovo||RU|5544|3775
Chenārān|Chenaran|IR|3665|5912
Eger||HU|4790|2037
Pallichal||IN|845|7703
Jacona de Plancarte||MX|1996|-10231
Pīshvā|Pishva|IR|3531|5173
Tāndoni|Tandoni|IN|1093|7809
Pārvatipuram|Parvatipuram|IN|1878|8343
Lingcheng||CN|3382|11811
Cathedral City||US|3378|-11647
Meaux||FR|4896|288
Lakewood||US|4010|-7422|New Jersey
Kericho||KE|-37|3528
Portici||IT|4082|1434
Vyshniy Volochëk|Vyshniy Volochek|RU|5759|3457
Kotharia||IN|2223|7082
Ottapalam||IN|1077|7638
Al Ibrāhīmīyah|Al Ibrahimiyah|EG|3072|3156
Kurihama||JP|3523|13970
Elyria||US|4137|-8211
Mongo||TD|1219|1869
Pulheim||DE|5100|681
Bỉm Sơn|Bim Son|VN|2008|10586
Dīdwāna|Didwana|IN|2740|7458
Jardines de la Silla||MX|2563|-10019
Ostrołęka|Ostroleka|PL|5309|2158
Starachowice||PL|5104|2107
Markala||ML|1368|-607
Pensacola||US|3042|-8722
Wheaton||US|4187|-8811|Illinois
Kintampo||GH|806|-173
Mercedes||PH|1411|12301
Assi Bou Nif||DZ|3569|-50
Commerce City||US|3981|-10493
Santiago Teyahualco||MX|1966|-9912
Begampur||IN|2873|7707
Charikar||AF|3501|6917
Arao||JP|3298|13045
Jinding||CN|2644|9944
Blois||FR|4759|133
Smethwick||GB|5249|-197
Al Marāghah|Al Maraghah|EG|2670|3160
Safaga||EG|2675|3394
Hoboken||US|4074|-7403
Watsonville||US|3691|-12176
Kongoussi||BF|1333|-153
Gaddi Annaram||IN|1737|7852
Coatepec||MX|1945|-9696
Dumraon||IN|2555|8415
Miyoshi||JP|3480|13285|Hiroshima
Anapa||RU|4489|3732
El Kef||TN|3617|870
Évora|Evora|PT|3857|-790
Frýdek-Místek|Frydek-Mistek|CZ|4968|1835
San Bartolomé de Tirajana|San Bartolome de Tirajana|ES|2792|-1557
Pamplona||CO|738|-7265
Nerupperichchal||IN|1116|7737
Ercolano||IT|4081|1435
Goshogawara||JP|4080|14044
Nihommatsu||JP|3758|14043
Lake Havasu City||US|3448|-11432
Qingxichang||CN|2840|10890
Papantla de Olarte||MX|2045|-9732
Jaggaiahpet||IN|1689|8010
Hvidovre||DK|5564|1248
Jinhua||CN|2654|9992|Yunnan
Les Abymes||GP|1627|-6151
Buguruslan||RU|5366|5244
El Viejo||NI|1266|-8717
Inada||JP|3643|14052
Marechal Cândido Rondon|Marechal Candido Rondon|BR|-2456|-5406
Buíque|Buique|BR|-862|-3716
Menemen||TR|3861|2707
Extrema||BR|-2285|-4632
Braintree||GB|5188|55
Ilo||PE|-1763|-7134
Buzhuang||CN|3691|11956
Rampur Hat||IN|2418|8778
Brive-la-Gaillarde||FR|4516|153
Chystyakove||UA|4804|3860
Klinteby Frihed||DK|5520|1160
Avedøre|Avedore|DK|5563|1246
Khanapuram Haveli||IN|1726|8017
Arles||FR|4368|463
Goālpāra|Goalpara|IN|2618|9063
Little Havana||US|2577|-8023
Tuni||IN|1736|8255
Shiquan||CN|3304|10824
Revere||US|4241|-7101
Yangtun||CN|3488|11688
Weymouth||GB|5061|-246
Porto Feliz||BR|-2321|-4752
Chortoq||UZ|4107|7182
Suphan Buri||TH|1447|10012
Beauvais||FR|4943|208
Laxmangarh||IN|2782|7503
Río Tercero|Rio Tercero|AR|-3218|-6411
Zhangfeng||CN|2419|9780
Shāhpur|Shahpur|IN|1670|7684|Karnataka
West New York||US|4079|-7401
Itabirito||BR|-2025|-4380
Itupiranga||BR|-513|-4933
Los Polvorines||AR|-3450|-5871
Voi||KE|-340|3856
Bhongīr|Bhongir|IN|1752|7889
Chaozhou||TW|2255|12054
Tōkamachi|Tokamachi|JP|3713|13877
Puttūr|Puttur|IN|1276|7520|Karnataka
Chaeryŏng-ŭp|Chaeryong-up|KP|3840|12562
Yucaipa||US|3403|-11704
Porto Nacional||BR|-1071|-4842
Châteauroux|Chateauroux|FR|4681|169
São Tomé|Sao Tome|ST|34|673
Sri Dūngargarh|Sri Dungargarh|IN|2810|7401
Kateríni|Katerini|GR|4027|2251
Ayodhya||IN|2680|8220
Natitingou||BJ|1030|138
Montesilvano||IT|4251|1415
Sampang||ID|-719|11324
Mubarakpur||IN|2609|8329
Pathum Wan||TH|1374|10052
Ōami|Oami|JP|3552|14032
Yousuo||CN|2603|10007
Amalāpuram|Amalapuram|IN|1658|8201
Gilroy||US|3701|-12157
Tomé|Tome|CL|-3662|-7296
Hell-Ville||MG|-1340|4827
Arsikere||IN|1331|7626
Fryazevo||RU|5573|3846
Phaltan||IN|1799|7443
Kabale||UG|-125|2999
Zhaozhuang||CN|3474|11646
Poinciana||US|2814|-8146
Ashta||IN|2302|7672|Madhya Pradesh
Sandīla|Sandila|IN|2707|8051
Tingo María|Tingo Maria|PE|-930|-7600
Santa Isabel||BR|-2332|-4622
Silivri||TR|4107|2825
Cholet||FR|4706|-88
Novena||SG|132|10384
Zawiercie||PL|5049|1942
Ar Rastan||SY|3493|3673
Sinan||KR|3483|12611
Bagheria||IT|3808|1351
Vikārābād|Vikarabad|IN|1734|7790
Naka||JP|3605|14017
Gummersbach||DE|5103|756
Cava Dè Tirreni|Cava De Tirreni|IT|4070|1471
Baruipur||IN|2237|8843
Rioverde||MX|2193|-9999
Tanjungagung||ID|-394|10380
Oosterhout||NL|5164|486
Gulariyā|Gulariya|NP|2821|8135
Banes||CU|2096|-7572
Miryang||KR|3549|12875
Fréjus|Frejus|FR|4343|674
Zaragoza||PH|1545|12080
Butterworth||ZA|-3233|2815
Al Sajaah||AE|2532|5563
Lahbab||AE|2504|5559
‘Izbat ‘Alī as Sayyid|'Izbat 'Ali as Sayyid|EG|3116|3015
Thái Bình|Thai Binh|VN|2045|10634
Itapagé|Itapage|BR|-369|-3959
Hatogaya-honchō|Hatogaya-honcho|JP|3583|13974
Ciudad de Huajuapan de León|Ciudad de Huajuapan de Leon|MX|1781|-9778
Mediaş|Medias|RO|4617|2435
Khanzhonkivskyi||UA|4810|3804
Ben Jerrar||MA|3026|-950
Bartolomé Masó|Bartolome Maso|CU|2017|-7694
Bitlis||TR|3840|4211
Kingsport||US|3655|-8256
Swakopmund||NA|-2268|1453
Choudwar||IN|2054|8592
Tangzhang||CN|3415|11725
Levittown||US|4016|-7483|Pennsylvania
Alexandroupoli||GR|4085|2588
Aversa||IT|4097|1421
Shāhābād|Shahabad|IN|1713|7694|Karnataka
Waiblingen||DE|4883|932
Nueva Guinea||NI|1169|-8446
Palm Beach Gardens||US|2682|-8014
Pantin||FR|4889|241
Velletri||IT|4169|1278
Tha Maka||TH|1390|9977
Sultānganj|Sultanganj|IN|2524|8674
Congonhas||BR|-2051|-4386
Enerhodar||UA|4749|3466
Acre||IL|3293|3508
Patuto||PH|1412|12097
Mandi Dabwāli|Mandi Dabwali|IN|2997|7470
Tân Uyên|Tan Uyen|VN|1108|10679
Buseresere||TZ|-305|3189
Lingwu||CN|3810|10634
Taoyuan||CN|3385|11777|Jiangsu
'Alī Ābād-e Katūl|'Ali Abad-e Katul|IR|3691|5487
Imara Daima Estate||KE|-132|3688
Verviers||BE|5059|586
Bordj el Bahri||DZ|3679|325
San José del Guaviare|San Jose del Guaviare|CO|257|-7264
Delmiro Gouveia||BR|-939|-3800
Rondon do Pará|Rondon do Para|BR|-478|-4807
Nordhorn||DE|5243|707
Cocorote||VE|1032|-6878
Āgaro|Agaro|ET|785|3665
Port Shepstone||ZA|-3074|3045
Adilcevaz||TR|3880|4273
Trichardt||ZA|-2649|2923
Saint-Brieuc||FR|4852|-277
Konch||IN|2599|7915
Yokkaichi||JP|3354|13133|Oita
Milford||US|4122|-7306|Connecticut
Beisu||CN|3815|11481
Bandar-e Genāveh|Bandar-e Genaveh|IR|2958|5052
Cửa Nam|Cua Nam|VN|2102|10585
Bāprola|Baprola|IN|2864|7701
Kota Tinggi||MY|174|10390
Muadamiyat al-Sham||SY|3346|3620
Delano||US|3577|-11925
Colcapirhua||BO|-1739|-6624
Universitäts- und Hansestadt Greifswald|Universitats- und Hansestadt Greifswald|DE|5409|1340
West Sacramento||US|3858|-12153
Wulingyuan||CN|2935|11054
Malingshan||CN|3420|11836
Yartsevo||RU|5506|3270
Huntersville||US|3541|-8084
Pabbi||PK|3401|7179
Krasnokamsk||RU|5808|5576
Venkatagiri||IN|1396|7958
Ergani||TR|3827|3975
Perth Amboy||US|4051|-7427
Río Grande|Rio Grande|AR|-5379|-6771
Cuxhaven||DE|5387|870
São Francisco do Sul|Sao Francisco do Sul|BR|-2624|-4864
Ridder||KZ|5035|8352
Shiogama||JP|3832|14103
Hualong||CN|3695|11859
Wetzlar||DE|5056|850
Bau||MY|142|11015
Palapye||BW|-2255|2713
Tramandaí|Tramandai|BR|-2998|-5013
Boadilla del Monte||ES|4040|-388
Ålesund|Alesund|NO|6247|615
Kahnūj|Kahnuj|IR|2794|5770
Utrera||ES|3719|-578
Dianbu||CN|3670|12035
Ţūkh|Tukh|EG|3035|3120
Zabīd|Zabid|YE|1420|4332
Southaven||US|3499|-9001
Brentwood||GB|5162|31
Niono||ML|1425|-599
Imbituba||BR|-2824|-4867
Dabhel||IN|2041|7288
Amora||PT|3863|-912
Saint Peters||US|3880|-9063
Daxing||CN|2726|10086|Yunnan
Terbanggi Besar||ID|-488|10522
Maiquetía|Maiquetia|VE|1059|-6696
Puji||CN|3613|11972
Downtown DC||US|3889|-7702
Caucagüito|Caucagueito|VE|1049|-6674
Pryluky||UA|5060|3238
Lalian||PK|3182|7280
Harrisonburg||US|3845|-7887
Corroios||PT|3864|-915
Biswān|Biswan|IN|2750|8100
Peabody||US|4253|-7093
Lautoka||FJ|-1762|17745
Thongwa||MM|1676|9652
Qabula||PK|3018|7307
Placentia||US|3387|-11787
Jaén|Jaen|PE|-571|-7881
Siruguppa||IN|1563|7689
Kosi||IN|2779|7744
Jette||BE|5087|433
Lenexa||US|3895|-9473
DeSoto||US|3259|-9686
Mollet del Vallès|Mollet del Valles|ES|4154|221
Pursat||KH|1254|10392
Pir Mahal||PK|3077|7243
Ciudad Bolivia||VE|835|-7057
Burlington||US|3610|-7944|North Carolina
Sironj||IN|2410|7769
Nametil||MZ|-1572|3934
Menden||DE|5144|778
Montauban||FR|4402|135
Tomiya||JP|3839|14089
South Hill||US|4714|-12227
Kyaiklat||MM|1645|9572
Tarhuna||LY|3244|1363
Charleville-Mézières|Charleville-Mezieres|FR|4977|472
Albi||FR|4393|215
Campos do Jordão|Campos do Jordao|BR|-2274|-4559
Al ‘Azīzīyah|Al 'Aziziyah|LY|3253|1302
Xingqiao||CN|3040|12025
Jangaon||IN|1773|7915
Esher||GB|5137|-37
Ivato||MG|-1880|4748
Mithi||PK|2474|6980
Daudnagar||IN|2503|8440
Paraíso do Tocantins|Paraiso do Tocantins|BR|-1018|-4887
Zalău|Zalau|RO|4720|2305
Hannan||JP|3433|13525
Elkhart||US|4168|-8598
Bergkamen||DE|5162|764
Kamifukuoka||JP|3587|13951
Frechen||DE|5091|681
Óbidos|Obidos|BR|-192|-5552
La Crosse||US|4380|-9124
Chagni||ET|1096|3650
Dandeli||IN|1527|7462
Ramapuram||IN|1303|8018|Tamil Nadu
Welland||CA|4298|-7925
Plottier||AR|-3897|-6823
Oak Park||US|4189|-8778|Illinois
Mansoûra|Mansoura|DZ|3486|-134
Ponticelli||IT|4085|1433
Noshiro||JP|4021|14003
Songlingcun||CN|4029|11827
Santo Estêvão|Santo Estevao|BR|-1243|-3925
Tengréla|Tengrela|CI|1048|-641
Florissant||US|3879|-9032
Kalamansig||PH|655|12405
Fryazino||RU|5596|3805
Sammamish||US|4764|-12208
Dornbirn||AT|4741|974
Yunshan||CN|3682|12023|Shandong
Maluñgun|Malungun|PH|628|12528
Kakata||LR|653|-1035
Kobryn||BY|5221|2436
Matamoros||MX|2553|-10323
Hervey Bay||AU|-2529|15277
Cangandala||AO|-978|1643
Pula||HR|4487|1385
Dapeng||CN|3428|11708
Victoria||PH|1318|12128|Mimaropa
Sanzhuang||CN|3550|11917
Shiraoka||JP|3602|13966
Zarinsk||RU|5371|8494
Inhumas||BR|-1636|-4950
Sé|Se|MO|2219|11355
Matilda Estate||SG|140|10390
Tres Arroyos||AR|-3838|-6028
Mudhol||IN|1633|7528
Ban Talat Yai||TH|788|9840
Erbaa||TR|4067|3657
Tavşanlı|Tavsanli|TR|3954|2950
Arandas||MX|2071|-10235
Albany||US|4464|-12311|Oregon
Zhawa||CN|3721|7963
Sandwīp|Sandwip|BD|2251|9145
Antratsyt||UA|4812|3909
Jitai||CN|3676|11874
Ban Lak Song||TH|1369|10040
Hoffman Estates||US|4204|-8808
Nyagan||RU|6214|6539
Tiberias||IL|3279|3553
Sar-e Pul||AF|3622|6593
Ad Darwa||MA|3337|-754
Tarbes||FR|4323|7
Dobo||ID|-576|13423
Guaxupé|Guaxupe|BR|-2131|-4671
Fontenay-sous-Bois||FR|4885|248
Kimry||RU|5687|3736
Mouscron||BE|5074|321
Ar Riqqah||KW|2915|4809
Ta Khmau||KH|1148|10495
Zizhuang||CN|3436|11749
Parobé|Parobe|BR|-2963|-5083
Liangji||CN|3396|11797
Chake Chake||TZ|-525|3977
Thodupuzha||IN|989|7672
Methuen||US|4273|-7119
Kirumba||CD|-109|2929
Thomazeau||HT|1865|-7209
Kariya||JP|3475|13439|Hyōgo
Caetité|Caetite|BR|-1407|-4248
Glendora||US|3414|-11787
Lamía|Lamia|GR|3890|2243
Sātkania|Satkania|BD|2208|9205
Jūrmala|Jurmala|LV|5697|2377
Mokolo||CM|1074|1380
Huamantla||MX|1931|-9793
Ānwén|Anwen|CN|2906|12044|Zhejiang
Izumi||JP|3208|13037|Kagoshima
Al Aaroui||MA|3501|-301
Dunstable||GB|5189|-52
Ciudad Piar||VE|745|-6332
Port Macquarie||AU|-3143|15291
Nioro||ML|1523|-959
Kepanjen||ID|-813|11257
San Severo||IT|4169|1538
Dashahe||CN|3454|11662
Roskilde||DK|5564|1208
Gjilan||XK|4246|2147
Usulután|Usulutan|SV|1334|-8844
Brookhaven||US|3386|-8434
Évry|Evry|FR|4863|244
Thị Trấn Phước Bửu|Thi Tran Phuoc Buu|VN|1053|10740
Duzhou||CN|2988|10708
Corralillo||CU|2298|-8059
Levittown||US|4073|-7351|New York
Meybod||IR|3225|5402
Secondigliano||IT|4090|1427
Sa'dah||YE|1694|4376
Palm Desert||US|3372|-11638
Zhongxin||CN|2662|10127
Devakottai||IN|995|7882
Bad Homburg vor der Höhe|Bad Homburg vor der Hoehe|DE|5023|862
Porvoo||FI|6039|2567
Arwal||IN|2524|8467
Louveira||BR|-2309|-4695
Willich||DE|5126|655
Puertollano||ES|3869|-411
Ostuncalco||GT|1487|-9162
Weimiao||CN|3458|11707
Joplin||US|3708|-9451
Blora||ID|-697|11142
Boundiali||CI|952|-649
Mahdia||TN|3550|1106
São Gabriel da Cachoeira|Sao Gabriel da Cachoeira|BR|-12|-6709
Orhangazi||TR|4049|2931
Baljurashi||SA|1986|4156
Enid||US|3640|-9788
Calvià|Calvia|ES|3957|251
Palmas||BR|-2648|-5199|Paraná
Tiu Keng Leng||HK|2230|11425
Qishan||CN|3463|11680|Jiangsu
Lower Sackville||CA|4478|-6368
Kāliyāganj|Kaliyaganj|IN|2563|8833
Nasīrābād|Nasirabad|IN|2630|7473
Mampong||GH|706|-140
Léo|Leo|BF|1110|-211
Saint John’s|Saint John's|AG|1712|-6184
Ijebu-Jesa||NG|768|482
Wanguru||KE|-68|3736
Vidnoye||RU|5555|3771
Qoryooley||SO|179|4453
Bonita Springs||US|2634|-8178
São Lourenço|Sao Lourenco|CN|2219|11353
Kasba Tadla||MA|3260|-627
Irondequoit||US|4321|-7758
Zepu||CN|3819|7727
Yeonggwang||KR|3528|12651
Caldwell||US|4366|-11669
Segovia||ES|4095|-412
Minnetonka||US|4491|-9350
En Nedjma||DZ|3565|-57
Mikkeli||FI|6169|2727
Bitonto||IT|4111|1669
Liuquan||CN|3443|11730
Futtsu||JP|3531|13982
Morecambe||GB|5407|-286
Shahr-e Bābak|Shahr-e Babak|IR|3012|5512
Pinellas Park||US|2784|-8270
Tagawa||JP|3363|13080
Xanxerê|Xanxere|BR|-2688|-5240
Ibiporã|Ibipora|BR|-2327|-5105
Tijucas||BR|-2724|-4863
Battle Creek||US|4232|-8518
Maha Sarakham||TH|1618|10330
Khagaul||IN|2558|8505
Yeongam||KR|3480|12670
Redhill||GB|5124|-17
Barinitas||VE|876|-7041
Tachilek||MM|2045|9988
Takāb|Takab|IR|3640|4711
Mazara del Vallo||IT|3766|1259
Emden||DE|5337|721
Welwyn Garden City||GB|5180|-21
Rurópolis|Ruropolis|BR|-410|-5491
Cardona||PH|1449|12123
Sado||JP|3802|13836
Arganda||ES|4030|-344
Qiryat Motsqin||IL|3284|3508
Miura||JP|3514|13962
Agustín Codazzi|Agustin Codazzi|CO|1004|-7324
Zhefang||CN|2427|9828
Horsham||GB|5106|-33
Casa Grande||US|3288|-11176
Ksar Chellala||DZ|3521|232
Viana||BR|-322|-4500|Maranhão
The Villages||US|2893|-8196
Grand Island||US|4093|-9834|Nebraska
Sūsangerd|Susangerd|IR|3156|4819
Changanācheri|Changanacheri|IN|944|7654
Đố Sơn|GJo Son|VN|2071|10679
Sanhui||CN|3008|10659
Jendouba||TN|3650|878
Grapevine||US|3293|-9708
Clamart||FR|4880|227
Tŭytepa|Tuytepa|UZ|4103|6936
Shorāpur|Shorapur|IN|1652|7676
Neu-Ulm||DE|4839|1001
Bol||TD|1347|1471
Stratford||US|4118|-7313
Uriangato||MX|2014|-10118
Quíbor|Quibor|VE|993|-6962
Māndvi|Mandvi|IN|2283|6935|Gujarat
El Nido||PH|1119|11940
Rajgangpur||IN|2220|8458
Patiya||BD|2230|9198
Kentwood||US|4287|-8564
Kangāvar|Kangavar|IR|3450|4797
Morrinhos||BR|-1773|-4910|Goiás
Tarma||PE|-1142|-7569
Nkowakowa||ZA|-2389|3029
Chautārā|Chautara|NP|2778|8571
Gopālganj|Gopalganj|BD|2322|9006
Tulun||RU|5457|10058
Lingen||DE|5252|733
Samfya||ZM|-1136|2956
Brejo da Madre de Deus||BR|-815|-3637
Sapé|Sape|BR|-710|-3523
Marseille 10||FR|4328|542
Venice||IT|4544|1233
Ozar||IN|2009|7393
Coronel Oviedo||PY|-2545|-5644
Balţīm|Baltim|EG|3156|3109
Barreiro||PT|3866|-907
Peranāmpattu|Peranampattu|IN|1293|7872
City of Milford (balance)||US|4122|-7306
Dianzi||CN|3690|11987
Gumlā|Gumla|IN|2304|8454
Châlons-en-Champagne|Chalons-en-Champagne|FR|4895|437
Teoloyucan||MX|1975|-9918
Tigard||US|4543|-12277
East Hartford||US|4178|-7261
Rāmnagar|Ramnagar|IN|2939|7913|Uttarakhand
Vazhakkala||IN|1001|7633
Nichinan||JP|3160|13137
Dartford||GB|5145|21
Siocon||PH|771|12214
Phra Nakhon||TH|1377|10050
Kabbasin||SY|3643|3757
Shujālpur|Shujalpur|IN|2341|7671
Apple Valley||US|4473|-9322|Minnesota
Plainfield||US|4063|-7441|New Jersey
Susono||JP|3517|13891
Qulsary||KZ|4695|5402
Leesburg||US|3912|-7756|Virginia
Erftstadt||DE|5081|679
Aïn Oulmene|Ain Oulmene|DZ|3592|530
Bejaâd|Bejaad|MA|3277|-639
Kapchorwa||UG|140|3445
Tirumangalam||IN|982|7798
Krujë|Kruje|AL|4151|1979
Panlong||CN|2950|10537|Chongqing
Sidlaghatta||IN|1339|7786
Fuchū|Fuchu|JP|3439|13251|Hiroshima
El Bagre||CO|760|-7481
Miyako||JP|3965|14194|Iwate
Leopoldina||BR|-2153|-4264
Parsippany||US|4086|-7443
Martin||SK|4907|1892
Musina||ZA|-2235|3004
Coral Gables||US|2572|-8027
Gangshang||CN|3452|11812
Neubrück|Neubrueck|DE|5113|664
Khurai||IN|2404|7833
Kayna||CD|-61|2917
Comal||ID|-691|10953
Seydişehir|Seydisehir|TR|3742|3185
Guanshan||CN|3380|11787
Ivanteyevka||RU|5597|3792
Puerto Berrío|Puerto Berrio|CO|649|-7440
The Trails of Frisco||US|3316|-9687
Hilsa||IN|2532|8528
Sidi Taibi||MA|3419|-668
Staines||GB|5143|-51
Hikari||JP|3396|13195
Datong||CN|2860|10667|Chongqing
Khalkhāl|Khalkhal|IR|3762|4853
Rampura Phul||IN|3028|7524
Kot Mumin||PK|3219|7303
Tadmur||SY|3456|3828
Pom Prap Sattru Phai||TH|1376|10051
The Hammocks||US|2567|-8044
Jesús Menéndez|Jesus Menendez|CU|2116|-7648
Ţarīf Kalbā|Tarif Kalba|AE|2507|5633
Bunawan||PH|817|12599
Ubauro||PK|2816|6973
Gostivar||MK|4180|2091
Fatwa||IN|2551|8531
Gombong||ID|-761|10951
Tūndla|Tundla|IN|2721|7824
Acayucan||MX|1795|-9491
Żoliborz|Zoliborz|PL|5227|2099
Az̧ Z̧ulayl|Az Zulayl|JO|3212|3628
Birkat as Sab‘|Birkat as Sab'|EG|3063|3108
Royal Leamington Spa||GB|5229|-152
Mannārakkāt|Mannarakkat|IN|1099|7646
Shuijiang||CN|2925|10728
Tobias Barreto||BR|-1118|-3800
Metpalle||IN|1885|7863
Whangarei||NZ|-3573|17432
Kosonsoy||UZ|4125|7155
Gurlan||UZ|4184|6039
Cimitarra||CO|631|-7395
Babīlā|Babila|SY|3347|3633
Hà Đông|Ha GJong|VN|2097|10578
Buckeye||US|3337|-11258
Naya Gaon||IN|3078|7679
Repalle||IN|1602|8083
Hunsūr|Hunsur|IN|1230|7629
Kyōtango|Kyotango|JP|3561|13504
Teplice||CZ|5064|1382
Vittoria||IT|3695|1453
Donetsk||RU|4834|3995
El‘ad|El'ad|IL|3205|3496
Tocumen||PA|909|-7938
Flagami||US|2576|-8032
Vigia||BR|-86|-4814
Phra Nakhon Si Ayutthaya||TH|1435|10058
Guanzhuang||CN|3626|11919|Shandong
Baijiantan||CN|4569|8514
Barranqueras||AR|-2748|-5894
Catalina Foothills||US|3230|-11092
Boende||CD|-28|2088
Salo||FI|6038|2313
Legionowo||PL|5240|2093
Yerba Buena||AR|-2681|-6530
Narbonne||FR|4318|300
Lahr||DE|4834|787
Monte Alto||BR|-2126|-4850
Padang Serai||MY|551|10055
Fuchūchō|Fuchucho|JP|3457|13324
Chinú|Chinu|CO|911|-7540
Belleville||CA|4417|-7738
Gelendzhik||RU|4458|3807
Hinckley||GB|5254|-138
Yasu||JP|3510|13602
Rajanpur||PK|2910|7033
Mao||TD|1412|1531
Manaung||MM|1885|9373
Saint-Malo||FR|4865|-201
Estância Velha|Estancia Velha|BR|-2965|-5117
Sidikalang||ID|275|9831
Oshnavīyeh|Oshnaviyeh|IR|3704|4510
Merzifon||TR|4087|3546
Phetchabun||TH|1642|10116
Lakewood||US|4148|-8180|Ohio
Adenta||GH|571|-15
Al Ḩusaynīyah|Al Husayniyah|EG|3086|3192
Yūki|Yuki|JP|3630|13988
Lytkarino||RU|5558|3791
Shanji||CN|3420|11760
Sangkapura||ID|-585|11265
Suhum||GH|604|-45
Saint Croix||VI|1773|-6475
Nanjangūd|Nanjangud|IN|1212|7668
Lhünzhub|Lhuenzhub|CN|2989|9126
Skien||NO|5921|961
Ōi|Oi|JP|3585|13952
Jaru||BR|-1044|-6247
Ibbenbueren||DE|5228|771
Vila-real||ES|3994|-10
Tolga||DZ|3472|538
Kingisepp||RU|5938|2861
Herning||DK|5614|898
Kizlyar||RU|4385|4671
Passau||DE|4857|1343
Abovyan||AM|4027|4463
Pèlèngana|Pelengana|ML|1343|-622
El Negrito||HN|1532|-8770
Clacton-on-Sea||GB|5179|116
Gronau||DE|5221|702
Kawalu||ID|-738|10821
Zhob||PK|3134|6945
Cumbernauld||GB|5595|-399
Khorramdarreh||IR|3621|4920
Turbo||CO|809|-7673
Kavaklı|Kavakli|TR|4109|2833
Deçan|Decan|XK|4254|2029
Laval||FR|4807|-77
Hyères|Hyeres|FR|4312|613
Kyaukse||MM|2161|9614
Amahai||ID|-334|12892
Forbesganj||IN|2630|8727
Cần Đước|Can GJuoc|VN|1051|10660
North La Crosse||US|4385|-9125
Burien||US|4747|-12235
Nithari||IN|2870|7705
Ambatondrazaka||MG|-1783|4842
Tarnobrzeg||PL|5057|2168
Çarşamba|Carsamba|TR|4120|3672
Tafo||GH|673|-161
Tūyserkān|Tuyserkan|IR|3455|4844
Hanyuan||CN|3283|10625|Shaanxi
Langenhagen||DE|5244|974
Gallarate||IT|4566|879
Nova Venécia|Nova Venecia|BR|-1871|-4040
Havertown||US|3998|-7531
Vargem Grande Paulista||BR|-2360|-4703
Arjona||CO|1025|-7534
San Mateo||VE|1021|-6742
Bindura||ZW|-1730|3133
Schwerte||DE|5144|757
Taxco de Alarcón|Taxco de Alarcon|MX|1856|-9961
Matli||PK|2504|6866
North Bay||CA|4632|-7947
Tubod||PH|806|12379
Sunabeda||IN|1873|8283
Gajraula||IN|2885|7824
Yanghe||CN|3614|11991|Shandong
Logan||US|4174|-11183
Kirkcaldy||GB|5612|-316
Khagrachhari||BD|2311|9197
Ness Ziona||IL|3193|3480
Ma'an||JO|3020|3573
Speyer||DE|4932|843
Saint-Hyacinthe||CA|4563|-7296
Mochudi||BW|-2442|2615
Jahanian||PK|3004|7182
Modimolle||ZA|-2470|2840
Torbalı|Torbali|TR|3818|2734
Vīrapāndi|Virapandi|IN|1106|7735
Sek’ot’a|Sek'ot'a|ET|1263|3903
Nanao||JP|3705|13697
South Peabody||US|4251|-7095
Dāhānu|Dahanu|IN|1997|7271
Rovigo||IT|4507|1179
Asakura||JP|3341|13072
Midori||JP|3644|13928
Rasipuram||IN|1146|7819
Al Khābūrah|Al Khaburah|OM|2397|5709
Saint-Gilles||BE|5083|434
La Calera||CL|-3279|-7120
Sālūr|Salur|IN|1852|8321
Chusovoy||RU|5829|5781
Anju||KP|3962|12566
Aliso Viejo||US|3357|-11773
Bletchley||GB|5199|-73
Harrisburg||US|4027|-7688
Galveston||US|2930|-9480
Bhabhua||IN|2504|8361
Yeovil||GB|5094|-263
Keighley||GB|5387|-191
Mui Ne||VN|1093|10828
Mellit||SD|1413|2555
Macaúbas|Macaubas|BR|-1302|-4270
Kasaoka||JP|3451|13350
Kotka||FI|6047|2695
Poway||US|3296|-11704
Hodal||IN|2789|7737
Edina||US|4489|-9335
Monapo||MZ|-1492|4030
Otradnyy||RU|5338|5135
Minnetonka Mills||US|4494|-9344
Balayan||PH|1394|12073
Déressia|Deressia|TD|976|1627
Katanawa||JP|3352|13042
Zacapu||MX|1982|-10179
Jihlava||CZ|4940|1559
Fungurume||CD|-1062|2632
Bhadrāchalam|Bhadrachalam|IN|1767|8089
Snezhinsk||RU|5608|6075
Dunaújváros|Dunaujvaros|HU|4696|1894
Nanjian||CN|2504|10051
Uiju||KP|4020|12453
Sfântu Gheorghe|Sfantu Gheorghe|RO|4587|2578
Pijijiapan||MX|1569|-9321
Moyobamba||PE|-603|-7697
Capivari||BR|-2300|-4751
Heidenheim an der Brenz||DE|4868|1015
Tateyama||JP|3498|13987
Jatiroto||ID|-788|11112
Kibaigwa||TZ|-608|3665
Chodov||CZ|5004|1450
Dogondoutchi||NE|1364|403
Wiener Neustadt||AT|4780|1623
Naxi||CN|2877|10536
Zhenxi||CN|2990|10746
Bījār|Bijar|IR|3587|4761
Aonla||IN|2827|7917
Ali Sabih||DJ|1116|4271
Tirupparangunram||IN|988|7807
Andulo||AO|-1149|1670
Samara||ET|1179|4101
LOHAS Park||HK|2229|11427
Al-Hamdaniya||IQ|3627|4338
Shelādiz|Sheladiz|IQ|3703|4378
Arashiyama||JP|3501|13568
Aarsâl|Aarsal|LB|3418|3642
Ghazieh||LB|3352|3537
Hpa-An||MM|1689|9763
Putrajaya||MY|294|10169
Sri Petaling||MY|307|10169
Taman Melati||MY|322|10172
Kuchai Lama||MY|308|10169
Tipitapa||NI|1220|-8610
Juigalpa||NI|1211|-8537
Ciudad Sandino||NI|1216|-8634
Rawalakot||PK|3386|7376
Buni||PK|3627|7226
Monsanto||PT|3946|-871
‘Ayn al ‘Arab|'Ayn al 'Arab|SY|3689|3835
Ko Samui||TH|954|9994
Utengule||TZ|-890|3333
Tukuyu||TZ|-925|3365
Masumbwe||TZ|-363|3218
Merelani||TZ|-356|3698
Stonecrest||US|3371|-8413
Vinhomes Smart City||VN|2100|10574
Vinhomes Times City||VN|2099|10587
Tabas||IR|3360|5692
Chatrā|Chatra|IN|2421|8487
Khagaria||IN|2550|8647
Cabiao||PH|1525|12085
Cerritos||US|3386|-11806
Dhāmpur|Dhampur|IN|2931|7851
Rio Tinto||PT|4118|-856
Peine||DE|5232|1024
Yongxin||CN|2897|10653
Chahār Dangeh|Chahar Dangeh|IR|3560|5131
Sayanogorsk||RU|5310|9141
Tarkwa||GH|530|-199
Redford||US|4238|-8330
Marano di Napoli||IT|4090|1419
Phalodi||IN|2713|7237
San Luis de la Paz||MX|2130|-10051
East Honolulu||US|2129|-15772
Doetinchem||NL|5196|629
Troy||US|4273|-7369|New York
Gangākher|Gangakher|IN|1897|7675
Kanash||RU|5551|4749
Pordenone||IT|4596|1266
Nettuno||IT|4146|1266
Tsukubamirai||JP|3598|14001
Kabba||NG|783|608
Monchegorsk||RU|6794|3287
Niksar||TR|4059|3695
Whitchurch-Stouffville||CA|4400|-7932
Sardhana||IN|2915|7761
Horishni Plavni||UA|4901|3363
Zaranj||AF|3096|6186
Neunkirchen||DE|4934|718
Brejo Santo||BR|-749|-3899
Nohar||IN|2918|7477
Kameyama||JP|3485|13645
Yeola||IN|2004|7449
Östersund|OEstersund|SE|6318|1464
Mbuguni||TZ|-357|3695
Zaječar|Zajecar|RS|4390|2226
Kerkrade||NL|5087|606
Changdian||CN|3478|11658
Novovolynsk||UA|5073|2416
Bhaisa||IN|1911|7796
Puławy|Pulawy|PL|5142|2197
Lincoln||US|3889|-12129|California
Silkeborg||DK|5617|955
Chachoengsao||TH|1369|10107
Chilmāri|Chilmari|BD|2556|8967
Ryōgoku|Ryogoku|JP|3572|14037
Downers Grove||US|4181|-8801
Ibiza||ES|3891|143
Perintalmanna||IN|1098|7623
Letlhabile||ZA|-2548|2784
Rwamwanja Refugee Camp||UG|35|3065
Azusa||US|3413|-11791
Altrincham||GB|5339|-235
Keskin||TR|3967|3361
Labuhan Deli||ID|388|9863
Moss||NO|5943|1066
Hadali||PK|3264|7457
Xinglou||CN|3457|11783
Perambalur||IN|1123|7888
Wilson||US|3572|-7792
Yên Nghĩa|Yen Nghia|VN|2095|10573
Carmen de Viboral||CO|608|-7534
Irákleio|Irakleio|GR|3805|2377
Coelho Neto||BR|-426|-4301
Qaşr al Qarabūllī|Qasr al Qarabulli|LY|3275|1371
Lydenburg||ZA|-2510|3044
Maych’ew|Maych'ew|ET|1279|3954
Carcassonne||FR|4322|235
Habaswein||KE|102|3949
Monroe||US|3251|-9212|Louisiana
Bridgend||GB|5151|-358
Ogawa||JP|3497|13697|Aichi
Llanelli||GB|5168|-416
Morong||PH|1452|12124|Calabarzon
Willenhall||GB|5259|-206
Huancavelica||PE|-1279|-7497
Vratsa||BG|4321|2356
Parker||US|3952|-10476
Badūria|Baduria|IN|2274|8879
Mihe||CN|3662|11853
Gudalur||IN|1152|7648|Tamil Nadu
Kizhake Chālakudi|Kizhake Chalakudi|IN|1030|7634
Wodzisław Śląski|Wodzislaw Slaski|PL|5000|1847
La Mirada||US|3392|-11801
Bad Oeynhausen||DE|5221|880
Maizhokunggar||CN|2984|9173
Karapınar|Karapinar|TR|3772|3355
Narkatiāganj|Narkatiaganj|IN|2710|8446
Apizaco||MX|1941|-9814
Redford DUPLICATE OF https://www.geonames.org/5006917/redford.html||US|4239|-8330
Hrazdan||AM|4052|4476
Ch’iko|Ch'iko|ET|658|3833
Mpigi||UG|22|3231
Īstgāh-e Rāh Āhan-e Garmsār|Istgah-e Rah Ahan-e Garmsar|IR|3523|5231
Leonberg||DE|4880|902
Mankweng||ZA|-2388|2971
Peddāpuram|Peddapuram|IN|1708|8214
Acireale||IT|3761|1517
Angoulême|Angouleme|FR|4565|15
Mumbwa||ZM|-1498|2706
Kikuchi||JP|3298|13082
Majalgaon||IN|1916|7621
Daund||IN|1847|7458
Minot||US|4823|-10130
São Bento do Una|Sao Bento do Una|BR|-852|-3644
Bonoua||CI|527|-360
Nageswari||BD|2597|8969
Aloha||US|4549|-12287
Batouri||CM|443|1437
Ficksburg||ZA|-2887|2788
Shuanghe||CN|2932|10557
Uzgen||KG|4077|7330
Skarżysko-Kamienna|Skarzysko-Kamienna|PL|5111|2087
Jobabo||CU|2091|-7728|Las Tunas Province
Mut||TR|3664|3344
Prudentópolis|Prudentopolis|BR|-2521|-5098
Guangshun||CN|2937|10553
La Estrella||CO|616|-7564
Satka||RU|5504|5905
Xebat||IQ|3628|4367
Lusambo||CD|-498|2344
Frenda||DZ|3507|105
Cha-am||TH|1280|9997
Koupéla|Koupela|BF|1218|-35
An Nabk||SY|3402|3673
Gabú|Gabu|GW|1228|-1422
Wolmaransstad||ZA|-2720|2598
Gaoliang||CN|3082|10830
Sorokyne||UA|4829|3973
Saginaw||US|4342|-8395|Michigan
Bedford||US|3284|-9714|Texas
Rancho Santa Margarita||US|3364|-11760
Sillanwali||PK|3183|7254
Ruzayevka||RU|5406|4495
Kapadvanj||IN|2302|7307
Edenvale||ZA|-2614|2815
Cypress||US|3382|-11804|California
Grangwav||HT|1843|-7277
Tump||PK|2610|6237
Libertador General San Martín|Libertador General San Martin|AR|-2381|-6479
eSikhaleni||ZA|-2887|3190
Dongcheng||CN|1971|10946
Murray||US|4067|-11189|Utah
Ouangolodougou||CI|997|-515
Jinjiang||CN|2840|11690|Jiangxi
Hof||DE|5031|1191
Pobé|Pobe|BJ|698|266
Annecy||FR|4591|613
Campobasso||IT|4156|1467
Lashibi||GH|568|-4
Gao’an|Gao'an|CN|3029|10746
Salekhard||RU|6653|6661
Bentong Town||MY|352|10191
Kotputli||IN|2770|7620
Whanganui||NZ|-3993|17505
Qayroqqum||TJ|4027|6980
Liloan||PH|1040|12400
Alytus||LT|5440|2404
Emiliano Zapata||MX|1884|-9918|Morelos
Dyāne|Dyane|IN|2057|7453
Villarrica||CL|-3929|-7223
Bail-Hongal||IN|1581|7486
Copacabana||CO|635|-7551
Paghmān|Paghman|AF|3459|6895
Teluk Panglima Garang||MY|291|10147
Cuyahoga Falls||US|4113|-8148
Coeur d'Alene||US|4768|-11678
Bloomfield||US|4081|-7419|New Jersey
Gampengrejo||ID|-776|11204
Luwero||UG|85|3247
Biaora||IN|2392|7691
Poprad||SK|4906|2030
Samaniego||CO|134|-7760
Yamaga||JP|3302|13069
Kleve||DE|5179|614
Naugachhia||IN|2539|8710
Thị Trấn Ngải Giao|Thi Tran Ngai Giao|VN|1065|10725
Trstenik||RS|4362|2100
Skierniewice||PL|5195|2016
Port of Spain||TT|1067|-6152
Soloma||GT|1566|-9143
Alto Molocue||MZ|-1564|3769
Iranduba||BR|-328|-6019
Kānūru|Kanuru|IN|1650|8069|Andhra Pradesh
Jiawang Zhen||CN|3442|11747
Sungai Siput||MY|439|10119
Pajok||SS|387|3248
Pak Chong||TH|1471|10142
Rowland Heights||US|3398|-11791
Verkhnyaya Salda||RU|5804|6055
Covina||US|3409|-11789
Kampen||NL|5256|591
Khān Shaykhūn|Khan Shaykhun|SY|3544|3665
Valladolid||MX|2069|-8820
Suwa||JP|3604|13811
Stillwater||US|3612|-9706|Oklahoma
Sh'īarīah|Sh'iariah|SD|1244|2558
Eltham||GB|5145|5
T’aebaek|T'aebaek|KR|3718|12899
Pejë|Peje|XK|4266|2029
Dehu Road||IN|1868|7373
Gatak||ID|-759|11070
Puryŏng-ŭp|Puryong-up|KP|4206|12970
Tanjung Balai||ID|100|10342
Viedma||AR|-4082|-6300
Impfondo||CG|162|1806
Santiago||BR|-2919|-5487
Dollard-Des Ormeaux||CA|4549|-7382
Haiyang||CN|2979|11818
Osinniki||RU|5360|8733
Valle Hermoso||MX|2567|-9781
Niagara Falls||US|4309|-7906
Novyy Turtkul’|Novyy Turtkul'|UZ|4155|6102
Nsawam||GH|581|-35
Singaparna||ID|-735|10811
Niah||MY|386|11372
Omitama||JP|3625|14038
São Gonçalo do Amarante|Sao Goncalo do Amarante|BR|-361|-3897|Ceará
Collierville||US|3504|-8966
Brandon||CA|4985|-9995
Summerville||US|3302|-8018
Chahārbāgh|Chaharbagh|IR|3584|5085
Chikugo||JP|3321|13049
Pipariā|Piparia|IN|2276|7835
Ravensburg||DE|4778|961
South Benfleet||GB|5155|56
Barpeta||IN|2632|9101
Cornwall||CA|4502|-7473
Královské Vinohrady|Kralovske Vinohrady|CZ|5007|1444
Aïn Fakroun|Ain Fakroun|DZ|3597|687
Sheboygan||US|4375|-8771
Fujiyoshida||JP|3544|13880
Ena||JP|3545|13738
Jales||BR|-2027|-5055
Kolokani||ML|1357|-803
Middletown||US|3952|-8440|Ohio
Aspen Hill||US|3908|-7707
El Empalme||EC|-104|-7964
Gupi||CN|3411|11788
San Pedro||MX|2576|-10298|Coahuila
Tucano||BR|-1096|-3879
Takahama||JP|3492|13698
Dunwoody||US|3395|-8433
Verrettes||HT|1905|-7247
Xinhe||CN|3419|11799|Jiangsu
Amboasary||MG|-2503|4638
Elmshorn||DE|5375|966
Scafati||IT|4076|1454
‘Afrīn|'Afrin|SY|3651|3687
Megion||RU|6103|7611
Talinding||GM|1343|-1667
San Juan de los Lagos||MX|2125|-10233
Garmsār|Garmsar|IR|3522|5234
Weert||NL|5125|571
Tonami||JP|3662|13694
Zongo||CD|434|1859
Gooty||IN|1512|7764
Kyaikto||MM|1731|9701
Banbury||GB|5206|-134
Tamlūk|Tamluk|IN|2230|8793
Consolacion||PH|1038|12396
Huntington||US|3842|-8245|West Virginia
Karviná|Karvina|CZ|4985|1854
Rivoli||IT|4507|751
Martaban||MM|1653|9762
Plato||CO|979|-7478
Hitachi-ota||JP|3655|14053
Maricopa||US|3306|-11205
Vengara||IN|1105|7598
Ningdong||CN|3816|10659
Xianfeng||CN|2921|10630
Izunokuni||JP|3504|13895
Trollhättan|Trollhaettan|SE|5828|1229
Nushki||PK|2955|6602
Nova Andradina||BR|-2223|-5334
Aquidauana||BR|-2047|-5579
São Joaquim da Barra|Sao Joaquim da Barra|BR|-2058|-4785
Kurayoshi||JP|3543|13382
Gyzylarbat||TM|3898|5628
Bandar Sri Damansara||MY|319|10161
Ami||JP|3603|14020
Torzhok||RU|5704|3496
Vigan||PH|1757|12039
Roswell||US|3339|-10452|New Mexico
Cwmbran||GB|5165|-302
Inabanga||PH|1003|12407
Panchagarh||BD|2633|8856
Nyaung-U||MM|2120|9491
Bornheim||DE|5076|699
Nomimachi||JP|3641|13648
Jaisingpur||IN|1678|7455
Cedar Hill||US|3259|-9696
Tororo||UG|69|3418
Norala||PH|652|12466
Nangal||IN|3139|7638
East Brunswick||US|4043|-7442
Gaoliu||CN|3432|11852|Jiangsu
Kikugawa||JP|3470|13812
Jasdan||IN|2204|7121
Godda||IN|2483|8721
Al Badā’i‘ al Wusţá|Al Bada'i' al Wusta|SA|2599|4374
East Lansing||US|4274|-8448
Liutuan||CN|3693|11938
Kawkareik||MM|1656|9824
Bikramganj||IN|2521|8426
Morār|Morar|IN|2623|7822
Tafí Viejo|Tafi Viejo|AR|-2673|-6526
Baião|Baiao|BR|-279|-4967
Gosen||JP|3773|13917
Sombor||RS|4577|1911
Sanmu||JP|3563|14042
Mahalapye||BW|-2310|2681
Woerden||NL|5208|488
Jhajjar||IN|2861|7666
Pacajá|Pacaja|BR|-384|-5064
Guemar||DZ|3349|680
Rāmnagar|Ramnagar|IN|2716|8432|Bihar
Cojutepeque||SV|1372|-8893
Slonim||BY|5309|2532
Asadābād|Asadabad|AF|3487|7115
Sittard||NL|5100|587
Tovar||VE|833|-7175
Nihtaur||IN|2932|7839
Apopka||US|2868|-8151
Banyumas||ID|-751|10929
Da’an|Da'an|CN|2938|10601
Kainan||JP|3415|13521
Baracoa||CU|2035|-7450
Kokkola||FI|6384|2313
Molo||KE|-25|3573
Nihammatsu||JP|3537|13939
Etterbeek||BE|5083|439
Businga||CD|334|2089
Bangued||PH|1761|12064
Chenlou||CN|3439|11805
Kutno||PL|5223|1936
Kuybyshev||RU|5545|7832
Uttar Char Fasson||BD|2223|9071
Genet||ET|907|3850
Mao||DO|1955|-7108
Asunción Mita|Asuncion Mita|GT|1433|-8971
Araci||BR|-1133|-3897
Pameungpeuk||ID|-702|10760
Mahnar Bazar||IN|2561|8548
Vite||IN|1727|7454
Dome||GH|565|-24
Wheaton||US|3904|-7706|Maryland
Shtip||MK|4175|2220
Kara-Balta||KG|4281|7385
Bondy||FR|4890|249
Mishawaka||US|4166|-8616
Berastagi||ID|319|9851
Titao||BF|1377|-207
Banting||MY|281|10150
Qing’an|Qing'an|CN|3397|11788
Qillīn|Qillin|EG|3105|3085
Morden||GB|5140|-20
Doropo||CI|981|-335
Vsevolozhsk||RU|6002|3067
Xánthi|Xanthi|GR|4113|2489
Saipan||MP|1521|14575
Bājil|Bajil|YE|1506|4329
Kefamenanu||ID|-945|12448
Ust’-Kut|Ust'-Kut|RU|5680|10579
Palpalá|Palpala|AR|-2426|-6521
Bayombong||PH|1648|12115
Shiyan||CN|3008|10717|Chongqing
Wakasugi||JP|3361|13053
Portage||US|4220|-8558|Michigan
Mīt Salsīl|Mit Salsil|EG|3117|3180
Fylí|Fyli|GR|3810|2367
Buduran||ID|-743|11272
Catu||BR|-1235|-3838
Alaşehir|Alasehir|TR|3835|2852
Dalu||CN|2973|10622
Leticia||CO|-421|-6994
Puerto Francisco de Orellana||EC|-45|-7700
Gumia||IN|2380|8583
Gabrovo||BG|4287|2532
West Orange||US|4080|-7424
Ōamishirasato|Oamishirasato|JP|3551|14035
Concepción|Concepcion|PY|-2340|-5743
McLean||US|3893|-7718
Avellino||IT|4091|1479
Centenario||AR|-3883|-6813
Kyaikkami||MM|1608|9756
Tevragh Zeina||MR|1810|-1599
Qianliu||CN|2290|10020
Sonaguera||HN|1563|-8633
Palmira||VE|784|-7223
Le Blanc-Mesnil||FR|4894|246
Weiji||CN|3403|11795
Wangfen||CN|3655|11838
Bābolsar|Babolsar|IR|3670|5265
Villejuif||FR|4879|236
Soest||DE|5158|811
Bayburt||TR|4026|4022
Bocaiúva|Bocaiuva|BR|-1711|-4382
Colonia del Sol||MX|2291|-10993
Santa Ana Chiautempan||MX|1931|-9819
Kanye||BW|-2497|2533
Kibuye||RW|-206|2935
Maracaju||BR|-2161|-5517
Parbatipur||BD|2566|8893
Jielong||CN|2925|10678
Paris 07 Palais-Bourbon||FR|4886|232
Shināş|Shinas|OM|2474|5647
Iwakura||JP|3528|13687
Takua Pa||TH|887|9834
Hennef (Sieg)||DE|5078|728
Santangpu||CN|2741|11199
Hadero||ET|720|3767
Tunduru||TZ|-1107|3735
Quimistán|Quimistan|HN|1535|-8841
Conceição do Araguaia|Conceicao do Araguaia|BR|-826|-4927
Vagharshapat||AM|4017|4429
Newark||US|4006|-8240|Ohio
Īṭahari̇̄|Itahari|NP|2666|8727
Tānālūr|Tanalur|IN|1095|7591
Nanto-shi||JP|3657|13691
Nanto||JP|3651|13689
Iriba||TD|1512|2225
Ramat HaSharon||IL|3215|3484
Nkawkaw||GH|655|-76
Phú Khương|Phu Khuong|VN|1128|10613
Nguékhokh|Nguekhokh|SN|1451|-1700
Ceres||US|3759|-12096
Shuangfu||CN|2941|10627
El Carmen de Bolívar|El Carmen de Bolivar|CO|972|-7512
Karmi’el|Karmi'el|IL|3291|3530
Barras||BR|-424|-4229
Banyo||CM|675|1182
Bhīnmāl|Bhinmal|IN|2500|7227
Sadasivpet||IN|1762|7795
Kazanlak||BG|4262|2540
Takeo||JP|3319|13002
Tomioka||JP|3625|13890
Rastatt||DE|4886|821
Damxung||CN|3048|9111
Long Eaton||GB|5290|-127
Bakhtiarpur||IN|2546|8553
Alexandria||US|3131|-9245|Louisiana
Baizi||CN|3009|10571
Mladá Boleslav|Mlada Boleslav|CZ|5041|1490
Chesterfield||US|3866|-9058
Moyale||KE|353|3906
Jalandhar Cantonment||IN|3129|7562
Cornélio Procópio|Cornelio Procopio|BR|-2318|-5065
Athani||IN|1673|7506
Ratnapura||LK|669|8040
Tierra Blanca||MX|1845|-9636
Aībak|Aibak|AF|3626|6802
Barnstable||US|4170|-7030
Warud||IN|2147|7827
Erkrath||DE|5122|691
Wānkāner|Wankaner|IN|2261|7094
Salina||US|3884|-9761
Lawrence||US|3984|-8603|Indiana
Yuexi||CN|3091|10816
Werota||ET|1192|3770
Ol Kalou||KE|-27|3638
Inverness||GB|5748|-422
Durham||GB|5478|-158
Bruchsal||DE|4912|860
Krosno||PL|4969|2177
Monte Santo||BR|-1044|-3933
Luwuk||ID|-95|12279
Lecherías|Lecherias|VE|1019|-6469
Churāchāndpur|Churachandpur|IN|2433|9367
Shima||JP|3433|13683
Narathiwat||TH|643|10182
Nichelino||IT|4500|765
Diamniadio||SN|1472|-1718
Donggang||TW|2247|12045
Sungai Raya||ID|70|10890
Saonré|Saonre|BF|1228|-158
Bilhorod-Dnistrovskyi||UA|4619|3035
Sufālat Samā’il|Sufalat Sama'il|OM|2332|5802
Tremembé|Tremembe|BR|-2296|-4555
Bel Air South||US|3951|-7632
Dūngarpur|Dungarpur|IN|2384|7371
Paoua||CF|724|1644
Diamantina||BR|-1825|-4360
Chhaya||IN|2163|6963
Pearl City||US|2140|-15798
Monte Carmelo||BR|-1872|-4750
Higashine||JP|3844|14040
Kurganinsk||RU|4488|4059
Hørsholm|Horsholm|DK|5588|1250
Raduzhny||RU|6210|7747
Euclid||US|4159|-8153
Greve Strand||DK|5558|1230
Bireun||ID|520|9670
Dumka||IN|2427|8725
Queimadas||BR|-736|-3590|Paraíba
Cuijiaji||CN|3663|11971
Merouana||DZ|3563|591
São Benedito|Sao Benedito|BR|-405|-4086
Ishigaki||JP|2434|12416
Roseville||US|4250|-8294|Michigan
Jieshi||CN|2939|10661|Chongqing
Balung||ID|-773|11392
San Lorenzo||AR|-2813|-5877|Corrientes
Singen||DE|4776|884
Texas City||US|2938|-9490
Ouidah||BJ|636|209
Wauwatosa||US|4305|-8801
Ono||JP|3485|13493|Hyōgo
Mtsensk||RU|5328|3658
Gādarwāra|Gadarwara|IN|2292|7878
Kibre Mengist||ET|588|3898
Yumbe||UG|347|3125
Sidi Bouzid||TN|3504|948
Āzādshahr|Azadshahr|IR|3709|5517
Badulla||LK|698|8106
Bedong||MY|573|10051
Grasse||FR|4366|693
Centenario||PE|-952|-7753
Heerhugowaard||NL|5267|485
Aného|Aneho|TG|623|159
Suluova||TR|4083|3565
Pithorāgarh|Pithoragarh|IN|2958|8021
Damoujia||CN|3654|11981
Ballia||IN|2542|8631
Bihtā|Bihta|IN|2556|8487
Colomba||GT|1471|-9173
Civitavecchia||IT|4209|1180
Belaya Kalitva||RU|4818|4078
Florin||US|3850|-12141
Atraulī|Atrauli|IN|2803|7829
Jerada||MA|3431|-216
Rūdsar|Rudsar|IR|3714|5029
Shakiso||ET|576|3891
Injibara||ET|1100|3692
Walajapet||IN|1293|7937
Dülmen|Duelmen|DE|5183|728
Alajuela||CR|1002|-8421
Masbate||PH|1237|12362
Aznā|Azna|IR|3346|4946|Lorestan Province
Settimo Torinese||IT|4514|777
Aznā|Azna|IR|3361|4893|Lorestan Province
Poso||ID|-140|12075
Koraput||IN|1881|8271
Twin Falls||US|4256|-11446
Yŏch’im-dong|Yoch'im-dong|KP|4036|12666
Shelekhov||RU|5222|10410
Umarkhed||IN|1960|7769
Altos||BR|-504|-4246
San Pedro||AR|-3368|-5967|Buenos Aires
Glenview||US|4207|-8779
Montana||BG|4341|2322
Mairinque||BR|-2355|-4718
Frankenthal||DE|4953|835
Ucu Seles||AO|-1141|1431
Northwich||GB|5326|-252
Gudalur||IN|968|7725|Tamil Nadu
Aïn Sefra|Ain Sefra|DZ|3275|-58
Gryazi||RU|5250|3994
Al Hasaheisa||SD|1475|3330
East Providence||US|4181|-7137
Upper Hutt||NZ|-4114|17505
Santana do Ipanema||BR|-938|-3725
Upper Bicutan||PH|1450|12105
Osório|Osorio|BR|-2989|-5027
Kunnamangalam||IN|1130|7588
Herzogenrath||DE|5087|609
Cutral-Có|Cutral-Co|AR|-3893|-6923
Palm Springs||US|3383|-11655|California
São Francisco de Itabapoana|Sao Francisco de Itabapoana|BR|-2130|-4096
Dębica|Debica|PL|5005|2141
Atalaia||BR|-950|-3602
Şebin Karahisar|Sebin Karahisar|TR|4029|3842
Perth||GB|5640|-343
Nagykanizsa||HU|4645|1699
Cono Norte||PE|-1632|-7158
Lota||CL|-3709|-7316
San Luis Obispo||US|3528|-12066
Sevran||FR|4894|253
Kifisiá|Kifisia|GR|3807|2381
Shunhe||CN|3484|11656
Jodhpur||IN|2190|7003|Gujarat
Alangad||IN|1010|7629
Alengād|Alengad|IN|1012|7630
Candaba||PH|1510|12083
Sri Aman||MY|125|11145
Ouenza||DZ|3595|813
Matsulu||ZA|-2552|3136
Rijswijk||NL|5204|433
Pran Buri||TH|1238|9990
Shchuchinsk||KZ|5294|7019
Chabahar||IR|2529|6064
São José de Mipibu|Sao Jose de Mipibu|BR|-607|-3524
Ursus||PL|5220|2088
Gongqingcheng||CN|2925|11581
Nysa||PL|5047|1733
Hekou||CN|3458|11681|Jiangsu
Watsa||CD|304|2954
Castres||FR|4361|224
Starogard Gdański|Starogard Gdanski|PL|5396|1853
Mozhga||RU|5645|5222
Punalūr|Punalur|IN|902|7692
Chalon-sur-Saône|Chalon-sur-Saone|FR|4678|485
Ar Rumaythah||IQ|3153|4520
Lokossa||BJ|664|172
Vikramasingapuram||IN|871|7739
Bria||CF|654|2199
Tire||TR|3809|2774
Okhtyrka||UA|5031|3489
Hanwang||CN|3419|11708|Jiangsu
Diaoyucheng||CN|3000|10627
Rwamagana||RW|-195|3043
Degeh Bur||ET|822|4356
Sawara||JP|3588|14050
Kafr al Baţţīkh|Kafr al Battikh|EG|3140|3174
Marseille 04||FR|4330|540
Abu Jibeha||SD|1146|3123
Vattiyūrkāvu|Vattiyurkavu|IN|852|7699
Padrauna||IN|2690|8398
Marine Parade||SG|130|10391
Karanganom||ID|-765|11062
Ambāh|Ambah|IN|2670|7823
Nga Sơn|Nga Son|VN|2001|10597
Florida||CO|332|-7623
Changsha||CN|3100|10830|Chongqing
Jovellanos||CU|2280|-8119
Dzerzhinsky||RU|5563|3786
Lancaster||GB|5405|-280
Santa Ana||PH|1510|12077
Umeki||JP|3167|13038
Jatoi Shimali||PK|2952|7084
Viterbo||IT|4242|1211
Mata de São João|Mata de Sao Joao|BR|-1253|-3830
Komalapuram||IN|954|7634
Kongtan||CN|2914|10467
Sidrolândia|Sidrolandia|BR|-2093|-5496
Mandeville||JM|1804|-7751
Affery||CI|632|-395
Country Club||US|2595|-8032
Battipaglia||IT|4061|1498
Hedensted||DK|5577|970
Barberena||GT|1431|-9036
Gwynn Oak||US|3933|-7669
Tsiroanomandidy||MG|-1877|4605
Rho||IT|4553|904
Jawhar||SO|278|4550
Ṣowme‘eh Sarā|Sowme'eh Sara|IR|3730|4932
Pyapon||MM|1629|9568
Mattanur||IN|1193|7557
Qiryat Bialik||IL|3283|3509
Nawá|Nawa|SY|3289|3604
San Marcos||GT|1496|-9179
Thị Trấn Đầm Hà|Thi Tran GJam Ha|VN|2135|10760
Arras||FR|5029|278
Sanremo||IT|4382|778
Harpanahalli||IN|1479|7599
Kulu||TR|3910|3308
Bolobo||CD|-216|1623
Aga||EG|3094|3129
Boulogne-sur-Mer||FR|5072|161
Cabreúva|Cabreuva|BR|-2331|-4713
Kendrāparha|Kendraparha|IN|2050|8642
Shido||JP|3432|13417
Lörrach|Loerrach|DE|4761|766
Sipe Sipe||BO|-1745|-6636
Tipton||GB|5253|-207
Beryozovsky||RU|5691|6080
El Hamma||TN|3389|980
Kyela||TZ|-958|3385
Ilaro||NG|689|301
Inashiki||JP|3596|14032
Zaafarana||EG|2911|3266
Amursk||RU|5023|13690
Santurtzi||ES|4333|-303
Takashima||JP|3541|13602
Tlapa de Comonfort||MX|1755|-9858
Tighri||IN|2851|7724
Tizimín|Tizimin|MX|2114|-8815
Kilmarnock||GB|5561|-450
Khemis el Khechna||DZ|3665|333
At Tall al Kabīr|At Tall al Kabir|EG|3054|3179
Pallikal||IN|1114|7593
Madison||US|3470|-8675|Alabama
Jeffersonville||US|3828|-8574
Vitina||XK|4232|2136
Chioggia||IT|4522|1228
San Jacinto||US|3378|-11696
Albstadt||DE|4822|903
Chelles||FR|4888|259
Järvenpää|Jaervenpaeae|FI|6047|2509
Sunlou||CN|3467|11658
Cagnes-sur-Mer||FR|4366|715
Selu||IN|1946|7644
Numata||JP|3663|13905
Qabqa||CN|3628|10061
Kotli||PK|3352|7390
Mentor||US|4167|-8134
Agrínio|Agrinio|GR|3862|2141
Saint-Herblain||FR|4721|-165
Campo Maior||BR|-483|-4217
Hokuto||JP|3583|13840|Yamanashi
Lábrea|Labrea|BR|-726|-6480
Medak||IN|1805|7826
Poções|Pocoes|BR|-1453|-4037
Eṭ Ṭaiyiba|Et Taiyiba|IL|3227|3501
Kyustendil||BG|4228|2269
Manakara||MG|-2215|4801
Charleston||US|3835|-8163|West Virginia
Al Jubayhah||JO|3201|3590
Mansfield||US|4076|-8252|Ohio
Patancheru||IN|1753|7826
Wejherowo||PL|5461|1824
Nova Mutum||BR|-1383|-5608
Hattiesburg||US|3133|-8929
João Pinheiro|Joao Pinheiro|BR|-1774|-4617
Debark’|Debark'|ET|1316|3790
Singkil||ID|229|9779
Nanpeng||CN|2933|10665
Livny||RU|5242|3760
Chhatarpur||IN|2850|7718|Delhi
Draper||US|4052|-11186
Dondaicha||IN|2132|7457
Jāmner|Jamner|IN|2081|7578
Yuqunweng||CN|4387|8162
Middletown||US|4156|-7265|Connecticut
Nakama||JP|3382|13071
Oberursel||DE|5021|858
Stepnogorsk||KZ|5235|7188
Chefchaouen||MA|3517|-526
São Domingos de Rana|Sao Domingos de Rana|PT|3870|-934
Wylie||US|3302|-9654
São Mateus do Sul|Sao Mateus do Sul|BR|-2587|-5038
Burla||IN|2151|8387
Shaji||CN|3390|11813
Porur||IN|1304|8016
Columbus||US|3920|-8592|Indiana
Kuils River||ZA|-3394|1871
Nantong||CN|2894|10688|Chongqing
Nellikkuppam||IN|1178|7967
Surin||TH|1488|10349
Nankoku||JP|3357|13365
Padra||IN|2224|7308
Mrirt||MA|3316|-557
Kawardha||IN|2201|8123
Muara Teweh||ID|-95|11490
Gulāothi|Gulaothi|IN|2859|7779
Joda||IN|2202|8542
Garoua Boulaï|Garoua Boulai|CM|588|1455
Gotha||DE|5095|1070
Smyrna||US|3598|-8652|Tennessee
Lambaréné|Lambarene|GA|-70|1024
Pardés H̱anna Karkur|Pardes Hanna Karkur|IL|3247|3498
Phetchaburi||TH|1311|9994
Hejing||CN|4231|8639
Figueira da Foz||PT|4015|-886
Kurchatov||RU|5165|3569
Charlottesville||US|3803|-7848
Panauti||NP|2758|8552|Bagmati Province
Mohale's Hoek||LS|-3015|2748
Langford||CA|4845|-12350
Maku||IR|3929|4446|West Azerbaijan
Makū|Maku|IR|2785|5242|Bushehr
Lecco||IT|4586|940
Medianeira||BR|-2530|-5409
Tômbua|Tombua|AO|-1580|1184
Erdemli||TR|3660|3431
Bassila||BJ|901|167
Chomutov||CZ|5046|1342
Guajará Mirim|Guajara Mirim|BR|-1078|-6534
Seohāra|Seohara|IN|2921|7859
Lukula||CD|-387|2388
Warora||IN|2023|7900
Douai||FR|5037|308
Lucaya||BS|2653|-7867
Collegno||IT|4508|757
Twante||MM|1671|9593
Dori||BF|1403|-3
Sena Madureira||BR|-906|-6867
Corato||IT|4115|1641
Chebarkul’|Chebarkul'|RU|5498|6037
Dumfries||GB|5507|-361
Sarakhs||IR|3654|6116
Blainville||CA|4567|-7388
Middelburg||NL|5150|361
Augusto Corrêa|Augusto Correa|BR|-102|-4664
Tây Mỗ|Tay Mo|VN|2100|10575
Mānvi|Manvi|IN|1599|7705
Sanjiao||CN|2949|10587|Chongqing
Santa Cruz do Rio Pardo||BR|-2290|-4963
Chacabuco||AR|-3464|-6047
Ciechanów|Ciechanow|PL|5288|2062
Melle||DE|5220|834
Kipamba||CD|-821|2642
Kurseong||IN|2688|8828
Sardasht||IR|3616|4548
Emmeloord||NL|5271|575
Lacey||US|4703|-12282
Sankeshu||CN|2656|10807
Quva||UZ|4052|7207
Manglaur||IN|2979|7788
Noboribetsu||JP|4245|14118
Makakilo / Kapolei / Honokai Hale||US|2134|-15810
Figueres||ES|4227|296
Děčín|Decin|CZ|5078|1421
Littleton||US|3961|-10502
Nilambūr|Nilambur|IN|1127|7623
Bünde|Buende|DE|5220|859
Esplugues de Llobregat||ES|4138|209
Mangshi||CN|2445|9857
Alsdorf||DE|5088|616
Nadym||RU|6553|7252
Capão Bonito|Capao Bonito|BR|-2401|-4835
Chum Phae||TH|1654|10210
Lumiar||PT|3877|-916
Staryy Malgobek||RU|4354|4460
Ganj Dundwāra|Ganj Dundwara|IN|2773|7894
Boca Chica||DO|1845|-6960
Barranca||PE|-1075|-7777
Böblingen|Boeblingen|DE|4868|901
Banstead||GB|5132|-21
Nānpāra|Nanpara|IN|2786|8150
Beavercreek||US|3971|-8406
Komoro||JP|3632|13843
Kitakata||JP|3765|13987
Douéra|Douera|DZ|3667|294
Biantang||CN|3442|11765
Ayr||GB|5546|-463
Curup||ID|-347|10252
Kibungo||RW|-216|3054
Sadao||TH|664|10042
Paderno Dugnano||IT|4557|916
Umluj||SA|2502|3727
Puerto Tejada||CO|323|-7642
Jablonec nad Nisou||CZ|5072|1517
Khordha||IN|2018|8562
Bom Conselho||BR|-917|-3668
São Lourenço|Sao Lourenco|BR|-2212|-4505
Batu Gajah||MY|447|10104
Noveleta||PH|1443|12088
Atarra||IN|2529|8057
Baitao||CN|2955|10749
San Gil||CO|656|-7314
Timbaúba|Timbauba|BR|-751|-3532
Épinay-sur-Seine|Epinay-sur-Seine|FR|4895|232
Kannapolis||US|3549|-8062
Mislata||ES|3948|-42
Neath||GB|5166|-380
Rheda-Wiedenbrück|Rheda-Wiedenbrueck|DE|5185|830
Limache||CL|-3301|-7126
União|Uniao|BR|-459|-4286
Pechora||RU|6515|5722
Casimiro de Abreu||BR|-2248|-4220
Himora||ER|1430|3661
Timbó|Timbo|BR|-2682|-4927
Myrnohrad||UA|4831|3727
Shijiao||CN|2892|10676
King's Lynn||GB|5275|40
Jacobo Hunter||PE|-1644|-7155
Penco||CL|-3674|-7300
Agogo||GH|680|-108
Borgerhout||BE|5121|444
Hokuto||JP|4182|14063|Hokkaido
Barbigha||IN|2522|8573
Winchester||GB|5107|-132
Pogradec||AL|4090|2065
Merta||IN|2665|7403
Jammalamadugu||IN|1485|7838
Asamankese||GH|586|-66
Banī ‘Ubayd|Bani 'Ubayd|EG|2795|3078
Garhwa||IN|2416|8381
Antigua Guatemala||GT|1456|-9073
At Tāj|At Taj|LY|2420|2329
Everett||US|4241|-7105|Massachusetts
Binghamton||US|4210|-7592
Paternò|Paterno|IT|3757|1490
Nawanshahr||IN|3112|7612
Rānāvāv|Ranavav|IN|2169|6974
Stavroúpoli|Stavroupoli|GR|4067|2294
Balfour||ZA|-2666|2859
Dehlorān|Dehloran|IR|3269|4727
Burē|Bure|ET|1070|3707
Damaturu||NG|1175|1196
Safonovo||RU|5511|3324
Gavà|Gava|ES|4131|200
Mei Foo||HK|2234|11414
Vredenburg||ZA|-3291|1799
Bānka|Banka|IN|2488|8692
Brighton||US|4235|-7116|Massachusetts
Koumbia||GN|1180|-1350
Rasskazovo||RU|5266|4189
Elmhurst||US|4190|-8794
La Lima||HN|1543|-8792
Hokota||JP|3615|14052
Thoubāl|Thoubal|IN|2464|9400
El Milia||DZ|3675|627
Ranyah||SA|2125|4285
Kamen||DE|5159|766
Mkushi||ZM|-1362|2939
Vincennes||FR|4885|244
Mahmudābād|Mahmudabad|IN|2729|8112
Kol’chugino|Kol'chugino|RU|5630|3938
Paotana Hat||BD|2566|8950
Tinghir||MA|3151|-553
Joal||SN|1417|-1685
Kebri Dahar||ET|674|4428
Mairena del Aljarafe||ES|3734|-606
Izyum||UA|4921|3728
Paranhos||PT|4117|-860
Wankyi||GH|774|-210
Şafwá|Safwa|SA|2665|4996
Vercelli||IT|4532|842
San Benedetto del Tronto||IT|4296|1388
Burj al ‘Arab al Jadīdah|Burj al 'Arab al Jadidah|EG|3089|2958
Milavittan||IN|882|7809
Uozu||JP|3680|13740
Igarapé|Igarape|BR|-2007|-4430
Dracena||BR|-2148|-5153
Chefushan||CN|3448|11775
Pakur||IN|2464|8784
Cherthala||IN|968|7634
Portugalete||ES|4332|-302
Aribinda||BF|1423|-87
As Sanţah|As Santah|EG|3075|3113
Santa Bárbara|Santa Barbara|VE|781|-7118
Naẕerat ‘Illit|Nazerat 'Illit|IL|3271|3532
Guaramirim||BR|-2647|-4900
Casalnuovo di Napoli||IT|4091|1434
Mustafabad||PK|3089|7350
Al ‘Ayyāţ|Al 'Ayyat|EG|2962|3126
Coyhaique||CL|-4558|-7207
Bugo||PH|851|12476
Cologno Monzese||IT|4553|928
Ambalavao||MG|-2183|4693
City of Sammamish||US|4760|-12204
Marromeu||MZ|-1829|3595
Masi-Manimba||CD|-478|1789
Pontes e Lacerda||BR|-1523|-5934
Antelope||US|3871|-12133
Nāyudupet|Nayudupet|IN|1391|7989
Bauta||CU|2298|-8255
Keller||US|3293|-9725
Faji Kunda||GM|1342|-1667
Martigues||FR|4341|506
Caranavi||BO|-1583|-6757
Campo Verde||BR|-1555|-5517|Mato Grosso
Kamra||PK|3385|7239|Punjab
Bani Walid||LY|3175|1398
Pottuvil||LK|688|8183
La Goulette||TN|3682|1031
Shuanggou||CN|3404|11758
Zwijndrecht||NL|5182|463
Vahdat||TJ|3856|6901
Lohja||FI|6025|2407
El Aïoun|El Aioun|MA|3458|-251
Farrukhnagar||IN|1708|7820
Dendermonde||BE|5103|410
Volkhov||RU|5992|3234
Burhānuddin|Burhanuddin|BD|2250|9072
Chak Thirty-one -Eleven Left||PK|3042|7270
Puttalam||LK|804|7983
Çumra|Cumra|TR|3757|3277
Sesto Fiorentino||IT|4383|1120
Kafranbel||SY|3561|3656
Chaïdári|Chaidari|GR|3801|2367
Rāmpura|Rampura|IN|3026|7524|Punjab
Biloxi||US|3040|-8889
Hansestadt Stade||DE|5359|947
Porangatu||BR|-1344|-4915
Kālīganj|Kaliganj|BD|2341|8914
Komotiní|Komotini|GR|4112|2541
Tindouf||DZ|2767|-815
Waalwijk||NL|5168|507
Nocera Inferiore||IT|4075|1465
São Bento|Sao Bento|BR|-270|-4482|Maranhão
Chirakkal||IN|1191|7536
Middleton||GB|5355|-220
Apex||US|3573|-7885
Argungu||NG|1274|453
Havant||GB|5086|-99
Kirkby||GB|5348|-289
Mauriti||BR|-739|-3877
Aş Şalāḩāt|As Salahat|EG|3100|3163
Al ‘Ayn as Sukhnah|Al 'Ayn as Sukhnah|EG|2959|3234
Ain Sukhna||EG|2960|3232
West Lafayette||US|4043|-8691
Dohār|Dohar|BD|2359|9014
Misterbianco||IT|3752|1501
Dara||SN|1535|-1548
Gudong||CN|2534|9848
Carshalton||GB|5137|-17
Afif||SA|2391|4292
Aru||CD|286|3084
Rovenky||UA|4808|3938
Chirkunda||IN|2375|8679
Neyrīz|Neyriz|IR|2920|5433
Karlovy Vary||CZ|5023|1287
Yefremov||RU|5314|3812
Coonoor||IN|1135|7679
Pingli||CN|3238|10935
Minamiawaji||JP|3427|13478
Canela||BR|-2936|-5081
West Vancouver||CA|4933|-12316
Mumias||KE|33|3449
Contumo||GW|1185|-1562
Sarpol-e Z̄ahāb|Sarpol-e Zahab|IR|3446|4586
Pāndhurnā|Pandhurna|IN|2160|7853
Santo Domingo||CU|2259|-8024
Kireçocağı|Kirecocagi|TR|3705|3523
Shertallai||IN|969|7634
San Giorgio a Cremano||IT|4083|1434
Zouzhuang||CN|3460|11805
Kodur||IN|1102|7607
Bāfq|Bafq|IR|3160|5540
Luebo||CD|-535|2142
Vélingara|Velingara|SN|1315|-1412
Cutler Bay||US|2558|-8034
Marseille 03||FR|4330|538
Centar Župa|Centar Zupa|MK|4148|2056
Dangjiang||CN|2165|10912
Anzio||IT|4145|1262
Katete||ZM|-1405|3208
Kasangulu||CD|-458|1517
Ping Shan||HK|2244|11401
Titusville||US|2861|-8081
Tangba||CN|3002|10580
Mbulu||TZ|-385|3553
Autlán de Navarro|Autlan de Navarro|MX|1977|-10437
Liberia||CR|1064|-8544
Sololá|Solola|GT|1477|-9118
Giddarbāha|Giddarbaha|IN|3020|7467
Barra Velha||BR|-2663|-4868
Nurmijärvi|Nurmijaervi|FI|6046|2481
Meddappakkam||IN|1292|8019
Santiago de Veraguas||PA|810|-8098
Altoona||US|4052|-7839|Pennsylvania
Nandikotkūr|Nandikotkur|IN|1586|7827
Bourg-en-Bresse||FR|4621|523
Boston||GB|5298|-3
Newark||US|3753|-12204|California
Kanevskaya||RU|4610|3898
Masagua||GT|1420|-9085
Obala||CM|417|1153
Khalīlābād|Khalilabad|IN|2677|8307
Mangbwalu||CD|194|3004
Soccavo||IT|4085|1419
Mocímboa da Praia|Mocimboa da Praia|MZ|-1135|4035
Achaguas||VE|778|-6822
Chittaranjan||IN|2386|8690
Hashtpar||IR|3780|4891
Oro Valley||US|3239|-11097
Sedrata||DZ|3613|753
Salcedo||DO|1938|-7042
Goianira||BR|-1650|-4943
Chiquinquirá|Chiquinquira|CO|562|-7382
Obita||JP|3282|12988
Mafeteng||LS|-2982|2724
Gaoua||BF|1033|-318
Jardinópolis|Jardinopolis|BR|-2102|-4776
Pāthardih|Pathardih|IN|2367|8643
Vlissingen||NL|5144|357
Nongzhang||CN|2462|9788
Spassk-Dal’niy|Spassk-Dal'niy|RU|4460|13282
Chāmpa|Champa|IN|2204|8264
Wismar||DE|5389|1146
Saint Louis Park||US|4495|-9335
Mehkar||IN|2015|7657
Jaraguá|Jaragua|BR|-1576|-4933
Mangaratiba||BR|-2296|-4404
Moatize||MZ|-1612|3373
Enfield||US|4198|-7259
Cordovil||BR|-2283|-4330
Shebekino||RU|5041|3693
San Isidro||AR|-3447|-5852|Buenos Aires
Ridderkerk||NL|5187|460
Chernyakhovsk||RU|5463|2182
Drachten||NL|5311|610
Gladstone||AU|-2385|15126
Beveren||BE|5121|426
Vinzons||PH|1417|12291
Antequera||ES|3702|-456
Dhanpuri||IN|2319|8156
Presidente Dutra||BR|-529|-4449|Maranhão
Lundazi||ZM|-1229|3318
Sidi Amar||DZ|3682|772
Mamanguape||BR|-684|-3513
Takikawa||JP|4355|14191
Fouchana||TN|3670|1017
Castleford||GB|5373|-136
Akçaabat|Akcaabat|TR|4102|3957
Dublin||US|4010|-8311|Ohio
Xinguara||BR|-710|-4994
Chiapa de Corzo||MX|1671|-9301
Soliman||TN|3670|1049
Kiryat Ono||IL|3206|3486
Bangi||MY|290|10178
Maroantsetra||MG|-1544|4974
Sundergarh||IN|2212|8403
Bắc Kạn|Bac Kan|VN|2215|10583
Sarāb|Sarab|IR|3794|4754
Soest||NL|5217|529
Slavonski Brod||HR|4516|1802
Lapa||BR|-2577|-4972
Masuda||JP|3467|13185
Devinuwara||LK|593|8059
Myawaddy||MM|1669|9851
Taman Permas Jaya||MY|151|10382
Elmina||MY|319|10152
Kanganpur||PK|3076|7412
Paşcani|Pascani|RO|4725|2672
Jedeïda|Jedeida|TN|3683|992
Ikwiriri||TZ|-796|3897
Igunga||TZ|-428|3388
Diobahika||TZ|-334|3152
Mwandege||TZ|-698|3929
Dīg|Dig|IN|2747|7733
Hekou||CN|2254|10401|Yunnan
Tuckahoe||US|3759|-7756
Koysinceq||IQ|3608|4463
Marhanets||UA|4763|3462
Sariaya||PH|1396|12153
Roermond||NL|5119|599
Inabe||JP|3511|13657
Potomac||US|3902|-7721
Kampung Perak||MY|387|10259
Bobigny||FR|4891|245
Cleveland Heights||US|4152|-8156
Montluçon|Montlucon|FR|4634|260
Sykiés|Sykies|GR|4065|2295
Yanguan||CN|3426|10546
Scandicci||IT|4375|1119
Homa Bay||KE|-53|3446
Râs el Oued|Ras el Oued|DZ|3594|503
Dededo Village||GU|1352|14484
Āstāneh-ye Ashrafīyeh|Astaneh-ye Ashrafiyeh|IR|3726|4994
Parang||PH|737|12427
Altay||KZ|4974|8425
Candi Prambanan||ID|-775|11049
Sayreville||US|4046|-7436
Shangyun||CN|2305|9983
Currais Novos||BR|-626|-3652
Kafr al Kurdī|Kafr al Kurdi|EG|3117|3177
Catford||GB|5144|-2
Port Loko||SL|877|-1279
Vallenar||CL|-2858|-7076
Kimje||KR|3580|12689
Āz̄arshahr|Azarshahr|IR|3776|4598
Aliağa|Aliaga|TR|3880|2697
Orani||PH|1480|12054
Dois Vizinhos||BR|-2573|-5306
Tumsar||IN|2138|7973
Pasaje||EC|-333|-7981
Marau||BR|-2845|-5220|Rio Grande do Sul
Angol||CL|-3780|-7272
Rameswaram||IN|929|7931|Tamil Nadu
Ras Gharib||EG|2836|3308
Canlaon||PH|1039|12322
Bangarapet||IN|1299|7818
Aubagne||FR|4329|557
Shinden||JP|3600|13962
Choibalsan||MN|4807|11453
Hackensack||US|4089|-7404
Jamundí|Jamundi|CO|326|-7654
Pederneiras||BR|-2235|-4878
Dráma|Drama|GR|4115|2415
Tānda|Tanda|IN|2898|7894|Uttar Pradesh
Valenciennes||FR|5036|353
Aksu||KZ|5204|7693|Pavlodar Region
Santana do Paraíso|Santana do Paraiso|BR|-1936|-4257
Damyang||KR|3532|12698
Maragogipe||BR|-1278|-3892
Rumia||PL|5457|1839
Vishāram|Visharam|IN|1292|7928
Strezhevoy||RU|6073|7759
Thiruthani||IN|1318|7962
Sentani||ID|-257|14051
Salinópolis|Salinopolis|BR|-62|-4735
Pine Bluff||US|3423|-9200
Dahuangshan||CN|3429|11734
Digras||IN|2010|7772
San Buenaventura||MX|1930|-9886|México
Bryanka||UA|4851|3867
Ṭikāpur|Tikapur|NP|2853|8112
Xique-Xique||BR|-1082|-4273
May Pen||JM|1796|-7725
Chone||EC|-70|-8009
Al ‘Azīzīyah|Al 'Aziziyah|IQ|3291|4506
Si Sa Ket||TH|1511|10433
Salisbury||GB|5107|-180
Hegou||CN|3441|11812
Amberg||DE|4944|1186
Beaufort West||ZA|-3236|2258
Worksop||GB|5330|-112
Reino de Bandim||GW|1185|-1560
Bambanglipuro||ID|-795|11028
Sakura||JP|3672|13999|Tochigi
West Seneca||US|4285|-7880
Pontefract||GB|5369|-131
Sīdī Sālim|Sidi Salim|EG|3127|3079
Maradu||IN|994|7632
Radomsko||PL|5107|1944
Suresnes||FR|4887|223
Cerquilho||BR|-2316|-4774
Linden||GY|601|-5831
Azemmour||MA|3329|-834
Neustadt am Rübenberge|Neustadt am Ruebenberge|DE|5250|946
Strongsville||US|4131|-8184
Ponte de Lima||PT|4177|-858
Bāndīkūi|Bandikui|IN|2705|7657
Meudon||FR|4881|224
Erkelenz||DE|5108|632
Keşan|Kesan|TR|4086|2663
Thị Trấn Sao Vàng|Thi Tran Sao Vang|VN|1989|10546
Dowleswaram||IN|1695|8178
Coachella||US|3368|-11617
Ki̇̄rtipur|Kirtipur|NP|2768|8528
Pradera||CO|342|-7624
Hagi||JP|3440|13142
Homburg||DE|4933|734
Gogrial||SS|853|2810
Lubny||UA|5001|3300
Bālāpur|Balapur|IN|2067|7677
Tondalam||IN|1150|7635
Marseille 05||FR|4330|540
Straubing||DE|4888|1257
Grantham||GB|5291|-64
Bordj Menaïel|Bordj Menaiel|DZ|3674|372
Kamen’-na-Obi|Kamen'-na-Obi|RU|5379|8133
Mae Sot||TH|1672|9857
Jawaharnagar||IN|1751|7857
Qisha||CN|2158|10848
Shuitu||CN|2978|10650
Akhtubinsk||RU|4828|4617
Mach||PK|2986|6733
Mawlaik||MM|2364|9440
Guxian||CN|3673|12023
Kafr Şaqr|Kafr Saqr|EG|3079|3163
Oued Fodda||DZ|3619|153
Lukavac||BA|4454|1853
Cabaiguán|Cabaiguan|CU|2208|-7950
Zduńska Wola|Zdunska Wola|PL|5160|1894
Magdanly||TM|3781|6606
Frosinone||IT|4164|1334
Bentonville||US|3637|-9421
Fort Pierce||US|2745|-8033
Homnābād|Homnabad|IN|1777|7713
Ar Raḩmānīyah|Ar Rahmaniyah|EG|3110|3064
Hassi Messaoud||DZ|3168|607
Hinatuan||PH|837|12633
Paraíba do Sul|Paraiba do Sul|BR|-2216|-4329
Véroia|Veroia|GR|4052|2220
Bridgewater||US|4060|-7465
Koesan||KR|3681|12779
Beyşehir|Beysehir|TR|3768|3172
Memāri|Memari|IN|2318|8810
Dêrelûk Devera Nihêliya|Dereluk Devera Niheliya|IQ|3706|4365
Chieti||IT|4235|1416
Oku||CM|625|1043
Itararé|Itarare|BR|-2411|-4933
Sieradz||PL|5160|1873
Aliwal North||ZA|-3069|2671
Merksem||BE|5125|445
Regla||CU|2313|-8233
Alcamo||IT|3798|1296
São Sebastião do Passé|Sao Sebastiao do Passe|BR|-1251|-3850
Nova Kakhovka||UA|4676|3336
Fayzabad||AF|3712|7058
Jiushan||CN|3620|11846
Nāndūra|Nandura|IN|2083|7646
Bandar Baharu||MY|513|10050
Balcarce||AR|-3785|-5826
Xindian||CN|3414|11834|Jiangsu
Lago da Pedra||BR|-456|-4513
Kottangara||IN|892|7665
Sugito||JP|3603|13973
Danville||US|3782|-12200|California
Bayonne||FR|4349|-147
Phumĭ Yoŭl Toŭng|Phumi Youl Toung|KH|1128|10474
Alzira||ES|3915|-43
Angul||IN|2084|8510
Kōttakkal|Kottakkal|IN|1100|7601
Kandiaro||PK|2706|6821
Kołobrzeg|Kolobrzeg|PL|5418|1558
Libāspur|Libaspur|IN|2875|7715
Istres||FR|4351|499
Bluefields||NI|1201|-8376
Santo Antônio da Platina|Santo Antonio da Platina|BR|-2330|-5008
Cuscatancingo||SV|1373|-8918
Youting||CN|2943|10574
Dalli Rājhara|Dalli Rajhara|IN|2059|8108
Shinshiro||JP|3490|13750
Yuzawa||JP|3917|14050
Hājīganj|Hajiganj|BD|2325|9086
Eqlīd|Eqlid|IR|3090|5270
Kālpi|Kalpi|IN|2612|7973
Næstved|Naestved|DK|5523|1176
São Miguel d'Oeste|Sao Miguel d'Oeste|BR|-2673|-5352
Oakland Park||US|2617|-8013
Qingshanquan||CN|3442|11736
Thionville||FR|4936|616
Thatta||PK|2475|6792
Willesden||GB|5153|-23
Onoda||JP|3400|13118
Aracati||BR|-456|-3777
Jintūr|Jintur|IN|1961|7669
Ketanggungan||ID|-694|10889
Birecik||TR|3703|3798
Attleboro||US|4194|-7129
Daman||IN|2041|7283
Rāmnagar|Ramnagar|IN|2527|8303|Uttar Pradesh
Songhwa||KP|3836|12514
Villa Constitución|Villa Constitucion|AR|-3323|-6033
Phumĭ Véal Srê|Phumi Veal Sre|KH|1098|10478
Mantes-la-Jolie||FR|4899|172
Anekal||IN|1271|7770
Lagunillas||VE|1013|-7126|Zulia
Sonqor||IR|3478|4760
Karacabey||TR|4021|2836
Compiègne|Compiegne|FR|4942|283
Caojie||CN|3000|10639
Otofuke||JP|4299|14320
Seabra||BR|-1242|-4177
Severn||US|3914|-7670
Kalaa Srira||TN|3582|1056
Akkarampalle||IN|1365|7942
Rafaḩ|Rafah|EG|3128|3424
Blacksburg||US|3723|-8041
Hammam-Lif||TN|3673|1034
Haltom City||US|3280|-9727
Nefas Mewch’a|Nefas Mewch'a|ET|1173|3847
Yangiyer||UZ|4028|6882
Fenoarivo Atsinanana||MG|-1738|4941
Memmingen||DE|4798|1019
Amadeo||PH|1417|12092
Siyabuswa||ZA|-2511|2904
Petroşani|Petrosani|RO|4542|2337
Nidadavole||IN|1691|8167
Rio Grande da Serra||BR|-2374|-4640
Ţūlkarm|Tulkarm|PS|3231|3503
Lompoc||US|3464|-12046
Raisen||IN|2333|7778
Mbanga||CM|450|957
Kobayashi||JP|3198|13098
Kanyobagonga||CD|-70|2917
Boû Arfa|Bou Arfa|DZ|3646|281
Marino||IT|4177|1266
Brühl|Bruehl|DE|5083|690
Drogheda||IE|5372|-635
Krasnyy Sulin||RU|4789|4007
Panambi||BR|-2829|-5350
Beiwangli||CN|3862|11540
Şereflikoçhisar|Sereflikochisar|TR|3894|3354
Gūduvāncheri|Guduvancheri|IN|1285|8006
Zuénoula|Zuenoula|CI|743|-605
Kabeya-Kamwanga||CD|-600|2325
Wesley Chapel||US|2824|-8233
Ust’-Labinsk|Ust'-Labinsk|RU|4521|3969
Kinoi||KE|-166|3737
Kenol||KE|-94|3712
Fatehpur||PK|3118|7120
Zhushan||TW|2376|12068
Myski||RU|5372|8780
Usinsk||RU|6601|5753
Kardzhali||BG|4165|2537
Mieres||ES|4325|-577
Iwanuma||JP|3810|14086
Varangaon||IN|2102|7591
Urbandale||US|4163|-9371
Souq Larb’a al Gharb|Souq Larb'a al Gharb|MA|3469|-600
Georgetown||CA|4365|-7992
Shuanglong||CN|2845|10434|Sichuan
Sihorā|Sihora|IN|2349|8010
San Vicente de Tagua Tagua||CL|-3444|-7108
Nanjō|Nanjo|JP|2614|12777
Sarikei||MY|212|11152
Rembangan||ID|-670|11134
Malemba||CD|-1038|2455
Binmaley||PH|1603|12027
Fastiv||UA|5008|2992
Rtishchevo||RU|5226|4379
Faya-Largeau||TD|1793|1910
Hódmezővásárhely|Hodmezovasarhely|HU|4642|2033
Calulo||AO|-1000|1490
Turnhout||BE|5132|494
Piendamo||CO|264|-7653
Alapayevsk||RU|5785|6169
Nansio||TZ|-213|3305
Xonobod||UZ|4080|7297
Himi||JP|3685|13698
York||US|3996|-7673
Nevers||FR|4699|316
Sour el Ghozlane||DZ|3615|369
Kachkanar||RU|5870|5948
Naţanz|Natanz|IR|3351|5192
Concord||US|4321|-7154|New Hampshire
North Miami Beach||US|2593|-8016
Hlotse||LS|-2887|2805
El Centro||US|3279|-11556
Chidawa||IN|2824|7564
Ogi||JP|3328|13020|Saga
Coatbridge||GB|5586|-402
Sayansk||RU|5411|10218
Gaojia||CN|3002|10786
Ahmadpur||IN|1871|7694
Cradock||ZA|-3216|2562
Benjamin Constant||BR|-438|-7003
Fellbach||DE|4881|928
Lashkar Gāh|Lashkar Gah|AF|3159|6437
Caijia||CN|2891|10634
Ḩasanābād|Hasanabad|IR|3537|5123
Lehrte||DE|5237|998
Nordhausen||DE|5150|1080
Serrana||BR|-2121|-4760
North Brunswick||US|4045|-7448
Livramento de Nossa Senhora||BR|-1364|-4184
Morowa||JP|3510|13707
Muţūbas|Mutubas|EG|3129|3052
Cleveland||US|3516|-8488|Tennessee
Artigas||UY|-3040|-5647
Olavanna||IN|1122|7583
San Germán|San German|CU|2060|-7613
Ramallah||PS|3190|3520
Tamworth||AU|-3109|15093
Etten-Leur||NL|5157|464
Cyangugu||RW|-248|2891
Tchaourou||BJ|889|260
Salinas||EC|-221|-8095
Shefar‘am|Shefar'am|IL|3281|3517
Nonsan||KR|3620|12708
Chartres||FR|4845|149
Hoeryŏng|Hoeryong|KP|4244|12975
Amontada||BR|-336|-3983
Nyaung||MM|1683|9609
Tutayev||RU|5787|3953
North Bethesda||US|3904|-7712
Llefià|Llefia|ES|4144|222
Águas Belas|Aguas Belas|BR|-911|-3712
Merthyr Tydfil||GB|5175|-338
Beaumont||US|3393|-11698|California
Gobārdānga|Gobardanga|IN|2288|8875
Paso de los Libres||AR|-2971|-5709
Kemisē|Kemise|ET|1072|3987
Melmadai||IN|993|7815
Lombard||US|4188|-8801
Saint Thomas Mount||IN|1300|8020
Great Sankey||GB|5339|-264
Yellandu||IN|1759|8032
Bountiful||US|4089|-11188
Nova Viçosa|Nova Vicosa|BR|-1789|-3937
Bavet||KH|1106|10614
Kamra||PK|3375|7351|Punjab
Ōkubo-naka|Okubo-naka|JP|3440|13534
Rizhuang||CN|3695|12038
Gebog||ID|-674|11084
Hāflong|Haflong|IN|2516|9302
Bexhill-on-Sea||GB|5085|47
Zagora||MA|3033|-584
Han’airike|Han'airike|CN|3754|8012
Muyuka||CM|429|941
Salto de Pirapora||BR|-2365|-4757
Píritu|Piritu|VE|937|-6921
Shyorongi||RW|-185|2996
Akaiwa||JP|3481|13402
Sevilla||CO|427|-7593
Tamu||MM|2422|9431
Thun||CH|4675|762
Ampara||LK|730|8168
Vera Cruz||BR|-1296|-3861|Bahia
Santa Quitéria|Santa Quiteria|BR|-433|-4016
Polavaram||IN|1725|8164
Lambayeque||PE|-670|-7991
North Lauderdale||US|2622|-8023
Colmenar Viejo||ES|4066|-377
Kanuru||IN|1629|8125|Andhra Pradesh
Ranchuelo||CU|2237|-8015
Bangangté|Bangangte|CM|514|1053
Mexico||PH|1506|12072
Jilib||SO|49|4279
Bodupāl|Bodupal|IN|1742|7858
Pattani||TH|687|10125
Santo Antônio de Pádua|Santo Antonio de Padua|BR|-2154|-4218
Campina Grande do Sul||BR|-2531|-4906
Shihao||CN|2854|10668
Cheshunt||GB|5170|-3
Yeongdong||KR|3617|12778
Ashton-under-Lyne||GB|5349|-210
Jingguan||CN|2990|10656
Freiberg||DE|5091|1334
Rāmachandrapuram|Ramachandrapuram|IN|1684|8203
Paracambi||BR|-2261|-4371
Arcos||BR|-2028|-4554
Erlin||TW|2390|12037
Prievidza||SK|4877|1863
Masalani||KE|-169|4017
Bulancak||TR|4094|3823
Leigh||GB|5350|-252
Burleson||US|3254|-9732
Itaberaí|Itaberai|BR|-1602|-4981
Sertolovo||RU|6014|3020
Ch’ŏsal-li|Ch'osal-li|KP|3940|12551
Picsi||PE|-672|-7977
Ocoee||US|2857|-8154
Panachikkad||IN|953|7654
Gereshk||AF|3182|6457
Konongo||GH|662|-122
Pirmasens||DE|4920|761
Quinte West||CA|4411|-7757
Farah||AF|3237|6212
Goslar||DE|5190|1043
Uruará|Uruara|BR|-372|-5374
Bietigheim-Bissingen||DE|4894|912
Cové|Cove|BJ|722|234
Hoàn Lão|Hoan Lao|VN|1758|10653
Chatham||CA|4241|-8218
Filderstadt||DE|4866|922
Ḩajjah|Hajjah|YE|1569|4361
Leatherhead||GB|5130|-33
Sagae||JP|3837|14027
Mercedes||UY|-3325|-5803
Sakété|Sakete|BJ|674|266
São Lourenço do Sul|Sao Lourenco do Sul|BR|-3137|-5198
Taketoyo||JP|3485|13692
Shōranūr|Shoranur|IN|1076|7627
Juexi||CN|2892|10426
Sabang||ID|589|9532
Samal||PH|707|12571|Davao Region
Phatthalung||TH|762|10008
Torre Annunziata||IT|4075|1445
Pinamalayan||PH|1305|12146
Dubbo||AU|-3224|14860
Hyvinge||FI|6063|2487
Purísima de Bustos|Purisima de Bustos|MX|2103|-10188
Villa Ángela|Villa Angela|AR|-2758|-6071
Berchem||BE|5119|443
Ashburn||US|3904|-7749
Fundong||CM|628|1028
Suhl||DE|5061|1069
Ambositra||MG|-2053|4724
Maruobara||JP|3474|13814
Pinto||ES|4024|-370
Southington||US|4160|-7288
Kumi||UG|146|3394
Pasni||PK|2526|6347
Pallikaranai||IN|1294|8022
Teupasenti||HN|1422|-8670
Gonābād|Gonabad|IR|3435|5868
Augusta||US|3347|-8197|Georgia
Diégonéfla|Diegonefla|CI|629|-557
Caripito||VE|1011|-6310
Las Tejerías|Las Tejerias|VE|1025|-6717
Gaozuo||CN|3390|11804
Villa de Mayo||AR|-3450|-5868
Bozeman||US|4568|-11104
Fāraskūr|Faraskur|EG|3133|3172
Malgobek||RU|4351|4459
G’ijduvon Shahri|G'ijduvon Shahri|UZ|4010|6468
Otwock||PL|5211|2126
Kāndhla|Kandhla|IN|2932|7727
Barwāla|Barwala|IN|2937|7591|Haryana
Volksrust||ZA|-2737|2988
Nilithi||IN|2865|7706
Miliana||DZ|3631|222
Newark on Trent||GB|5307|-82
Marseille 06||FR|4329|538
Sierra Vista||US|3155|-11030
Le Cannet||FR|4358|702
Jambusar||IN|2205|7280
Mouila||GA|-187|1106
Shimabara||JP|3278|13037
Okino||JP|3287|13079
Nakatogari||JP|3514|13890
Freeport||US|4066|-7358|New York
Miranda||CO|325|-7623
El Ain||TN|3480|1078
Innisfil||CA|4430|-7965
Weinheim||DE|4955|867
Turda||RO|4657|2378
Zhonghe||CN|3118|10813|Chongqing
Rodgau||DE|5003|889
Medgidia||RO|4425|2828
Luntai||CN|4178|8427
Murang’a|Murang'a|KE|-72|3715
Morshansk||RU|5344|4181
Pedra Branca||BR|-545|-3972
Oshakati||NA|-1779|1570
Sovetsk||RU|5508|2188|Kaliningrad Oblast
Pittsfield||US|4245|-7325
General Pacheco||AR|-3445|-5864
Varkala||IN|873|7672
Unnan||JP|3524|13290
Kātol|Katol|IN|2127|7859
Hilo||US|1973|-15509
Konārak|Konarak|IR|2536|6040
Kopali||IN|2284|8619
Tizayuca||MX|1984|-9898
Maḩallāt|Mahallat|IR|3391|5045
Lugoj||RO|4569|2190
Prostějov|Prostejov|CZ|4947|1711
Al Bukayrīyah|Al Bukayriyah|SA|2614|4366
Sainthia||IN|2395|8768
Bellinzona||CH|4619|902
Bad Kreuznach||DE|4984|787
West Babylon||US|4072|-7335
Kuiya||CN|3730|7964
Qalqīlyah|Qalqilyah|PS|3219|3497
DeKalb||US|4193|-8875
Munsan||KR|3786|12678
Choornikkara||IN|1009|7634
Adeje||ES|2812|-1673
Bhanga||BD|2339|8998
Dodola||ET|698|3918
Ādēt|Adet|ET|1127|3748
Moroleón|Moroleon|MX|2013|-10119
Lamphun||TH|1858|9901
Nogoyá|Nogoya|AR|-3239|-5979
Milas||TR|3732|2778
San Bruno||US|3763|-12241
Vilankulo||MZ|-2200|3532
Ryūō|Ryuo|JP|3565|13850
Mitsuke||JP|3753|13893
Altamonte Springs||US|2866|-8137
Nishifukuma||JP|3377|13047
Zhigou||CN|3592|11922
Tarauacá|Tarauaca|BR|-816|-7077
Bowangshan||CN|2831|10505
Byumba||RW|-158|3007
Svitlovodsk||UA|4906|3325
Mariinsk||RU|5621|8773
Krasnoufimsk||RU|5661|5777
Pedreira||BR|-2274|-4690
Dundalk||IE|5400|-642
Kamaishi||JP|3928|14187
Bell Gardens||US|3397|-11815
Zhitikara||KZ|5219|6120
Warin Chamrap||TH|1519|10486
Bakau||GM|1348|-1668
Heerenveen||NL|5296|592
Schertz||US|2955|-9827
Kamal Pur Majra Burari||IN|2875|7719
East Boston||US|4238|-7104
Jerez de García Salinas|Jerez de Garcia Salinas|MX|2265|-10299
Kencong||ID|-828|11337
Barhiya||IN|2529|8602
Huangji||CN|3443|11698
Monheim am Rhein||DE|5109|689
Biella||IT|4556|806
Yatomi||JP|3511|13673
Sojat||IN|2592|7367
Zhengji||CN|3444|11704
Jesús María|Jesus Maria|MX|2196|-10234
Malmesbury||ZA|-3346|1873
Kronstadt||RU|5999|2978
Abū Ḩammād|Abu Hammad|EG|3054|3168
Gifhorn||DE|5248|1055
Kālimpong|Kalimpong|IN|2703|8863
Möng La|Moeng La|MM|2167|10001
Rosário|Rosario|BR|-294|-4425
Jiangping||CN|2160|10815
Vyshneve||UA|5039|3037
Sandıklı|Sandikli|TR|3846|3027
Periyakulam||IN|1012|7754
Lai Châu|Lai Chau|VN|2240|10346
Mkhuhlu||ZA|-2499|3124
Olival||PT|3877|-925
Morgan Hill||US|3713|-12165
Santo Antônio da Patrulha|Santo Antonio da Patrulha|BR|-2982|-5052
Palenque||MX|1751|-9198
Simdega||IN|2262|8450
Bothell||US|4776|-12221
Izúcar de Matamoros|Izucar de Matamoros|MX|1860|-9846
Fond du Lac||US|4378|-8844
Bishrāmpur|Bishrampur|IN|2425|8393
Kottuvalli||IN|1011|7625
Sant Feliu de Llobregat||ES|4138|205
Baichihe||CN|3612|11953
Kundian||PK|3246|7148
Āsasa|Asasa|ET|710|3920
Zavolzh’ye|Zavolzh'ye|RU|5664|4339
Novodvinsk||RU|6442|4082
Khashm al Qirbah||SD|1497|3592
Bairāgnia|Bairagnia|IN|2674|8527
Sicklerville||US|3972|-7497
Sayreville Junction||US|4047|-7433
Lakhdaria||DZ|3656|359
Diglipur||IN|1327|9300
Panipat Taraf Ansar||IN|2941|7695
Ranjangaon S||IN|1984|7521
Balykchy||KG|4246|7619
Farmington||US|3673|-10822|New Mexico
Salem||US|4252|-7090|Massachusetts
Kakkodi||IN|1132|7580
Kakira||UG|51|3329
Tushan||CN|3422|11784
Mahbūbābād|Mahbubabad|IN|1760|8000
Arlington||US|4242|-7116|Massachusetts
Perumbaikad||IN|962|7653
Sébikhotane|Sebikhotane|SN|1475|-1714
Wattrelos||FR|5070|322
Ārvi|Arvi|IN|2100|7823
Kyaukpadaung||MM|2084|9513
Misawa||JP|4069|14139
Passi||PH|1111|12264
Panji||ID|-773|11410
Recodo||PH|695|12196
Salaberry-de-Valleyfield||CA|4525|-7413
Châteauguay|Chateauguay|CA|4538|-7375
Parāsia|Parasia|IN|2219|7876
Laguna||BR|-2848|-4878
Sivaganga||IN|985|7848
Santa Maria da Boa Vista||BR|-881|-3983
Kyauktan||MM|2428|9589|Sagaing Region
Altadena||US|3419|-11813
Su-ngai Kolok||TH|603|10197
Sharypovo||RU|5554|8920
Limbdi||IN|2257|7181
Fairfield||US|3935|-8456|Ohio
Guandu||CN|3096|10985|Chongqing
Ấp Một|Ap Mot|VN|984|10554
Caluire-et-Cuire||FR|4579|485
Seregno||IT|4565|921
Gumel||NG|1263|939
Wallsend||GB|5499|-153
Dunkwa||GH|596|-178
Paidha||UG|242|3099
Rancho Palos Verdes||US|3374|-11839
Leighton Buzzard||GB|5192|-66
Maniwa||JP|3511|13372
San Antonio de los Baños|San Antonio de los Banos|CU|2289|-8251
Rottenburg||DE|4848|894
Gap||FR|4456|608
Ait Ourir||MA|3157|-766
Wakema||MM|1660|9518
Kasai||JP|3493|13485
Lytham St Annes||GB|5374|-300
North Highlands||US|3869|-12137
Las Choapas||MX|1791|-9410
Hammam Sousse||TN|3586|1060
Redruth||GB|5023|-522
Fontem||CM|547|988
Moline||US|4151|-9052
Canning Town||GB|5151|2
Nakano||JP|3675|13837|Nagano
Basauri||ES|4324|-289
Chavara||IN|897|7654
Bhātpāra Abhaynagar|Bhatpara Abhaynagar|BD|2301|8944
Boujdour||EH|2613|-1449
Webuye||KE|60|3477
Bieńczyce|Bienczyce|PL|5009|2003
Tucupido||VE|927|-6577
Dahegām|Dahegam|IN|2317|7282
Manacor||ES|3957|321
Koryazhma||RU|6131|4715
Sukheke Mandi||PK|3187|7351
Tuusula||FI|6040|2503
Cacocum||CU|2074|-7633
Taifa||GH|566|-25
Virei||AO|-1573|1295
Shāhābād|Shahabad|IN|3017|7687|Haryana
East Concord||US|4324|-7154
Tha Yang||TH|1296|9991
Awaji||JP|3448|13493
Jefferson City||US|3858|-9217
Jamjamāl|Jamjamal|IQ|3553|4483
Comé|Come|BJ|641|188
Henrietta||US|4306|-7761
Talence||FR|4481|-59
Simão Dias|Simao Dias|BR|-1074|-3781
Pu’an|Pu'an|CN|3204|10547
Machalí|Machali|CL|-3418|-7065
Novozybkov||RU|5254|3194
Freising||DE|4840|1175
Seodong||KR|3348|12649
Rockwall||US|3293|-9646
Compostela||PH|767|12609|Davao Region
Kai Tak||HK|2232|11420
Saran||KZ|4980|7283
Wesselsbron||ZA|-2785|2637
Luobuqiongzi||CN|2917|8925
Weiden||DE|4968|1216
Plainfield||US|4163|-8820|Illinois
Famagusta||CY|3512|3394
Jaspur||IN|2928|7883
Shimo-tsuma||JP|3618|13997
Empalme||MX|2796|-11081
Thān|Than|IN|2257|7120
Kaufbeuren||DE|4788|1062
Lomonosov||RU|5991|2977
Göyçay|Goeycay|AZ|4065|4774
Barra de São Francisco|Barra de Sao Francisco|BR|-1876|-4089
Indralaya||ID|-325|10468
Iwai||JP|3605|13990|Ibaraki
Partizansk||RU|4312|13312
Selebi-Phikwe||BW|-2198|2784
Santa Helena||BR|-223|-4530|Maranhão
Tikrīt|Tikrit|IQ|3462|4368
‘Irbīn|'Irbin|SY|3354|3637
Cintalapa de Figueroa||MX|1668|-9372
Lidingö|Lidingoe|SE|5937|1813
Naju||KR|3503|12672
Bāola|Baola|IN|2283|7236
Wum||CM|638|1007
Suakin||SD|1911|3733
Burlington||US|4448|-7321|Vermont
Kōta|Kota|JP|3487|13717
Armação dos Búzios|Armacao dos Buzios|BR|-2275|-4188
Maubin||MM|1673|9565
E’erguna|E'erguna|CN|5022|12017
Mbala||ZM|-884|3137
Nettetal||DE|5132|628
Daizhuang||CN|3451|11785
Alès|Ales|FR|4412|408
Soavinandriana||MG|-1917|4673
Khekra||IN|2887|7728
Afogados da Ingazeira||BR|-775|-3764
Rohnert Park||US|3834|-12270
Santos Dumont||BR|-2146|-4355
Baturaden||ID|-730|10922
Bhupalpally||IN|1843|7986
Zhuhai||CN|2937|10588|Chongqing
Dīnhāta|Dinhata|IN|2614|8946
Qushi||CN|2522|9860
Kabkābīyah|Kabkabiyah|SD|1365|2408
Aland||IN|1756|7657
Bourem||ML|1695|-35
Kotabumi||ID|-483|10488
Thin Gan Kyun Gyi||MM|1696|9616
Minamishimabara||JP|3267|13027
Imperia||IT|4389|804
Qā’en|Qa'en|IR|3373|5918
Sangarébougou|Sangarebougou|ML|1271|-790
Amagi||JP|3342|13065
Urbana||US|4011|-8821
Naini Tāl|Naini Tal|IN|2940|7945
Guangtong||CN|2517|10175
Idar||IN|2384|7300
Chinnamanūr|Chinnamanur|IN|984|7738
Pallisa||UG|114|3371
Kasanje||UG|15|3240
Gennevilliers||FR|4893|230
Nadi||FJ|-1780|17742
Bhawāni Mandi|Bhawani Mandi|IN|2442|7584
Bucha||UA|5055|3021
Paranaíba|Paranaiba|BR|-1968|-5119
Andover||GB|5121|-149
Kyathampalle||IN|1967|7853
Jamaame||SO|7|4274
Juventino Rosas||MX|2064|-10100
Mali||CN|3466|10470
Myanaung||MM|1829|9532
Mucuri||BR|-1809|-3955
Civitanova Marche||IT|4330|1372
Chilecito||AR|-2916|-6750
Lucena||ES|3741|-449
Rimouski||CA|4845|-6852
Baardheere||SO|234|4228
Konakovo||RU|5670|3677
Sikandra Rao||IN|2769|7838
Palladam||IN|1099|7729
Lālmohan|Lalmohan|BD|2234|9074
Yaguajay||CU|2233|-7924
Itarema||BR|-292|-3992
Santa Elena||EC|-223|-8086
Fareham||GB|5085|-118
Gravina in Puglia||IT|4082|1642
Balulang||PH|845|12463
Oke Kan||MM|1685|9607
Mer’āwī|Mer'awi|ET|1142|3717
Midland||US|4362|-8425|Michigan
Malianzhuang||CN|3707|12046
Rāzām|Razam|IN|1845|8366
Prescott Valley||US|3461|-11232
Bilajari||AZ|4044|4981
Talghar||KZ|4330|7724
Durian Tunggal||MY|231|10228
Joint Base Pearl Harbor Hickam||US|2135|-15795
Kenscoff||HT|1845|-7228
Sokol||RU|5946|4012
Njoro||KE|-33|3594
Mentakab||MY|349|10235
Poldasht||IR|3935|4507
Esperanza||DO|1958|-7098
Konayev||KZ|4387|7706
State College||US|4079|-7786
Jājpur|Jajpur|IN|2085|8634
Alatyr’|Alatyr'|RU|5484|4658
Jora||IN|2634|7781
Concón|Concon|CL|-3292|-7152
Zacatelco||MX|1922|-9824
Santyoku||KR|3744|12917
Cantel||GT|1481|-9146
Dar Chabanne||TN|3647|1075
Kearny||US|4077|-7415
Canning||IN|2231|8867
Jangseong||KR|3530|12678
Khairābād|Khairabad|IN|2753|8075
Amangarh||PK|3401|7193
Rosa Zarate||EC|33|-7947
Izberbash||RU|4257|4788
Kaarst||DE|5123|662
Garça|Garca|BR|-2221|-4966
Luobei||CN|4758|13081
El Dorado Hills||US|3869|-12108
Katanda||CD|-83|2936
Nueve de Julio||AR|-3544|-6088
Sumoto||JP|3434|13489
Kamikoizumi||JP|3626|13943
Balad||IQ|3401|4415
Tieqiao||CN|3104|10813
Barreiros||BR|-882|-3519
Danville||US|3659|-7940|Virginia
Pratāpgarh|Pratapgarh|IN|2403|7478
Al Jawf||LY|2420|2329
Dhāka|Dhaka|IN|2667|8517
Saint-Eustache||CA|4556|-7391
Azilal||MA|3196|-657
Kannad||IN|2026|7514
Smara||MA|2674|-1167
Guaraciaba do Norte||BR|-417|-4075
Zhovti Vody||UA|4835|3350
Zainsk||RU|5532|5207
Tuntum||BR|-526|-4465
Lebowakgomo||ZA|-2431|2950
Belleville||US|3852|-8998|Illinois
Ohrid||MK|4112|2080
Ramsgate||GB|5134|142
Wangyuan||CN|3838|10627
Linden||US|4062|-7424
Nāthdwāra|Nathdwara|IN|2494|7382
Rujewa||TZ|-870|3438
Moorhead||US|4687|-9677
Maquela do Zombo||AO|-606|1511
Gutao||CN|3720|11218
Iten||KE|67|3551
Arkalyk||KZ|5025|6690
Varash||UA|5134|2586
Kapsabet||KE|20|3510
Montenegro||CO|457|-7575
Abdu Rahiman Nagar||IN|1107|7594
Chepén|Chepen|PE|-722|-7942
Golāghāt|Golaghat|IN|2651|9396
Eberswalde||DE|5283|1382
Maragondon||PH|1427|12074
Bautzen||DE|5118|1443
Manica||MZ|-1893|3288
Lajedo||BR|-866|-3632
Desio||IT|4562|920
Jhingergācha|Jhingergacha|BD|2311|8909
Qiryat Yam||IL|3285|3507
Borlänge|Borlaenge|SE|6049|1544
Stretford||GB|5345|-232
Brea||US|3392|-11790
Lemgo||DE|5203|890
Kikinda||RS|4583|2047
Gori||GE|4199|4411
Rompin||MY|271|10250
Orange||AU|-3328|14910
Tromsø|Tromso|NO|6965|1896
Ban Phaeo||TH|1359|10011
Eldorado do Sul||BR|-3008|-5162
Coburg||DE|5026|1096
Shonē|Shone|ET|713|3795
Riverton||US|4052|-11194
Prescott||US|3454|-11247
Tres Cantos||ES|4060|-371
Ihosy||MG|-2240|4613
Besni||TR|3769|3786
Kekri||IN|2597|7515
Cuímba|Cuimba|AO|-612|1462
Ocosingo||MX|1691|-9209
Barauli||IN|2638|8459
Aracataca||CO|1059|-7419
Bitkine||TD|1198|1821
Karlovac||HR|4549|1555
Mount Laurel||US|3993|-7489
Carmen De La Legua Reynoso||PE|-1205|-7710
Gujō|Gujo|JP|3574|13696
San Donà di Piave|San Dona di Piave|IT|4563|1257
Quxu||CN|2936|9073
Sijung||KP|4108|12638
Guaduas||CO|507|-7459
Laatzen||DE|5232|980
Yinggen||CN|1904|10984
Tadjenanet||DZ|3612|599
La Orotava||ES|2839|-1652
Yurimaguas||PE|-590|-7612
Bloléquin|Blolequin|CI|657|-800
Kirkkonummi||FI|6012|2444
Santa Rosa||EC|-346|-7996
Mahē|Mahe|IN|1170|7553
Sali||SN|1444|-1702
Tullus||SD|1109|2453
Wuduan||CN|3457|11710
Diamond Harbour||IN|2219|8819
Cañuelas|Canuelas|AR|-3505|-5876
Porto de Moz||BR|-175|-5224
Kitaibaraki||JP|3679|14075
Timmins||CA|4847|-8133
Köniz|Koeniz|CH|4692|741
Sūrampatti|Surampatti|IN|1133|7771
The Colony||US|3309|-9689
Lago Norte||BR|-1574|-4786
Lesozavodsk||RU|4547|13340
Paiçandu|Paicandu|BR|-2346|-5205
Bāghpat|Baghpat|IN|2894|7722
Ndera||RW|-195|3017
Manassas||US|3875|-7748
Brentwood||US|3603|-8678|Tennessee
Tiancheng||CN|3087|10837
Bar Bigha||IN|2522|8573
Nārāyanpet|Narayanpet|IN|1675|7750
Torres||BR|-2934|-4973
Borba||BR|-439|-5959
Ascoli Piceno||IT|4285|1357
Manjo||CM|484|982
Pueblo Nuevo El Chivo||VE|896|-7161
Požarevac|Pozarevac|RS|4462|2119
Khambhāliya|Khambhaliya|IN|2221|6965
Denia||ES|3884|11
Shādegān|Shadegan|IR|3065|4866
Urmston||GB|5345|-235
Biak||ID|-118|13608
Teboulba||TN|3564|1097
Dzhankoy||UA|4571|3439
Linshi||CN|2967|10719
Amarante do Maranhão|Amarante do Maranhao|BR|-557|-4674
Lubero||CD|-16|2924
Álimos|Alimos|GR|3791|2372
Diwek||ID|-758|11223
Faenza||IT|4429|1188
Bilāra|Bilara|IN|2618|7371
Dover||GB|5113|131
Taman Greenwood||MY|323|10170
Dreieich||DE|5002|870
Westfield||US|4213|-7275|Massachusetts
Tatkon||MM|2468|9507
Evere||BE|5087|440
Castro||CL|-4247|-7377
Korenovsk||RU|4547|3945
Dasht-e Qal‘ah|Dasht-e Qal'ah|AF|3715|6944
Missérété|Misserete|BJ|656|259
Úcua|Ucua|AO|-865|1416
Shiji||CN|3420|11848
Schorndorf||DE|4881|953
Irbit||RU|5767|6307
Uryupinsk||RU|5081|4201
Cotuí|Cotui|DO|1905|-7015
Saint-Priest||FR|4570|494
Santa Maria de Jetibá|Santa Maria de Jetiba|BR|-2003|-4074
Tazoult-Lambese||DZ|3548|626
Sorel-Tracy||CA|4604|-7311
Rosny-sous-Bois||FR|4887|250
Kyshtym||RU|5572|6055
Gay||RU|5147|5845
Landau in der Pfalz||DE|4920|812
Marovoay||MG|-1611|4664
Trikonavattam||IN|889|7667
Shakhtinsk||KZ|4971|7259
Barda||AZ|4038|4713
Ceres||ZA|-3337|1931
Cariaco||VE|1050|-6355
Rājgīr|Rajgir|IN|2503|8542
Kudappanakkunnu||IN|855|7696
Naliang||CN|2167|10787
Dunyapur||PK|2980|7174
Baihua||CN|2909|10461
Niakoul Rab||SN|1478|-1727
Hutchinson||US|3806|-9793
Leominster||US|4253|-7176
Bang Bua Thong||TH|1392|10042
Catonsville||US|3927|-7673
Kurobe-shi||JP|3690|13745
Câmpina|Campina|RO|4513|2573
Slobozia||RO|4456|2736
Hicksville||US|4077|-7353
Bartlett||US|4200|-8819|Illinois
Komono||JP|3500|13652
Mankesim||GH|527|-102
Jordan||HK|2231|11417
Paithan||IN|1948|7539
Ruteng||ID|-861|12046
Manicaragua||CU|2215|-7998
Redcliff||ZW|-1903|2978
Akanda||GA|61|933
Amancio||CU|2083|-7758
Mission||CA|4913|-12230
Auxerre||FR|4780|357
Barra dos Coqueiros||BR|-1091|-3704
Heinsberg||DE|5106|610
San Vicente||SV|1364|-8878
Pyt-Yakh||RU|6075|7286
Buffalo Grove||US|4215|-8796
Kodīnar|Kodinar|IN|2079|7070
Salima||MW|-1378|3446
Pīleru|Pileru|IN|1366|7894
Guye||CN|3974|11845
Urus-Martan||RU|4313|4554
Woonsocket||US|4200|-7151
Sidi Yahia El Gharb||MA|3430|-630
Ibara||JP|3460|13347
Comalcalco||MX|1826|-9322
Shāhīn Dezh|Shahin Dezh|IR|3668|4657
Lokeren||BE|5110|399
Hiré|Hire|CI|619|-529
Yaţţā|Yatta|PS|3145|3509
Tine Biougra||MA|3021|-938
Istālif|Istalif|AF|3483|6908
Xinglong||CN|3066|10945|Chongqing
Djugu||CD|192|3050
Vasto||IT|4211|1471
Shirone||JP|3776|13902
Wilrijk||BE|5117|440
Dolo||ET|1350|3964
Nebbi||UG|248|3109
Salon-de-Provence||FR|4364|509
Lyudinovo||RU|5387|3445
Tortuguitas||AR|-3448|-5875
Amami||JP|2838|12949
Bugojno||BA|4406|1745
Pugachëv|Pugachev|RU|5202|4880
Edmonds||US|4781|-12238
Geidam||NG|1289|1193
Naze||JP|2837|12948
Higuerote||VE|1048|-6610
Laisu||CN|2927|10578
Cuilapa||GT|1428|-9030
Pirāyiri|Pirayiri|IN|1077|7663
Socorro||BR|-2259|-4653
Coity||GB|5152|-356
Newburn||GB|5499|-174
Dogbo||BJ|680|178
Rāmganj Mandi|Ramganj Mandi|IN|2465|7594
Chengxi||CN|3021|10726
Massiogo||ML|1031|-611
Marana||US|3244|-11123
Colinas||BR|-603|-4425
Welisara||LK|703|7990
Zelenokumsk||RU|4441|4388
Shamkhir||AZ|4083|4602
Vaijāpur|Vaijapur|IN|1993|7473
Shelton||US|4132|-7309
Greenock||GB|5595|-476
Bury St Edmunds||GB|5225|71
Masantol||PH|1490|12071
Bridgwater||GB|5113|-300
Huizen||NL|5230|524
Seevetal||DE|5340|997
Hatfield||GB|5176|-22
Draa el Mizan||DZ|3654|383
Curuçá|Curuca|BR|-73|-4785
Kannamangalam||IN|1108|7599
Cedar Falls||US|4253|-9245
Viborg||DK|5645|940
Shubrākhīt|Shubrakhit|EG|3103|3071
Saundatti||IN|1577|7512
Chongxing||CN|3803|10630
Wunstorf||DE|5242|944
Bronkhorstspruit||ZA|-2581|2874
Constitución|Constitucion|CL|-3533|-7241
Yomitan||JP|2640|12775
Aghjabadi||AZ|4005|4746
Gebre Guracha||ET|980|3840
São Fidélis|Sao Fidelis|BR|-2165|-4175
Raḩīmah|Rahimah|SA|2671|5006
Madīnat Wādī an Naţrūn|Madinat Wadi an Natrun|EG|3038|3035
Beverly||US|4256|-7088
Leinfelden-Echterdingen||DE|4869|917
Jaggayyapeta||IN|1689|8010
Żyrardów|Zyrardow|PL|5205|2045
Naryn||KG|4143|7600
Poti||GE|4214|4167
Peddapalli||IN|1861|7937
Dhupgāri|Dhupgari|IN|2659|8901
Triprangod||IN|1084|7595
San Pedro||MX|2543|-10322|Coahuila
Königswinter|Koenigswinter|DE|5068|719
University||US|2807|-8244
Coppell||US|3295|-9702
Timizart||DZ|3680|427
Tagbina||PH|845|12617
Villarrica||PY|-2575|-5644
Valentín Alsina|Valentin Alsina|AR|-3467|-5841
Tecuci||RO|4585|2743
Sehwan||PK|2642|6786
Santo António dos Olivais|Santo Antonio dos Olivais|PT|4022|-841
Findlay||US|4104|-8365
Mitsukaidō|Mitsukaido|JP|3602|13998
Dzerzhinskiy||RU|5563|3784
Wokingham||GB|5141|-84
Saint-Germain-en-Laye||FR|4890|209
Basankusu||CD|122|1980
Shinjō|Shinjo|JP|3876|14030
Mirzāpur|Mirzapur|BD|2410|9010
Toritama||BR|-801|-3606
Sesimbra||PT|3844|-910
Or Yehuda||IL|3203|3485
Bensheim||DE|4968|862
Paraguaçu Paulista|Paraguacu Paulista|BR|-2241|-5058
Xunsi||CN|2810|10456
Campbell||US|3729|-12195
Capannori||IT|4384|1057
Baisheng||CN|2981|10739
Chākan|Chakan|IN|1876|7386
Washuk||PK|2773|6481
Jiguaní|Jiguani|CU|2037|-7643
Juína|Juina|BR|-1142|-5875
Unzen||JP|3277|13025
Tebesbest||DZ|3312|608
Alcantarilla||ES|3797|-122
Ipu||BR|-432|-4071
Goianésia do Pará|Goianesia do Para|BR|-384|-4910
Liwonde||MW|-1507|3523
Dungu||CD|-362|1885
Taounate||MA|3454|-464
Nong Khae||TH|1434|10087
Malilipot||PH|1332|12374
Ishaka||UG|-54|3014
Al Quşayr|Al Qusayr|SY|3451|3658
Lake Ridge||US|3869|-7730
Bharthana||IN|2675|7922
Burke||US|3879|-7727
Merano||IT|4667|1116
Mankato||US|4416|-9401
Chunggang||KP|4178|12687
Vaukavysk||BY|5316|2445
Birsk||RU|5542|5554
Chisankane||ZM|-1548|2835
La Unión|La Union|CO|453|-7610|Valle del Cauca Department
Tuxiang||CN|3071|10916
Bazar-Korgon||KG|4104|7275
Annandale||US|3883|-7720
Bastia||FR|4270|945
Strawberry Hill||CA|4913|-12288
Welling||GB|5146|11
Covington||US|3908|-8451|Kentucky
Bou Ismaïl|Bou Ismail|DZ|3664|269
Peachtree Corners||US|3397|-8422
Rio Real||BR|-1148|-3793
Patti||IN|3128|7486
South Valley||US|3501|-10668
Val-des-Arbres||CA|4560|-7368
Sengkurong||BN|488|11483
Esperantina||BR|-390|-4223
Ormond Beach||US|2929|-8106
Pocito||AR|-3168|-6858
Jalārpet|Jalarpet|IN|1257|7857
Buco Zau||AO|-477|1255
Ilkeston||GB|5297|-131
Völklingen|Voelklingen|DE|4925|686
Trowbridge||GB|5132|-221
Balaka||MW|-1498|3496
Carrollwood Village||US|2807|-8252
Nanmen||CN|3096|10824
Huntsville||US|3072|-9555|Texas
Baihe||CN|3126|10846|Chongqing
Ciudad Constitución|Ciudad Constitucion|MX|2503|-11166
Loma Bonita||MX|1811|-9588
Beringen||BE|5105|523
Marseille 01||FR|4330|538
Świnoujście|Swinoujscie|PL|5391|1425
Germering||DE|4813|1138
Bishops Stortford||GB|5187|16
Gerona||PH|1561|12060
São Gotardo|Sao Gotardo|BR|-1931|-4605
Hadong||KR|3507|12775
Muaná|Muana|BR|-153|-4922
Várzea Alegre|Varzea Alegre|BR|-679|-3930|Ceará
Lugulu||KE|39|3430
Ka'ersai||CN|3748|7960
Stittsville||CA|4525|-7592
Prescot||GB|5343|-280
Fredericia||DK|5557|975
Frolovo||RU|4977|4365
Meftah||DZ|3662|322
Borken||DE|5184|686
Sakhipur||BD|2432|9017
Machadinho d'Oeste||BR|-944|-6198
Gremda||TN|3479|1072
Naushahra Virkan||PK|3196|7397
Sirinhaém|Sirinhaem|BR|-859|-3512
Buchholz in der Nordheide||DE|5333|987
Samal||PH|1477|12054|Central Luzon
Tālcher|Talcher|IN|2095|8523
Minamiashigara||JP|3532|13911
Uruaçu|Uruacu|BR|-1452|-4914
Tumba||SE|5920|1783
Anyuan||CN|3488|10528
Mozdok||RU|4374|4465
Manurewa||NZ|-3702|17488
Ancud||CL|-4187|-7382
Turaif||SA|3167|3866
Thottada||IN|1184|7542
Kalliyoor||IN|843|7701
Sumter||US|3392|-8034
Arantāngi|Arantangi|IN|1017|7899
Vangaindrano||MG|-2335|4760
Annapolis||US|3898|-7649
Mboro||SN|1514|-1689
Shepetivka||UA|5018|2707
Zé Doca|Ze Doca|BR|-327|-4566
Kitob||UZ|3912|6689
Sinjai||ID|-512|12025
Oranienburg||DE|5275|1325
Hondomachi-hondo||JP|3246|13017
Quincy||US|3994|-9141|Illinois
Wilkes-Barre||US|4125|-7588
Edremit||TR|3960|2702
Swords||IE|5346|-622
Lodi||IT|4531|950
Kannabechō-yahiro|Kannabecho-yahiro|JP|3456|13342
Itoigawa||JP|3703|13785
Gönen|Goenen|TR|4010|2765
Pánuco|Panuco|MX|2205|-9818
Pariaguán|Pariaguan|VE|884|-6471
Eisenach||DE|5098|1032
Souma||DZ|3652|291
La Puente||US|3402|-11795
Carcar||PH|1011|12364
Sète|Sete|FR|4340|369
Kingswood||GB|5145|-251
Khūrmūj|Khurmuj|IR|2865|5138
Athiyannur||IN|839|7706
Ipiaú|Ipiau|BR|-1413|-3974
Kansanshi||ZM|-1210|2643
Tiel||NL|5189|543
Icchannūr|Icchannur|IN|1136|7578
Agano||JP|3784|13922
Ouled Moussa||DZ|3668|337
Yelizovo||RU|5319|15838
Xili||CN|2259|11395
Holyoke||US|4220|-7262
Patulul||GT|1442|-9116
Bolesławiec|Boleslawiec|PL|5126|1557
Itabaianinha||BR|-1127|-3779
Pirot||RS|4315|2259
Khawr Fakkān|Khawr Fakkan|AE|2533|5634
Ouesso||CG|161|1605
Sherman||US|3364|-9661
Sherghāti|Sherghati|IN|2456|8479
Bouznika||MA|3379|-716
Bhādra|Bhadra|IN|2910|7517
Anglet||FR|4349|-152
Savelugu||GH|962|-83
Sighetu Marmaţiei|Sighetu Marmatiei|RO|4793|2389
Rødovre|Rodovre|DK|5568|1245
Puteaux||FR|4888|224
Jhajha||IN|2477|8638
Cheorwon||KR|3821|12722
Katō|Kato|JP|3492|13503
Santa Rita do Sapucaí|Santa Rita do Sapucai|BR|-2225|-4570
Goose Creek||US|3298|-8003
Acacías|Acacias|CO|399|-7376
Ghātsīla|Ghatsila|IN|2259|8648
Carrizal||VE|1035|-6699
Pontian Besar||MY|151|10338
Luolong||CN|2881|10490
Río Blanco|Rio Blanco|MX|1883|-9716
Lorica||CO|924|-7581
Guimarães|Guimaraes|PT|4144|-830
Yirga Ch’efē|Yirga Ch'efe|ET|617|3820
Butha-Buthe||LS|-2877|2825
Dharmanagar||IN|2437|9217
Méhana|Mehana|NE|1439|113
Kayalpattinam||IN|857|7812
Remanso||BR|-962|-4208
Le Lamentin||MQ|1461|-6100
Nowgong||IN|2506|7944
Pinneberg||DE|5366|980
Oliveira||BR|-2070|-4483
Ōzu|Ozu|JP|3350|13255|Ehime
Sciacca||IT|3751|1308
Savanūr|Savanur|IN|1497|7534
Maplewood||US|4495|-9300|Minnesota
Bosconia||CO|997|-7389|Cesar Department
Nailā|Naila|IN|2202|8257
Ancaster||CA|4322|-7999
Streamwood||US|4203|-8818
Fitchburg||US|4258|-7180|Massachusetts
Nannambra||IN|1099|7591
Lordegān|Lordegan|IR|3151|5083
Corbeil-Essonnes||FR|4861|249
Mai Dịch|Mai Dich|VN|2103|10578
Gaurnadi||BD|2297|9022
Harderwijk||NL|5234|562
Cascina||IT|4368|1055
Antsohihy||MG|-1488|4799
Hilton Head Island||US|3219|-8074
Manapparai||IN|1061|7843
Boyampālaiyam|Boyampalaiyam|IN|1115|7735
Yabrūd|Yabrud|SY|3397|3666
Bedelē|Bedele|ET|846|3635
Kālia|Kalia|BD|2304|8963
Přerov|Prerov|CZ|4946|1745
Djenné|Djenne|ML|1391|-455
Mukdahan||TH|1655|10472
La Quinta||US|3366|-11631
Buzi||TW|2421|12057
Apsheronsk||RU|4446|3973
Kallakkurichchi||IN|1174|7896
Kulathummal||IN|851|7708
Ara-dong||KR|3347|12653
Crystal Lake||US|4224|-8832
Kanegusuku||JP|2620|12773
Rantepao||ID|-297|11990
Ettumānūr|Ettumanur|IN|967|7656
Ghātampur|Ghatampur|IN|2615|8017
Hagerstown||US|3964|-7772
Sihu||CN|3463|11797
San Gabriel||US|3410|-11811
Al Mijlad||SD|1103|2773
Channarāyapatna|Channarayapatna|IN|1291|7639
Akivīdu|Akividu|IN|1658|8138
Apia||WS|-1383|-17177
Garango||BF|1180|-55
Woodstock||CA|4313|-8075
Reuleuet||ID|522|9628
Alexandria||RO|4398|2533
Paris 06 Luxembourg||FR|4885|233
Bol'šoj Kamen'|Bol'soj Kamen'|RU|4311|13235
Pyu||MM|1848|9644
Alta Gracia||AR|-3165|-6443
Yambio||SS|457|2839
Kovvūr|Kovvur|IN|1702|8173
Jacarezinho||BR|-2316|-4997
Hickory||US|3573|-8134
Mutang||CN|1981|10935
Bentung||MY|353|10190
Beverly Cove||US|4255|-7085
Almenara||BR|-1618|-4069
Vellakkovil||IN|1095|7771
Pat Heung||HK|2245|11409
Buritis||BR|-1021|-6383|Rondônia
Winter Garden||US|2857|-8159
Carol Stream||US|4191|-8813
Nowa Sól|Nowa Sol|PL|5180|1572
Bougadoum||MR|1587|-737
Kirambo||RW|-232|2914
Inhambupe||BR|-1178|-3835
Sabalgarh||IN|2625|7741
Bhālki|Bhalki|IN|1804|7721
Shiwan||CN|2175|10920|Guangxi
Molina||CL|-3511|-7128
Ngaoundal||CM|650|1327
Yuntai||CN|3014|10720
Pirna||DE|5096|1394
Kayan||MM|1691|9656
Haugesund||NO|5941|527
Aurich||DE|5347|748
Kāttipparutti|Kattipparutti|IN|1087|7605
Tarawa||KI|133|17298
Talas||KG|4252|7224
Mirny||RU|6254|11396
Shamakhi||AZ|4063|4864
Ampana||ID|-87|12158
Murtajāpur|Murtajapur|IN|2073|7737
Peringathur||IN|1171|7559
Autazes||BR|-358|-5913
Bébédja|Bebedja|TD|868|1657
Solan||IN|3091|7711
Pereslavl’-Zalesskiy|Pereslavl'-Zalesskiy|RU|5674|3886
Durazno||UY|-3338|-5652
Mamatid||PH|1423|12116
Anfu||CN|2936|10547|Chongqing
Arawa||PG|-623|15557
Rouached||DZ|3646|604
Warren||US|4124|-8082|Ohio
Ampanihy||MG|-2469|4475
Saḩāb|Sahab|JO|3187|3600
Marcianise||IT|4103|1430
Nādāpuram|Nadapuram|IN|1168|7565
Pärnu|Paernu|EE|5839|2450
Mingguang||CN|2549|9854|Yunnan
Santa Rosalía de Camargo|Santa Rosalia de Camargo|MX|2768|-10517
Gursahāiganj|Gursahaiganj|IN|2712|7973
Nürtingen|Nurtingen|DE|4863|934
Kirchheim unter Teck||DE|4865|945
Bilychi||UA|5047|3035
Tosno||RU|5954|3088
Maihar||IN|2427|8076
Marlboro||US|4032|-7425
Soe||ID|-986|12428
San Javier||CL|-3560|-7173
Nanshu||CN|3702|12034
Puerto Real||ES|3653|-619
Salinas||BR|-1617|-4229
Juwana||ID|-672|11115
Ban Na||TH|1702|9973
Capacho Nuevo||VE|782|-7231
Rāvar|Ravar|IR|3127|5681
Aldershot||GB|5125|-76
Bantvāl|Bantval|IN|1289|7503
Ndop||CM|599|1044
Dohazāri|Dohazari|BD|2216|9207
Had Soualem||MA|3342|-785
Åsane|Asane|NO|6047|532
Dongyang||CN|2983|10645|Chongqing
Cifuentes||CU|2265|-8005
Gourcy||BF|1321|-236
Plasencia||ES|4003|-609
Pallipalayam||IN|1137|7776
Héliopolis|Heliopolis|DZ|3650|744
Cihuatlán|Cihuatlan|MX|1924|-10457
Tucumã|Tucuma|BR|-675|-5116|Pará
Gramado||BR|-2938|-5087
Vargem Grande do Sul||BR|-2183|-4689
Guarda||PT|4054|-727
Mapusa||IN|1559|7381
Vernon||CA|5027|-11927
Balzar||EC|-137|-7991
Luga||RU|5874|2985
Tāki|Taki|IN|2259|8893
Akalkot||IN|1753|7621
Chiredzi||ZW|-2105|3167
Maştağa|Mastaga|AZ|4053|5001
Nyaungdon||MM|1704|9564
Kasumigaura||JP|3615|14025
Kashira||RU|5485|3818
Khairpur||PK|2806|6970
Teaneck||US|4090|-7402
São Paulo de Olivença|Sao Paulo de Olivenca|BR|-338|-6887
Nibong Tebal||MY|517|10048
Pénjamo|Penjamo|MX|2043|-10172
San Juan del Cesar||CO|1077|-7300
Daxing||CN|2956|10616|Chongqing
Maner||IN|2565|8487
Zugdidi||GE|4251|4187
Calexico||US|3268|-11550
Mālūr|Malur|IN|1300|7794
Sasayama||JP|3507|13522
Świdnik|Swidnik|PL|5122|2270
Blanes||ES|4167|279
Corfu||GR|3962|1992
Korkino||RU|5489|6139
Curitibanos||BR|-2728|-5058
Bakhri||IN|2560|8626
Kópavogur|Kopavogur|IS|6411|-2191
Mayyanād|Mayyanad|IN|884|7665
Túquerres|Tuquerres|CO|109|-7762
Mappilaiurani||IN|884|7814
Mahanoro||MG|-1990|4880
Kidal||ML|1844|141
Villa Altagracia||DO|1867|-7017
Florence||US|3480|-8768|Alabama
Raub||MY|379|10186
San Pedro Sacatepéquez|San Pedro Sacatepequez|GT|1497|-9176
Ţubarjal|Tubarjal|SA|3050|3822
Melur||IN|1003|7834
Huejutla de Reyes||MX|2114|-9842
Tatsunochō-tominaga|Tatsunocho-tominaga|JP|3486|13455
Káto Lakatámeia|Kato Lakatameia|CY|3512|3333
Charlottenlund||DK|5575|1257
Ballerup||DK|5573|1236
Bloxwich||GB|5262|-200
Pekan Bahapal||ID|311|9917
Hāsimāra|Hasimara|IN|2675|8935
Sathupalli||IN|1725|8087
Nowshahr||IR|3665|5150
Lisakovsk||KZ|5254|6250
Imzouren||MA|3515|-385
Bukit Gambir||MY|221|10265
Bangsar||MY|313|10167
Bandar Tun Hussein Onn||MY|305|10176
Taman Sri Sinar||MY|319|10165
Chari̇̄koṭ|Charikot|NP|2767|8605
Choa Saidan Shah||PK|3272|7299
Chak||PK|2786|6883
Yagry||RU|6459|3981
Langepas||RU|6125|7521
Njala||SL|823|-1202
Namanyere||TZ|-752|3105
Mlowo||TZ|-900|3298
Mapinga||TZ|-660|3907
Geiro||TZ|-615|3687
Dumila||TZ|-638|3734
Uchqŭrghon Shahri|Uchqurghon Shahri|UZ|4111|7208
Güiria|Gueiria|VE|1058|-6230
Istok||XK|4278|2049
Gangtou||CN|3432|11821
Kagano||RW|-234|2909
Granadilla de Abona||ES|2812|-1658
Shwenatha||MM|1699|9616
Pūranpur|Puranpur|IN|2851|8015
Sama||ES|4330|-568
Shakopee||US|4480|-9353
Trenque Lauquen||AR|-3597|-6273
Chrzanów|Chrzanow|PL|5014|1940
Pojuca||BR|-1243|-3833
Aklūj|Akluj|IN|1789|7502
San Andrés Cholula|San Andres Cholula|MX|1905|-9830
Chascomús|Chascomus|AR|-3558|-5801
Massakory||TD|1300|1573
Segovia||CO|708|-7470
Tighenif||DZ|3542|33
Kyaukme||MM|2254|9703
Bānsi|Bansi|IN|2718|8293
Cantù|Cantu|IT|4574|913
Đan Phượng|GJan Phuong|VN|2109|10566
Zhaojia||CN|3108|10841
Shuanghuai||CN|3018|10656
Kampong Pangkal Kalong||MY|592|10222
Billerica||US|4256|-7127
Norwich||US|4152|-7208
Mingshan||CN|2988|10770
Ofaqim||IL|3131|3462
Écija|Ecija|ES|3754|-508
Kord Kūy|Kord Kuy|IR|3679|5411
Uray||RU|6013|6479
Bīlāspur|Bilaspur|IN|2889|7927|Uttar Pradesh
Vadavalli||IN|1102|7690
Minawa||JP|3552|13932
Chenshi||CN|2931|10599
Colniza||BR|-941|-5902
Thakurdwara||IN|2919|7886
Kīsh|Kish|IR|2656|5402
Boa Esperança|Boa Esperanca|BR|-2109|-4557
Alexeyevka||RU|5063|3869
Garges-lès-Gonesse|Garges-les-Gonesse|FR|4897|240
Vic||ES|4193|225
Zvolen||SK|4857|1915
Sŭngho 1-tong|Sungho 1-tong|KP|3899|12598
Roanne||FR|4604|407
Rajapolah||ID|-722|10819
Amherst||US|4237|-7252|Massachusetts
Hückelhoven|Hueckelhoven|DE|5106|623
Duncanville||US|3265|-9691
New Berlin||US|4298|-8811
Marlborough||US|4235|-7155
Espírito Santo do Pinhal|Espirito Santo do Pinhal|BR|-2220|-4675
Oakley||US|3800|-12171
Xicotepec de Juárez|Xicotepec de Juarez|MX|2028|-9796
Villamontes||BO|-2126|-6347
Corozal||CO|932|-7529
Amudālavalasa|Amudalavalasa|IN|1841|8390
Vyāra|Vyara|IN|2111|7339
Sanjiang||CN|2894|10671
Shu||KZ|4361|7376
Santa Maria da Vitória|Santa Maria da Vitoria|BR|-1339|-4420
Umi||JP|3357|13051
Chenghai||CN|2646|10068
Lancaster||US|3971|-8260|Ohio
Fondi||IT|4136|1343
Kristianstad||SE|5603|1415
Huaquillas||EC|-348|-8023
Hwange||ZW|-1836|2650
Beni Saf||DZ|3530|-138
North Shields||GB|5502|-145
Taal||PH|1388|12092
El Hadjira||DZ|3261|551
Bhavāni|Bhavani|IN|1145|7768
Knurów|Knurow|PL|5022|1865
Dachau||DE|4826|1143
Baojia||CN|2944|10831
Rozzano||IT|4538|916
Halberstadt||DE|5190|1106
Svetlograd||RU|4533|4286
Shepherds Bush||GB|5150|-22
Romeoville||US|4165|-8809
Samālkha|Samalkha|IN|2924|7701
Paraíso|Paraiso|CR|984|-8387
Montclair||US|4083|-7421|New Jersey
Jaen||PH|1533|12092
Savigny-sur-Orge||FR|4868|235
Qal‘at Şāliḩ|Qal'at Salih|IQ|3153|4729
Morohongō|Morohongo|JP|3594|13930
Liji||CN|3377|11778
Sanok||PL|4956|2221
Gorod Shebekino||RU|5042|3692
Çatalca|Catalca|TR|4114|2846
Maarssen||NL|5214|504
Djapadji||CI|529|-682
Porsa||IN|2667|7837
Kadungalūr|Kadungalur|IN|1009|7632
Meridian||US|3236|-8870|Mississippi
Puyallup||US|4719|-12229
Camiling||PH|1569|12041
Duaca||VE|1029|-6916
Shichuan||CN|2977|10682
Dakoro||NE|1451|676
Huixian Chengguanzhen||CN|3377|10608
Hinigaran||PH|1027|12285
Kétou|Ketou|BJ|736|260
Capelinha||BR|-1769|-4252
Bang Lamung||TH|1305|10093
Mangalia||RO|4382|2858
Despatch||ZA|-3380|2546
Ambatofinandrahana||MG|-2055|4680
Zacatecoluca||SV|1351|-8887
Afşin|Afsin|TR|3825|3691
Tamba-Sasayama||JP|3507|13522
Umán|Uman|MX|2088|-8975
Custódia|Custodia|BR|-809|-3764
Bera||BD|2408|8963
Robit||ET|999|3990|Amhara
Lumut||MY|423|10063
Uzumlu||TR|3971|3970
Dimona||IL|3107|3503
Metlili Chaamba||DZ|3227|363
Kālappatti|Kalappatti|IN|1108|7704
Anandpur||IN|2121|8612|Odisha
Kehl||DE|4857|782
Senekal||ZA|-2832|2762
Chaklāsi|Chaklasi|IN|2265|7294
Nalayh||MN|4777|10728
Myrhorod||UA|4996|3361
Benoa||ID|-875|11522
Afuá|Afua|BR|-16|-5039
Nuevo San Carlos||GT|1459|-9169
Rādhanpur|Radhanpur|IN|2383|7160
Neumarkt in der Oberpfalz||DE|4928|1146
Murshidābād|Murshidabad|IN|2418|8827
Woburn||US|4248|-7115
Riacho Fundo||BR|-1588|-4802
Mettmann||DE|5125|698
San Clemente||CL|-3554|-7149
Manakunnam||IN|989|7637
Vyatskiye Polyany||RU|5623|5106
Bhachāu|Bhachau|IN|2330|7034
Boldumsaz||TM|4213|5967
Jalālābād|Jalalabad|IN|3061|7426|Punjab
Araquari||BR|-2637|-4872
Löhne|Loehne|DE|5219|869
Bremerton||US|4757|-12263
Livry-Gargan||FR|4892|254
Épinal|Epinal|FR|4818|645
Farīmān|Fariman|IR|3571|5985
Kurinjippādi|Kurinjippadi|IN|1155|7959
Leslie||ZA|-2637|2892
São Gonçalo dos Campos|Sao Goncalo dos Campos|BR|-1243|-3895
Karasu Mahallesi||TR|4107|3079
Presidente Epitácio|Presidente Epitacio|BR|-2176|-5212
Tarutung||ID|201|9897
Itápolis|Itapolis|BR|-2160|-4881
Sabaneta||VE|875|-6993
Kamp-Lintfort||DE|5150|655
Hallandale Beach||US|2598|-8015
Dilbeek||BE|5085|426
Büzmeýin|Buezmeyin|TM|3805|5820
Óc Eo|Oc Eo|VN|1024|10516
Tavda||RU|5804|6527
Clovis||US|3440|-10321|New Mexico
Hamanoichi||JP|3172|13073
Mibu||JP|3642|13980
Weslaco||US|2616|-9799
San Fernando de Henares||ES|4042|-353
Cape Girardeau||US|3731|-8952
Líbano|Libano|CO|492|-7506
Umm Ghuwaylīnah|Umm Ghuwaylinah|QA|2559|5115
Bullhead City||US|3515|-11457
Tây Tựu|Tay Tuu|VN|2107|10573
Andilamena||MG|-1701|4857
Mehendiganj||BD|2282|9053
Ermesinde||PT|4122|-855
Lương Bằng|Luong Bang|VN|2074|10606
Téra|Tera|NE|1401|75
Yesan||KR|3668|12684
Wiradesa||ID|-689|10962
North Fort Myers||US|2667|-8188
Mörön|Moeroen|MN|4963|10016
Dover||US|3916|-7552|Delaware
Wenquan||CN|3136|10852|Chongqing
Nejo||ET|950|3550
Asaita||ET|1157|4144
Chelsea||US|4239|-7103
San Pascual||PH|1381|12102
Grove City||US|3988|-8309
Bor||RS|4407|2210
Bowmanville||CA|4392|-7868
Keat Hong Village||SG|138|10374
Changyŏn|Changyon|KP|3825|12510
Fatick||SN|1433|-1641
San Martín|San Martin|SV|1378|-8892
Guáimaro|Guaimaro|CU|2105|-7735
Saint-Ouen||FR|4891|233
Gondola||MZ|-1909|3365
Sedam||IN|1718|7729
Zhuyuan||CN|3130|10926
José de Freitas|Jose de Freitas|BR|-476|-4258
Chhāgalnāiya|Chhagalnaiya|BD|2302|9151
Kuala Kangsar||MY|477|10093
Vādāsinor|Vadasinor|IN|2296|7334
Roi Et||TH|1606|10365
Amambai||BR|-2310|-5523
Mentiri||BN|497|11502
Phú Thương|Phu Thuong|VN|2109|10581
Kirov||RU|5407|3430|Kaluga Oblast
Bodrum||TR|3704|2743
Rosário do Sul|Rosario do Sul|BR|-3026|-5491
Jisr ash Shughūr|Jisr ash Shughur|SY|3581|3632
Xilinji||CN|5299|12324
Princeton||US|2554|-8041|Florida
Kampli||IN|1541|7660
Kāro|Karo|IN|2379|8598
Cacuso||AO|-942|1575
Sipitang||MY|508|11555
Tetu||KE|-43|3692
Bom Jardim||BR|-780|-3559|Pernambuco
Cegléd|Cegled|HU|4717|1980
Tirkadavūr|Tirkadavur|IN|892|7659
Pantubig||PH|1497|12095
El Abiodh Sidi Cheikh||DZ|3289|55
Freital||DE|5100|1365
Jogbani||IN|2640|8727
Guaíra|Guaira|BR|-2032|-4831|São Paulo
Mangbang||CN|2493|9867
Wichian Buri||TH|1566|10111
Soanierana Ivongo||MG|-1692|4958
Hitachiomiya||JP|3656|14040
Miranda de Ebro||ES|4269|-295
Essex||US|3931|-7647
Rio Negrinho||BR|-2625|-4952
Mantua||IT|4516|1080
Atlantic City||US|3936|-7442
Pacifica||US|3761|-12249
Rezé|Reze|FR|4719|-157
San José del Castillo|San Jose del Castillo|MX|2051|-10324
Mūkondapalli|Mukondapalli|IN|1275|7780
Talipapa||PH|1469|12103
Baishikante||CN|3846|7748
Vyazniki||RU|5624|4215
Germantown||US|3509|-8981|Tennessee
Sirohi||IN|2489|7285
Ōkawa|Okawa|JP|3321|13038
Podilsk||UA|4775|2953
Pinamar||AR|-3711|-5687
Chhātak|Chhatak|BD|2504|9167
Aroor||IN|987|7630
Gümüşhane|Guemueshane|TR|4046|3947
Bonito||BR|-847|-3573|Pernambuco
Hasaki||JP|3573|14083
Los Reyes de Salgado||MX|1959|-10247
T’īs Isat|T'is Isat|ET|1148|3758
Saña|Sana|PE|-692|-7958
Yuzhnoural’sk|Yuzhnoural'sk|RU|5445|6126
Northglenn||US|3989|-10499
Heemskerk||NL|5251|467
Sultan sa Barongis||PH|680|12464
Ocozocoautla de Espinosa||MX|1676|-9337
Teotônio Vilela|Teotonio Vilela|BR|-991|-3636
Visconde do Rio Branco||BR|-2101|-4284
Yalvaç|Yalvac|TR|3830|3118
Caibarién|Caibarien|CU|2252|-7947
Othukkungal||IN|1103|7603
Ghosī|Ghosi|IN|2611|8354
Muravlenko||RU|6379|7452
Siegburg||DE|5080|721
Manggar||ID|-288|10827
Nguruka||TZ|-511|3104
Whampoa||HK|2231|11419
Sumerpur||IN|2515|7308
Iwase||JP|3635|14010
Bizen||JP|3479|13424
Coram||US|4087|-7300
Soria||ES|4176|-247
El Meghaïer|El Meghaier|DZ|3395|592
Möng Yawng|Moeng Yawng|MM|2118|10036
Pehowa||IN|2998|7658
Lalibela||ET|1203|3905
Yew Tee||SG|140|10375
Zaïo|Zaio|MA|3494|-273
Kārakkād|Karakkad|IN|1059|7604
Higashimatsushima||JP|3841|14118
Wausau||US|4496|-8963
Sremska Mitrovica||RS|4498|1961
Nūrpur|Nurpur|IN|2915|7841
Sakuragawa||JP|3625|14012
Vichuga||RU|5721|4193
Rieti||IT|4240|1286
Bāniyās|Baniyas|SY|3518|3595
Āstārā|Astara|IR|3843|4887
Es Senia||DZ|3565|-62
Montigny-le-Bretonneux||FR|4877|203
Boucherville||CA|4559|-7344
Tulsi̇̄pur|Tulsipur|NP|2813|8230
Jinzhongzi||CN|3633|11926
Araioses||BR|-289|-4190
Venray||NL|5152|598
Talata Mafara||NG|1257|606
Revelganj||IN|2579|8464
Al Manqaf||KW|2910|4813
Izobil’nyy|Izobil'nyy|RU|4537|4171
Metlaoui||TN|3432|840
Hurst||US|3282|-9717
Batley||GB|5370|-163
Kamar Mushani||PK|3284|7136
Kaseda-shirakame||JP|3142|13032
Ibusuki||JP|3123|13065
Bandar Country Homes||MY|333|10153
Cleethorpes||GB|5356|-3
Betamcherla||IN|1545|7815
Belpahar||IN|2182|8385
Maintal||DE|5015|883
Sidi Khaled||DZ|3439|499
Minakuchichō-matoba|Minakuchicho-matoba|JP|3497|13617
Spruce Grove||CA|5353|-11392
Paracuru||BR|-341|-3903
Esperanza||MX|2758|-10993
Brčko|Brcko|BA|4487|1882
Tambopata||PE|-1267|-6936
Shili||CN|3395|10529
Noisy-le-Sec||FR|4889|246
Melun||FR|4855|265
Chīka|Chika|IN|3005|7634
Wodonga||AU|-3612|14689
Paravūr Tekkumbhāgam|Paravur Tekkumbhagam|IN|879|7667
Khao Saming||TH|1235|10243
Letpandan||MM|1779|9575
São Raimundo Nonato|Sao Raimundo Nonato|BR|-902|-4270
Pomigliano d'Arco||IT|4091|1438
Igualada||ES|4158|162
Brumadinho||BR|-2014|-4420
Khwaeng Bang Khae||TH|1369|10040
St. Thomas||CA|4277|-8118
Rauma||FI|6113|2151
Menzel Temime||TN|3678|1099
Bagneux||FR|4880|231
Majenang||ID|-730|10876
Balu||CN|3419|11791
Doctor Juan Eulogio Estigarribia||PY|-2537|-5570
Ilopango||SV|1370|-8911
Políchni|Polichni|GR|4067|2295
Tuvāgudi|Tuvagudi|IN|1075|7882
Marataizes||BR|-2104|-4082
Yasugichō|Yasugicho|JP|3542|13324
Dwārka|Dwarka|IN|2224|6897
Stanton||US|3380|-11799
Aţ Ţārif|At Tarif|EG|2574|3264
Aksay||RU|4726|3987
Kampung Setia||MY|324|10153
Renyi||CN|2951|10548
New Badah||PK|2734|6803
Gongping||CN|3113|10920
Ikongo||MG|-2188|4743
Kotamangalam||IN|1006|7663
Ilmenau||DE|5068|1092
Kātpādi|Katpadi|IN|1297|7915
Aliamanu / Salt Lakes / Foster Village||US|2136|-15792
São Mateus do Maranhão|Sao Mateus do Maranhao|BR|-404|-4448
Rangat||IN|1251|9292
Ngororero||RW|-186|2963
Mikołów|Mikolow|PL|5017|1890
Backnang||DE|4895|944
Sagauli||IN|2676|8474
Skelmersdale||GB|5355|-277
Rāhuri|Rahuri|IN|1939|7465
Charlottetown||CA|4623|-6313
Saint-Joseph||RE|-2138|5562
Ōmagari|Omagari|JP|3945|14048
Chinsali||ZM|-1054|3208
Lancaster||US|3259|-9676|Texas
Friendswood||US|2953|-9520
Kavadarci||MK|4143|2201
Bragado||AR|-3512|-6049
Chojnice||PL|5370|1756
Langen||DE|4999|867|Hesse
Nyköping|Nykoeping|SE|5875|1701
Żary|Zary|PL|5164|1514
Caeté|Caete|BR|-1988|-4367
Yoshinogawa||JP|3404|13429
Buaran||ID|-705|10955
Beypazarı|Beypazari|TR|4017|3192
Massy||FR|4873|228
Errenteria||ES|4331|-190
Hlegu||MM|1710|9622
Hoogeveen||NL|5272|648
Aweil||SS|876|2739
Gummi||NG|1214|512
Sanāwad|Sanawad|IN|2217|7607
São Francisco do Conde|Sao Francisco do Conde|BR|-1263|-3868
Fleet||GB|5128|-83
Ouro Branco||BR|-2052|-4369
Nizhneudinsk||RU|5491|9903
Haguenau||FR|4882|779
Kondapalle||IN|1662|8054
Leningradskaya||RU|4632|3939
Gainesville||US|3430|-8382|Georgia
São João da Barra|Sao Joao da Barra|BR|-2164|-4105
Montrouge||FR|4882|231
Warendorf||DE|5195|799
The Acreage||US|2679|-8027
Nālchiti|Nalchiti|BD|2264|9027
Wichit||TH|789|9839
Sankt Ingbert||DE|4928|712
Taibao||TW|2346|12033
Montclair||US|3408|-11769|California
Cumanayagua||CU|2215|-8020
Safed||IL|3296|3550
Hưng Mỹ|Hung My|VN|890|10498
Pīrmām|Pirmam|IQ|3639|4420
Yako||BF|1296|-226
Abingdon||GB|5167|-128
Nishiwaki||JP|3498|13497
Barendrecht||NL|5186|453
Vetapālem|Vetapalem|IN|1579|8031
Rincón de la Victoria|Rincon de la Victoria|ES|3672|-428
Minas||UY|-3438|-5524
Klebang Besar||MY|222|10220
Papaya||PH|1532|12084
Sangariā|Sangaria|IN|2980|7447|Rajasthan
Kailua||US|2140|-15774
Marcq-en-Barœul|Marcq-en-Baroeul|FR|5067|308
Rock Island||US|4151|-9058
Aourir||MA|3049|-964
San Antonio||PH|1495|12009|Central Luzon
Kuroishi||JP|4065|14058
Jalesar||IN|2747|7830
Kampung Baharu Nilai||MY|280|10180
Krian||ID|-741|11258
Nattakam||IN|955|7651
Melchor Ocampo||MX|1971|-9914
Geraldton||AU|-2878|11461
Vitrolles||FR|4346|525
Binalbagan||PH|1019|12286
Whitney||US|3610|-11504
São João Batista|Sao Joao Batista|BR|-2728|-4885|Santa Catarina
Ettlingen||DE|4894|841
Draguignan||FR|4354|646
Altenburg||DE|5099|1244
Bailin||CN|2874|10646
Pivdennoukrainsk||UA|4783|3118
Schwabach||DE|4933|1102
Oviedo||US|2867|-8121
Paliā Kalān|Palia Kalan|IN|2843|8058
Santo Ovídio|Santo Ovidio|PT|4111|-860
Phrae||TH|1815|10014
Kerava||FI|6040|2510
El Hajeb||MA|3369|-537
Millerovo||RU|4893|4040
Râmnicu Sărat|Ramnicu Sarat|RO|4538|2705
Cauquenes||CL|-3597|-7232
Carpentersville||US|4212|-8826
Bayāna|Bayana|IN|2691|7729
Szczecinek||PL|5371|1670
Lake Oswego||US|4542|-12267
Santa Helena de Goiás|Santa Helena de Goias|BR|-1781|-5060
Tallbīsah|Tallbisah|SY|3484|3673
Rājula|Rajula|IN|2104|7144
Tank||PK|3222|7038
Portimão|Portimao|PT|3714|-854
Sharm el-Sheikh||EG|2792|3433
Daik-u||MM|1780|9667
Ingeniero Pablo Nogués|Ingeniero Pablo Nogues|AR|-3448|-5871
Voghera||IT|4499|901
Muskogee||US|3575|-9537
Mirriah||NE|1371|915
Bodh Gaya||IN|2470|8499
Miyoshidai||JP|3583|13954
Burjassot||ES|3951|-41
Kandalaksha||RU|6715|3241
Wonopringgo||ID|-698|10962
Keru||IN|2619|7304
Vilafranca del Penedès|Vilafranca del Penedes|ES|4135|170
Dalnegorsk||RU|4456|13562
Jiachuan||CN|3221|10621
Hobbs||US|3270|-10314
Kalmar||SE|5666|1636
Choi Wan||HK|2233|11421
Muskegon||US|4323|-8625
Shinshicho||ET|721|3778
Hetoudian||CN|3702|12057
Caltagirone||IT|3724|1452
El Cerrito||CO|369|-7631
Xihu||CN|2910|10640|Chongqing
Kollancode||IN|829|7711
Westerville||US|4013|-8293
Furmanov||RU|5725|4111
Tunuyán|Tunuyan|AR|-3358|-6902
Fribourg||CH|4680|715
Glenrothes||GB|5620|-317
Kilakarai||IN|923|7879
Bougara||DZ|3654|308
Ripollet||ES|4150|216
Anxiang||CN|3838|11454
Little Elm||US|3316|-9694
Nijkerk||NL|5222|549
Kumhāri|Kumhari|IN|2127|8152
Saarlouis||DE|4931|675
Hanover Park||US|4200|-8815
Itaitinga||BR|-397|-3853
Novo Horizonte||BR|-2147|-4922
Orlândia|Orlandia|BR|-2072|-4789
Chikodi||IN|1643|7459
Oqtosh||UZ|3992|6593
Romny||UA|5074|3350
Køge|Koge|DK|5546|1218
Hillsborough||US|4051|-7467
Pweto||CD|-847|2890
Khairtal||IN|2780|7664
Iturama||BR|-1973|-5020
Sinjār|Sinjar|IQ|3632|4188
Padang Rengas||MY|477|10085
Akbou||DZ|3646|453
Channelview||US|2978|-9511
Panama City||US|3016|-8566
El-Tor||EG|2824|3362
Pathanāmthitta|Pathanamthitta|IN|927|7678
Tandlianwala||PK|3103|7313
Ciampino||IT|4180|1260
Murata||JP|3812|14072
Zwedru||LR|607|-814
Sochaczew||PL|5223|2024
Lens||FR|5043|283
Maibara||JP|3532|13628
Brzeg||PL|5086|1747
São Pedro|Sao Pedro|BR|-2255|-4791|São Paulo
Sīdī Barānī|Sidi Barani|EG|3161|2593
Condado||CU|2188|-7984
San Vicente||AR|-2662|-5413|Misiones
Chōrōd|Chorod|IN|1163|7559
Ban Sang||TH|1400|10122
Barrancas||CO|1096|-7279
Florence||US|3420|-7976|South Carolina
Bassano del Grappa||IT|4577|1173
Nandigāma|Nandigama|IN|1677|8029
Indi||IN|1718|7595
Chak Azam Sahu||PK|3075|7303
Waipahu||US|2139|-15801
Shawinigan||CA|4657|-7275
Harbel||LR|625|-1036
Kondli||IN|2861|7733
Xinxing||CN|3605|11954|Shandong
Lyantor||RU|6162|7216
Wake Forest||US|3598|-7851
Kampung Alor Mengkudu||MY|609|10039
Ma‘ale Adummim|Ma'ale Adummim|PS|3178|3530
Buxtehude||DE|5347|969
Al Bīrah|Al Birah|PS|3191|3522
Rio Brilhante||BR|-2180|-5455
Huber Heights||US|3984|-8412
Tinaco||VE|970|-6843
Canvey Island||GB|5152|58
Ventanas||EC|-144|-7946
Ahaus||DE|5208|701
Zhancheng||CN|3418|11776
Savalou||BJ|793|198
Bherāmāra|Bheramara|BD|2402|8899
Surbiton||GB|5139|-30
Nueva Rosita||MX|2794|-10122
Nildoh||IN|2111|7899
Sento Sé|Sento Se|BR|-975|-4189
Kadiolo||ML|1055|-577
Miaozi||CN|3664|11823
Kabnur||IN|1670|7444
Haltern am See||DE|5174|718
Martinez||US|3802|-12213|California
Gagny||FR|4888|253
East Meadow||US|4071|-7356
Malavalli||IN|1239|7706
Bradford||CA|4412|-7957
Plettenberg Bay||ZA|-3405|2337
Tepotzotlán|Tepotzotlan|MX|1971|-9922
Thới Bình|Thoi Binh|VN|936|10510
Weixinghu||CN|2924|10588
Mühlhausen|Muehlhausen|DE|5121|1045
Hegeng||CN|2914|10587
Fate||CN|4448|12650
Canaã dos Carajás|Canaa dos Carajas|BR|-652|-4985
Rengo||CL|-3441|-7086
Gisborne||NZ|-3865|17800
Saronno||IT|4563|904
Khlong Yai||TH|1178|10289
Newala Kisimani||TZ|-1095|3928
Entre Rios||BR|-1194|-3808
Kamiiso||JP|4182|14064
Limbang||MY|475|11501
Madīnat ‘Īsá|Madinat 'Isa|BH|2617|5055
Hanover||US|3919|-7672|Maryland
Burhaniye||TR|3950|2697
Wheeling||US|4214|-8793|Illinois
Apache Junction||US|3342|-11155
Sūlūru|Suluru|IN|1370|8002
Thanatpin||MM|1729|9658
Celje||SI|4623|1526
Whitley Bay||GB|5504|-145
Pleasant Grove||US|4036|-11174
Songwŏn|Songwon|KP|4038|12588
Songwŏn-ŭp|Songwon-up|KP|4037|12631
General Güemes|General Gueemes|AR|-2467|-6505
Mabote||LS|-2928|2752
Kāman|Kaman|IN|2766|7727
Dej||RO|4715|2387
Nova Olinda do Norte||BR|-389|-5910
Brookfield||US|4306|-8811|Wisconsin
Masamba||ID|-255|12033
Dimitrovgrad||BG|4205|2560
Saint-Chamond||FR|4548|451
Chetwayi||IN|1053|7605
Dār as Salām|Dar as Salam|EG|2628|3206
Hitoyoshi||JP|3222|13075
Nongthymmai||IN|2556|9191
Lasoano||ET|626|4539
Greenford||GB|5153|-36
Kennedy Town||HK|2228|11413
Shahbazpur||IN|2631|8729
Voorburg||NL|5207|436
Columbia Heights||US|3893|-7703|District of Columbia
Abū Qīr|Abu Qir|EG|3131|3006
Dhī as Sufāl|Dhi as Sufal|YE|1383|4411
Delaware||US|4030|-8307
Wādi|Wadi|IN|1705|7699
Phultala||BD|2272|8951
Las Guacamayas||MX|1802|-10221
Longshan||CN|3503|10608|Gansu
Ulianópolis|Ulianopolis|BR|-374|-4749
’Aïn Azel|'Ain Azel|DZ|3582|551
Tirupati NMA||IN|1363|7949
Kranj||SI|4624|1436
Roy||US|4116|-11203
Valley Stream||US|4066|-7371
‘Izbat al Burj|'Izbat al Burj|EG|3151|3184
San José de los Cerrillos|San Jose de los Cerrillos|AR|-2490|-6548
Rolim de Moura do Guaporé|Rolim de Moura do Guapore|BR|-1308|-6228
Gauribidanur||IN|1361|7752
Tāsgaon|Tasgaon|IN|1704|7460
La Chaux-de-Fonds||CH|4710|683
Umm Hājar|Umm Hajar|TD|1330|1970
Spanish Fork||US|4011|-11165
Weißenfels|Weissenfels|DE|5120|1197
Agar||IN|2371|7602
Stirling||GB|5612|-394
Volodymyr-Volynskyi||UA|5085|2432
Rajakilpakkam||IN|1292|8017
Rusape||ZW|-1853|3213
Andkhoy||AF|3695|6512
Steyr||AT|4804|1442
Keizer||US|4499|-12303
Dukuria||BD|2371|9037
Pedro II||BR|-442|-4146
Guayacanes||DO|1842|-6946
Karatau||KZ|4318|7046
Woodlawn||US|3932|-7673|Maryland
Lepaera||HN|1478|-8859
Gharonda Neemka Bangar||IN|2862|7729
Yŏnsa-ŭp|Yonsa-up|KP|4191|12901
Heist-op-den-Berg||BE|5108|473
Arnold||GB|5300|-113
Dibai||IN|2821|7826
Lima||US|4074|-8411
Chiúre|Chiure|MZ|-1338|3978
Namlea||ID|-326|12709
Spartanburg||US|3495|-8193
Santa Rosa de Osos||CO|665|-7546
Vavatenina||MG|-1747|4920
Sint-Truiden||BE|5082|519
Madaoua||NE|1407|596
Robertsganj||IN|2469|8307
Pen||IN|1874|7310
Jasło|Jaslo|PL|4975|2147
Tarikere||IN|1371|7581
Maudaha||IN|2568|8011
Mateus Leme||BR|-1999|-4443
Changshouhu||CN|2991|10724
Santaluz||BR|-1126|-3937
Bron||FR|4574|491
Caraballeda||VE|1061|-6685
Al Bayda||YE|1399|4557
Lubao||CD|-539|2575
Sathyamangalam||IN|1151|7724
Gharaunda||IN|2954|7697
Beckum||DE|5176|804
Hermitage||US|3620|-8662|Tennessee
Pentecoste||BR|-379|-3927
Avezzano||IT|4203|1343
Baniachang||BD|2452|9136
Cheyyar||IN|1266|7954
Saray||AZ|4053|4972
Uchaly||RU|5436|5944
Loralai||PK|3037|6860
Ohangaron||UZ|4091|6964
Otan Ayegbaju||NG|795|479
Patía|Patia|CO|207|-7705
Sonepur||IN|2570|8517|Bihar
Tayshet||RU|5593|9799
Niwai||IN|2636|7592
Park Ridge||US|4201|-8784
Gogri Jamālpur|Gogri Jamalpur|IN|2541|8666
Hofheim am Taunus||DE|5009|845
Mango||TG|1036|47
San Antonio de Padua||AR|-3466|-5870
Haedo||AR|-3464|-5859
Puerto Píritu|Puerto Piritu|VE|1006|-6504
Olkusz||PL|5028|1957
Saint-Raphaël|Saint-Raphael|HT|1944|-7220
Bilāsipāra|Bilasipara|IN|2623|9023
Monopoli||IT|4095|1730
Mombaça|Mombaca|BR|-574|-3963
Ontinyent||ES|3882|-61
Uglich||RU|5752|3832
Vakfıkebir|Vakfikebir|TR|4105|3928
Jinshan||CN|3481|10543|Gansu
Shahe||CN|2255|11398|Guangdong
Stendal||DE|5261|1186
Qaşr-e Qand|Qasr-e Qand|IR|2625|6075
Papakura||NZ|-3706|17494
Kampung Ayer Keroh||MY|227|10228
Juanjuí|Juanjui|PE|-718|-7673
Baja||HU|4618|1895
Narón|Naron|ES|4350|-819
Leblon||BR|-2298|-4322
Mizunami||JP|3537|13725
Yolöten|Yoloeten|TM|3730|6236
Falāvarjān|Falavarjan|IR|3256|5151
Satānā|Satana|IN|2059|7420
Aghdam||AZ|3999|4693
Bedēsa|Bedesa|ET|890|4078|Oromiya
Rāwatbhāta|Rawatbhata|IN|2493|7559
Massapê|Massape|BR|-352|-4034
Tsubata||JP|3667|13674
Bijeljina||BA|4476|1921
Winter Haven||US|2802|-8173
Martina Franca||IT|4070|1734
Machado||BR|-2167|-4592
Kanda||JP|3378|13098
Quarto||IT|4088|1414
Ksour Essaf||TN|3542|1099
Zhonghe||CN|2506|9840|Yunnan
Agudos||BR|-2247|-4899
Ellenabad||IN|2945|7466
Bosconia||CO|486|-7398|Cundinamarca
Mae Chan||TH|2015|9985
Wānādongri|Wanadongri|IN|2109|7897
Parola||IN|2088|7512
Staré Strašnice|Stare Strasnice|CZ|5008|1451
Holešovice|Holesovice|CZ|5010|1445
Tietê|Tiete|BR|-2310|-4771
Coalville||GB|5272|-137
Jaíba|Jaiba|BR|-1534|-4367
Nyahururu||KE|4|3636
Aventura||US|2596|-8014
Pāthri|Pathri|IN|1926|7643
Kawanoechō|Kawanoecho|JP|3402|13358
Bopal||IN|2303|7247
Severna Park||US|3907|-7655
Royal Palm Beach||US|2671|-8023
St Albans||AU|-3774|14480
Jeremoabo||BR|-1008|-3835
Kulebaki||RU|5541|4253
Chettipālaiyam|Chettipalaiyam|IN|1117|7734|Tamil Nadu
Matozinhos||BR|-1956|-4408
Leyland||GB|5370|-269
Tumeremo||VE|730|-6150
Pontal||BR|-2102|-4804
Damaia||PT|3875|-921
Chadderton||GB|5354|-214
Kwidzyn||PL|5372|1893
Gīnch’ī|Ginch'i|ET|903|3815
Batī|Bati|ET|1119|4002
Yasynuvata||UA|4813|3786
Troitsk||RU|5548|3731|Moscow
Bäherden|Baeherden|TM|3844|5743
Beverwijk||NL|5248|466
Brighton||US|3999|-10482|Colorado
Rushden||GB|5229|-60
Taymā’|Tayma'|SA|2762|3854
Esplanada||BR|-1180|-3794
Vilagarcía de Arousa|Vilagarcia de Arousa|ES|4260|-876
Banikoara||BJ|1130|244
Ituverava||BR|-2034|-4778
Phenix City||US|3247|-8500
Karoi||ZW|-1681|2969
Faratsiho||MG|-1940|4695
Puerto Varas||CL|-4132|-7299
Milton||US|3413|-8430|Georgia
Kalbā|Kalba|AE|2505|5635
La Grita||VE|813|-7198
Kidatu||TZ|-770|3696
Neufchâtel-Est–Lebourgneuf|Neufchatel-Est-Lebourgneuf|CA|4685|-7134
Boma la Ngombe||TZ|-333|3715
Jarinu||BR|-2310|-4673
Mandeni||ZA|-2915|3141
Kahrīzak|Kahrizak|IR|3535|5184|Tehran
Kahrīzak|Kahrizak|IR|3552|5136|Tehran
Sungurlu||TR|4017|3437
Jekulo||ID|-681|11093
Baksan||RU|4368|4354
Talattala||IN|887|7667
Perote||MX|1956|-9724
Tāybād|Taybad|IR|3474|6078
Braine-l'Alleud||BE|5068|437
Havelian||PK|3405|7316
Muang Phônsavan|Muang Phonsavan|LA|1945|10319
Jincheng||TW|2443|11832
Jhālrapātan|Jhalrapatan|IN|2454|7617
Hemer||DE|5139|777
Tonekābon|Tonekabon|IR|3682|5087
Taman Tun Dr Ismail||MY|315|10163
Sun City||US|3360|-11227
Guariba||BR|-2136|-4823
Zira||IN|3097|7499
Lake Worth Beach||US|2662|-8007
Payandé|Payande|CO|430|-7510
Pokrov||UA|4765|3411
Turiaçu|Turiacu|BR|-166|-4537
Be’er Ya‘aqov|Be'er Ya'aqov|IL|3194|3484
Grabouw||ZA|-3415|1902
Vaulx-en-Velin||FR|4579|493
Považská Bystrica|Povazska Bystrica|SK|4912|1842
Leh||IN|3417|7758
Falkensee||DE|5256|1309
Joué-lès-Tours|Joue-les-Tours|FR|4735|67
Ogoja||NG|666|880
Paracho de Verduzco||MX|1965|-10205
Monrovia||US|3415|-11800
Dorcheh Pīāz|Dorcheh Piaz|IR|3262|5156
Hollister||US|3685|-12140
Los Banos||US|3706|-12085
Calaca||PH|1393|12081
Kānker|Kanker|IN|2027|8149
Uto||JP|3268|13067
Cansanção|Cansancao|BR|-1067|-3950
Porteirinha||BR|-1574|-4303
Sārangpur|Sarangpur|IN|2357|7647
Sewell||US|3977|-7514
Arrah||CI|667|-397
Sandūr|Sandur|IN|1509|7655
Bāngarmau|Bangarmau|IN|2689|8021
Karangnongko||ID|-780|11059
Kanigiri U||IN|1541|7951
Rezh||RU|5737|6140
Posse||BR|-1409|-4637
Yingpan||CN|2645|9915
Plant City||US|2802|-8211
Anié|Anie|TG|775|120
Ipanema||BR|-2298|-4320|Rio de Janeiro
Bayt Ḩānūn|Bayt Hanun|PS|3154|3454
Novovoronezh||RU|5132|3922
Yihe||CN|2974|10722|Chongqing
Struga||MK|4118|2068
Yeadon||GB|5386|-169
Jaito||IN|3045|7489
Matamey||NE|1342|847
Bambey||SN|1470|-1646
Aliança|Alianca|BR|-760|-3523
Dongargarh||IN|2119|8075
Phulbāni|Phulbani|IN|2048|8423
Tozeur||TN|3392|813
Progreso||MX|2128|-8966
Lukwatini||ZA|-2606|3082
Domaa-Ahenkro||GH|727|-287
Lissone||IT|4561|924
Katsuragi||JP|3449|13570
Lloret de Mar||ES|4170|285
Malayinkeezhu||IN|849|7704
Greenfield||US|4296|-8801|Wisconsin
Ḩarastā|Harasta|SY|3356|3637
Attingal||IN|870|7682
Libenge||CD|365|1864
Perunkalattu||IN|1292|8008
Blyth||GB|5513|-151
Tynda||RU|5515|12474
Morsi||IN|2134|7801
Marion||US|4203|-9160|Iowa
Del Pilar||PH|1504|12070
Protvino||RU|5487|3722
Pandan||PH|1174|12210
Nossa Senhora da Glória|Nossa Senhora da Gloria|BR|-1022|-3742
Ataq||YE|1454|4683
Santa Cruz||BR|-623|-3602
Gecheng||CN|3195|10866
Dar el Beïda|Dar el Beida|DZ|3671|321
Mei Foo Sun Chuen||HK|2234|11414
Braintree||US|4220|-7100
Tanjung||ID|-217|11541
Falun||SE|6060|1563
Newnan||US|3338|-8480
Alfortville||FR|4881|242
São Manuel|Sao Manuel|BR|-2273|-4857
Pilibangan||IN|2945|7410
La Courneuve||FR|4893|240
Hanyuan||CN|3401|10529|Gansu
Texarkana||US|3343|-9405|Texas
Eccles||GB|5348|-233
Banjul||GM|1345|-1658
Santos Lugares||AR|-3460|-5854
Warwick||GB|5228|-158
Sumusţā as Sulţānī|Sumusta as Sultani|EG|2892|3085
Wigston Magna||GB|5258|-109
Dubno||UA|5041|2576
Sestroretsk||RU|6010|2996
Tsz Wan Shan||HK|2235|11420
Aïn el Bya|Ain el Bya|DZ|3580|-30
Sderot||IL|3152|3460
Jelilyüzi|Jelilyuezi|CN|4397|8154
Villaflores||MX|1623|-9327
Nelamangala||IN|1310|7739
Assin Foso||GH|570|-165
Sindgi||IN|1692|7623
Namialo||MZ|-1492|3998
Monterotondo||IT|4205|1262
Mananara||MG|-1617|4977
Vettūr|Vettur|IN|872|7673
Guanarito||VE|870|-6921
Péhonko|Pehonko|BJ|1023|200
Bhadgaon||IN|2067|7523
Châtellerault|Chatellerault|FR|4682|55
Addison||US|4193|-8799|Illinois
Jungpyong||KR|3678|12758
Salvatierra||MX|2022|-10088
Rukungiri||UG|-84|2994
Presidente Figueiredo||BR|-203|-6002
Xiluo||TW|2380|12046
Köneürgenç|Koeneuergenc|TM|4233|5915
Bom Jesus do Itabapoana||BR|-2113|-4168
Jacaltenango||GT|1567|-9171
Fengolo||CI|679|-739
Boseong||KR|3477|12708
San Pablo||CO|1005|-7527
Reynoldsburg||US|3995|-8281
Zeghanghane||MA|3516|-300
Ratia||IN|2969|7558
Nosy Varika||MG|-2058|4853
Kepez||TR|4009|2639
Tomobe||JP|3635|14030
Odenton||US|3908|-7670
São Caitano|Sao Caitano|BR|-833|-3614
Sam Phran||TH|1373|10022
Mableton||US|3382|-8458
Villepinte||FR|4896|253
Andújar|Andujar|ES|3804|-405
Sirūr|Sirur|IN|1883|7437
Kanekomachi||JP|3641|13900
Ashta||IN|1695|7441|Maharashtra
Adjumani||UG|338|3179
Hilton Head||US|3222|-8075
Lālganj|Lalganj|IN|2587|8517|Bihar
Tinnanūr|Tinnanur|IN|1311|8003
Bantay||PH|1758|12039
Grants Pass||US|4244|-12333
Oeiras||BR|-703|-4213
Bandipura||IN|3442|7464
Kalutara||LK|658|7996
Wayao||CN|3438|11823
Qorof||ET|658|4643
Tange||CN|3463|10484
Würselen|Wuerselen|DE|5082|613
Redcar||GB|5462|-106
Indian Trail||US|3508|-8067
Vasylkiv||UA|5018|3031
Bahía de Caráquez|Bahia de Caraquez|EC|-60|-8042
Tokār|Tokar|SD|1843|3773
Pedreiras||BR|-457|-4459
Pujali||IN|2247|8815
Heston||GB|5148|-38
Garhmuktesar||IN|2879|7810
Brasschaat||BE|5129|449
Sinsheim||DE|4925|888
Santa Rita||BR|-314|-4433|Maranhão
Kampene||CD|-360|2667
Kabare||CD|-250|2879
Calumet City||US|4162|-8753
Kassambya||TZ|-120|3145
Mińsk Mazowiecki|Minsk Mazowiecki|PL|5218|2157
Giyani||ZA|-2330|3072
Saint-Benoît|Saint-Benoit|RE|-2104|5572
Lagkadás|Lagkadas|GR|4075|2307
Lincoln Park||US|4225|-8318
Don Benito||ES|3896|-586
Yuanyang||CN|2967|10656|Chongqing
Guojia||CN|3497|10556|Gansu
Douentza||ML|1501|-295
Grimbergen||BE|5093|437
Bentota||LK|643|8000
Sukhothai||TH|1701|9982
Tursunzoda||TJ|3851|6823
Lynnwood||US|4782|-12232
Bahādurganj|Bahadurganj|IN|2626|8782
Beşikdüzü|Besikduezue|TR|4105|3923
Cesano Maderno||IT|4563|915
Jesi||IT|4352|1324
Benfica||PT|3875|-920
Villeta||PY|-2551|-5757
Dom Pedrito||BR|-3098|-5467
Belalcázar|Belalcazar|CO|265|-7597
Nakodar||IN|3113|7548
Farnham||GB|5121|-80
Paungde||MM|1849|9551
Cibitoke||BI|-289|2912
Oleśnica|Olesnica|PL|5121|1739
Vilvoorde||BE|5093|443
Lūnāvāda|Lunavada|IN|2313|7361
Hồng Lĩnh|Hong Linh|VN|1853|10571
Laval-des-Rapides||CA|4556|-7370
Melito di Napoli||IT|4092|1423
Campos Novos||BR|-2740|-5122
Goes||NL|5150|389
Castelo||BR|-2060|-4118
Sassuolo||IT|4454|1078
Hanawa||JP|4018|14079
Serik||TR|3692|3110
Tamra||IL|3285|3520
Chester-le-Street||GB|5486|-157
Vazhayur||IN|1122|7590
Grand-Lahou||CI|514|-502
Biyang||CN|2993|11795
Buston||TJ|4023|6969
Beloit||US|4251|-8903
Talas||TR|3869|3555
Pimenta Bueno||BR|-1167|-6119
Belleville||US|4079|-7415|New Jersey
Golbahār|Golbahar|IR|3657|5919
Hojāi|Hojai|IN|2600|9286
Akbarpur||IN|2643|8253|Uttar Pradesh
Dunhao||CN|3133|10836
Luoqi||CN|2972|10693
Muizenberg||ZA|-3410|1848
Longview||US|4614|-12294|Washington
Santa Teresa||MX|1984|-9923
Sarzedo||BR|-2004|-4414
Pylaía|Pylaia|GR|4060|2299
Skövde|Skoevde|SE|5839|1385
Santiago||MX|2543|-10015
Vršovice|Vrsovice|CZ|5007|1446
Debila||DZ|3352|695
Ronda||ES|3674|-517
Los Palacios y Villafranca||ES|3716|-592
Qina||CN|2631|10063
Missão Velha|Missao Velha|BR|-725|-3914
Wermelskirchen||DE|5114|722
Pīpār|Pipar|IN|2638|7354
Lanka||IN|2593|9295
Bek’ojī|Bek'oji|ET|753|3925
Columbia||US|3562|-8704|Tennessee
Ipueiras||BR|-454|-4072|Ceará
Kamizawa||JP|3510|13895
Elixku||CN|3871|7737
Nové Zámky|Nove Zamky|SK|4799|1816
San Jerónimo Cuatro Vientos|San Jeronimo Cuatro Vientos|MX|1929|-9884
Chetouane||DZ|3492|-130
Tuensang||IN|2627|9482
Great Malvern||GB|5211|-233
South Miami Heights||US|2560|-8038
Dargaz||IR|3744|5911
Vuyyūru|Vuyyuru|IN|1636|8084
Lakshmeshwar||IN|1513|7547
Stouffville||CA|4397|-7925
Chieri||IT|4501|782
Houghton-Le-Spring||GB|5484|-146
Portage||US|4158|-8718|Indiana
Westfield||US|4004|-8613|Indiana
New Albany||US|3829|-8582
Marratxí|Marratxi|ES|3962|273
Farafangana||MG|-2282|4783
Katsina-Ala||NG|717|928
Kumta||IN|1443|7442
Liufeng||CN|3473|10539
Araçuaí|Aracuai|BR|-1685|-4207
Eqbālīyeh|Eqbaliyeh|IR|3530|5154|Tehran
Malbork||PL|5404|1903
Yāval|Yaval|IN|2117|7570
Clifton Park||US|4287|-7377
Mudong||CN|2957|10684
Babīlē|Babile|ET|923|4233
Grugliasco||IT|4507|758
Buyale||UG|193|3212
Bake||CN|2990|10702
Tilda Newra||IN|2155|8180
Zhiping||CN|2926|10636
Fort Lee||US|4085|-7397
Sunan||KP|3920|12569
Sant Adrià de Besòs|Sant Adria de Besos|ES|4143|222
Stratford||GB|5153|0
Alto Hama||AO|-1223|1555
Andapa||MG|-1465|4965
Kalinkovichi||BY|5213|2933
Itambé|Itambe|BR|-741|-3511|Pernambuco
Simpang||ID|-126|10410
Serdobsk||RU|5246|4422
Bogorodsk||RU|5610|4351
Brejo||BR|-368|-4275
Botataung||MM|1677|9617
Feldkirch||AT|4724|960
Barra||IT|4084|1432
Arris||DZ|3526|635
José Bonifácio|Jose Bonifacio|BR|-2105|-4969
Coesfeld||DE|5194|717
Kaarina||FI|6041|2237
Esch-sur-Alzette||LU|4950|598
Kantharalak||TH|1464|10465
Kattivākkam|Kattivakkam|IN|1322|8032
Brighton||US|4315|-7755|New York
Peringottupulam||IN|1103|7610
Jawi||MY|522|10049
Bartlesville||US|3675|-9598
Yylanly||TM|4183|5965
Bitterfeld-Wolfen||DE|5162|1232
Wołomin|Wolomin|PL|5234|2124
Juan José Castelli|Juan Jose Castelli|AR|-2595|-6062
Médina Gounas|Medina Gounas|SN|1314|-1376
Schaffhausen||CH|4770|863
Fraiburgo||BR|-2703|-5092
La Ceja||CO|603|-7543
Kouango||CF|499|1996
Dadamtu||CN|4398|8131
Shetou||TW|2390|12059
Xianlong||CN|2915|10578
Ewing||US|4027|-7480
San Juan||US|2619|-9816
Salyan||AZ|3960|4898
Sohna||IN|2825|7707
Temryuk||RU|4527|3740
Washinomiya||JP|3610|13966
Schwäbisch Hall|Schwaebisch Hall|DE|4911|974
Licata||IT|3710|1394
Upplands Väsby|Upplands Vaesby|SE|5952|1791
Odorheiu Secuiesc||RO|4630|2530
Hang Hau||HK|2232|11427
Patāmundai|Patamundai|IN|2058|8656
Amargosa||BR|-1303|-3960
Chuhuyiv||UA|4984|3669
Mendez-Nuñez|Mendez-Nunez|PH|1413|12091
Ar Rahad||SD|1272|3065
Haomen||CN|3738|10162
Longtan||CN|2945|10710|Chongqing
Pehuajó|Pehuajo|AR|-3581|-6190
Herstal||BE|5066|562
Kodaikānāl|Kodaikanal|IN|1024|7749
Mission Bend||US|2969|-9566
Bichena||ET|1045|3820
Āwash|Awash|ET|899|4017
Dashtobod||UZ|4013|6849
Zhetysay||KZ|4078|6833
Ichchāpuram|Ichchapuram|IN|1911|8469
Cambrai||FR|5018|323
Netishyn||UA|5033|2665
Kanie||JP|3513|13680
West Bridgford||GB|5293|-113
Bibiani||GH|645|-232
Nokia||FI|6147|2350
Kozáni|Kozani|GR|4030|2179
Niederkassel||DE|5082|704
Newton Abbot||GB|5053|-361
Florida||UY|-3410|-5621
Sarankhola||BD|2231|8979
Uzunköprü|Uzunkoeprue|TR|4127|2669
Daryāpur|Daryapur|IN|2092|7733
Matale||LK|747|8062
Iperó|Ipero|BR|-2335|-4769
Chunār|Chunar|IN|2513|8288
Kajaani||FI|6423|2773
San Juan Capistrano||US|3350|-11766
Amīnpur|Aminpur|IN|1752|7832
Mungeli||IN|2207|8169
Igangan||NG|768|318
Temblador||VE|901|-6264
Qīāmdasht|Qiamdasht|IR|3552|5165
Cái Đôi Vàm|Cai GJoi Vam|VN|886|10481
Osmancık|Osmancik|TR|4098|3480
Pahrump||US|3621|-11598
Barnagar||IN|2305|7538
Cascais||PT|3870|-942
Masohi||ID|-330|12897
Pūrna|Purna|IN|1918|7703
Poissy||FR|4893|205
Mangotsfield||GB|5149|-250
Maia||PT|4124|-862
Bocaranga||CF|699|1564
Estahbān|Estahban|IR|2913|5404
Los Realejos||ES|2838|-1658
Letlhakane||BW|-2141|2559
Sutton in Ashfield||GB|5313|-126
Novokubansk||RU|4511|4104
Lakki||PK|3261|7091
Curuzú Cuatiá|Curuzu Cuatia|AR|-2979|-5805
Airdrie||GB|5587|-398
Khunti||IN|2308|8528
Modugno||IT|4108|1678
Luhuan||MO|2212|11355
Bongouanou||CI|665|-420
Saint Charles||US|3860|-7694|Maryland
Sheybān|Sheyban|IR|3141|4879
Tamamura||JP|3630|13912
Temple City||US|3411|-11806
Česká Lípa|Ceska Lipa|CZ|5069|1454
Porta Westfalica||DE|5223|892
Betafo||MG|-1983|4685
Marion||US|4059|-8313|Ohio
Conflans-Sainte-Honorine||FR|4900|210
Itu||NG|520|798
La Troncal||EC|-242|-7934
M’Daourouch|M'Daourouch|DZ|3608|782
Mechanicsville||US|3761|-7737
Prijedor||BA|4498|1671
Jesús María|Jesus Maria|AR|-3098|-6409
Datteln||DE|5166|735
Billericay||GB|5163|42
Lufkin||US|3134|-9473
Pennsauken||US|3996|-7506
Sukhoy Log||RU|5691|6203
’Aïn el Turk|'Ain el Turk|DZ|3574|-77
Sakaiminato||JP|3554|13323
Rome||US|3426|-8516|Georgia
Borehamwood||GB|5165|-28
Ô Chợ Dừa|O Cho Dua|VN|2102|10582
Ramon||PH|1678|12154
Betong||MY|140|11152
Yabēlo|Yabelo|ET|488|3808
Mersa||ET|1167|3965
Ādīs Zemen|Adis Zemen|ET|1212|3778
Vršac|Vrsac|RS|4512|2130
Mattapan||US|4227|-7109
Longxing||CN|2970|10679|Chongqing
Kouroussa||GN|1065|-988
Hövsan|Hovsan|AZ|4037|5009
Nargund||IN|1572|7539
Marsabit||KE|233|3799
Arys||KZ|4243|6881
Claremont||US|3410|-11772
Piaseczno||PL|5208|2102
Włochy|Wlochy|PL|5218|2095
Yaita||JP|3680|13993
Parappur||IN|1101|7599
Srono||ID|-840|11427
Jalilabad||AZ|3921|4849
Arucas||ES|2812|-1552
Maasmechelen||BE|5097|569
Photharam||TH|1369|9985
Kamunting||MY|488|10073
Teruel||ES|4035|-111
Neem ka Thana||IN|2774|7579
Bathurst||AU|-3342|14958
Qahā|Qaha|EG|3028|3121
Solano||PH|1652|12118
Franklin||US|4289|-8804|Wisconsin
Dachang||CN|3127|10980|Chongqing
Richfield||US|4488|-9328
Vilappil||IN|852|7704
Mim||GH|690|-256
Quán Hàu|Quan Hau|VN|1740|10664
Slantsy||RU|5912|2809
Mont-de-Marsan||FR|4389|-50
Bell||US|3398|-11819
Exmouth||GB|5062|-340
Izkī|Izki|OM|2293|5777
Lewiston||US|4410|-7021|Maine
Sugai||JP|3475|13580
Zutphen||NL|5214|620
Varaždin|Varazdin|HR|4630|1634
Aparecida||BR|-2285|-4523
Kestel||TR|4020|2921|Bursa Province
Nilanga||IN|1812|7675
Dunedin||US|2802|-8277
Naharlagun||IN|2710|9370
Usuki||JP|3312|13180
Ameca||MX|2055|-10405
Butel||MK|4203|2145
Kendall West||US|2571|-8044
Del Rio||US|2936|-10090
Libeň|Liben|CZ|5011|1447
Boisar||IN|1980|7276
Hangu||PK|3353|7106
Komatsushimachō|Komatsushimacho|JP|3400|13458
Ben Ahmed||MA|3307|-724
Viana do Castelo||PT|4169|-883
’Aïn Deheb|'Ain Deheb|DZ|3484|155
Bodocó|Bodoco|BR|-778|-3994
Campo Novo do Parecis||BR|-1368|-5789
Al Qunayţirah|Al Qunaytirah|SY|3313|3582
Oakville||US|3847|-9030
Mrauk U||MM|2059|9319
Kukës|Kukes|AL|4208|2042
Commack||US|4084|-7329
An Nuşayrāt|An Nusayrat|PS|3145|3439
Plaisir||FR|4882|195
Rūdān|Rudan|IR|2744|5719
Menomonee Falls||US|4318|-8812
Ausa||IN|1825|7650
Tonbridge||GB|5120|27
Gharyan||LY|3217|1302
Tchibanga||GA|-293|1098
Petrolândia|Petrolandia|BR|-898|-3822
Moorpark||US|3429|-11888
Girau do Ponciano||BR|-988|-3683
Sheraro||ET|1440|3793
Dubti||ET|1173|4108
Apodi||BR|-566|-3780
Sadābād|Sadabad|IN|2744|7804
Tomelloso||ES|3916|-302
Sokolohirsk||UA|4863|3852
Gadsden||US|3401|-8601
Issaquah||US|4753|-12203
Heunghae||KR|3611|12935
Agua Dulce||MX|1814|-9415
Llucmajor||ES|3949|289
Risalpur Cantonment||PK|3406|7199
Weituo||CN|3004|10615
Maspalomas||ES|2776|-1559
Piumhi||BR|-2047|-4596
Bindki||IN|2604|8058
Gigante||CO|239|-7555
Mahālingpur|Mahalingpur|IN|1639|7511
Rāvu|Ravu|IN|2264|7581
Ban Ang Sila||TH|1334|10093
Spring Hill||US|3575|-8693|Tennessee
Setouchi||JP|3466|13414
Setor Complementar de Indústria e Abastecimento|Setor Complementar de Industria e Abastecimento|BR|-1578|-4799
Mālpura|Malpura|IN|2628|7536
Wai||IN|1795|7389
Bramhapuri||IN|2061|7986
Trumbull||US|4124|-7320
Shikaripura||IN|1427|7536
Teykovo||RU|5686|4054
Rifu||JP|3833|14098
Olive Branch||US|3496|-8983
Mooresville||US|3558|-8081
Guayaramerín|Guayaramerin|BO|-1083|-6536
Bel Air||PH|1456|12103
Shirdi||IN|1977|7448
Cañada de Gómez|Canada de Gomez|AR|-3282|-6140
Yamarugley||ET|681|4608
Dhabad||SO|643|4646
Bugiri||UG|57|3374
West Torrington||US|4182|-7314
Hato Mayor del Rey||DO|1877|-6926
Rāmsar|Ramsar|IR|3692|5065
Neduva||IN|1106|7587
Blagodarnyy||RU|4510|4344
Nishishinminato||JP|3678|13708
Kep||KH|1048|10432
Humbe||AO|-1669|1490
Kakhovka||UA|4682|3348
Willowbrook||US|3392|-11826
Marseille 07||FR|4328|536
Leavenworth||US|3931|-9492
Akoupé|Akoupe|CI|638|-389
Clinton||US|3877|-7690|Maryland
Realejo Alto||ES|2838|-1659
Venganoor||IN|840|7700
Shibganj||BD|2469|8816|Rajshahi Division
Paphos||CY|3478|3242
Bad Vilbel||DE|5018|874
Colinas do Tocantins||BR|-806|-4848
Kidodi||TZ|-760|3700
Wete||TZ|-506|3973
Nuoro||IT|4032|933
Chernushka||RU|5651|5608
Ramanattukara||IN|1118|7587
Tyldesley||GB|5351|-247
Waingapu||ID|-966|12026
La Rinconada||ES|3749|-598
Cottage Grove||US|4483|-9294
Mokokchūng|Mokokchung|IN|2632|9452
Pinjaur||IN|3080|7692
Vassouras||BR|-2240|-4366
Jipijapa||EC|-135|-8058
Port-Vila||VU|-1774|16831
Wildwood||US|3858|-9066
Waregem||BE|5089|343
Hyde||GB|5345|-208
Labranza||CL|-3877|-7275
Yalutorovsk||RU|5665|6630
Mādāyi|Madayi|IN|1203|7524
Valuyki||RU|5020|3812
Esperanza||AR|-3145|-6093
Mulia||ID|-371|13799
Richmond West||US|2561|-8043
Partūr|Partur|IN|1960|7622
Novokazalinsk||KZ|4585|6215
San José de Mayo|San Jose de Mayo|UY|-3434|-5671
Görükle|Goeruekle|TR|4023|2884
Dương Minh Châu|Duong Minh Chau|VN|1138|10623
Sanmiao||CN|3024|10613
Michalovce||SK|4875|2192
Santa Teresa||BR|-2292|-4319|Rio de Janeiro
Marignane||FR|4342|521
Develi||TR|3839|3549
Calcutta||ZA|-2498|3123
Miyama||JP|3312|13050
Tanda||CI|780|-317
Richmond||US|3983|-8489|Indiana
Sanare||VE|975|-6965
Pampanito||VE|941|-7050
Petagas||MY|591|11605
Mount Pleasant||US|3893|-7704|District of Columbia
Fūman|Fuman|IR|3722|4931
Bang Khlo||TH|1370|10051
Kraśnik|Krasnik|PL|5092|2223
Minamibōsō|Minamiboso|JP|3503|13993
Oregon City||US|4536|-12261
ʻEwa Gentry-West Loch|'Ewa Gentry-West Loch|US|2135|-15803
Avdiyivka||UA|4814|3775
Goldsboro||US|3538|-7799
El Vendrell||ES|4122|153
Talakkād|Talakkad|IN|1088|7593
Manhattan Beach||US|3388|-11841
Mannar||LK|899|7988
Krishnarājāsāgara|Krishnarajasagara|IN|1244|7638
Marialva||BR|-2348|-5179
Parkland||US|4716|-12243|Washington
Chippenham||GB|5146|-212
Sai Kung||HK|2238|11427
Igarapé-Açu|Igarape-Acu|BR|-113|-4762
Tit Mellil||MA|3356|-749
Martinez||US|3352|-8208|Georgia
Tagudin||PH|1694|12044
Tambolaka||ID|-943|11924
Itaqui||BR|-2913|-5655
San Jose||PH|1335|12355|Bicol Region
Zhutang||CN|2272|9981
Phichit||TH|1644|10035
Abashiri||JP|4402|14427
Crailsheim||DE|4913|1007
Jhābua|Jhabua|IN|2277|7459
Madipakkam||IN|1296|8020
East Florence||US|3481|-8765
Kyle||US|2999|-9788
Kearns||US|4066|-11200
Leamington||CA|4205|-8260
Karāla|Karala|IN|2874|7704
Linton Hall||US|3876|-7757
Saddat al Hindīyah|Saddat al Hindiyah|IQ|3272|4428
Lobos||AR|-3519|-5910
Kumo||NG|1005|1121
Billingham||GB|5459|-129
Dieppe||FR|4992|108
Xalisco||MX|2144|-10490
Longhe||CN|2984|10799|Chongqing
Eirunepé|Eirunepe|BR|-666|-6987
Owando||CG|-48|1590
Gariadhar||IN|2154|7158
Kakrāla|Kakrala|IN|2789|7919
Pontypool||GB|5170|-304
Iporá|Ipora|BR|-1644|-5112|Goiás
Bīdāsar|Bidasar|IN|2784|7432
Tupelo||US|3426|-8870
Coyotepec||MX|1978|-9921
Lahār|Lahar|IN|2619|7894
Sōsa|Sosa|JP|3572|14055
Tibati||CM|647|1263
Af’abet|Af'abet|ER|1619|3869
Det Udom||TH|1491|10508
Puerto del Rosario||ES|2850|-1386
Shimen||CN|2910|10603
Wesseling||DE|5083|697
Kaputa||ZM|-847|2966
Voerde||DE|5160|669
Tangi||PK|3430|7165
Puntarenas||CR|998|-8484
Rio Claro||TT|1031|-6118
Ambasamudram||IN|871|7745
Ramu||KE|393|4122
Karlova Ves||SK|4815|1706
Adamantina||BR|-2169|-5107
Islāmpur|Islampur|IN|2514|8521|Bihar
Hwangju-ŭp|Hwangju-up|KP|3867|12578
Ciudad Mendoza||MX|1881|-9718
Shisō|Shiso|JP|3498|13456
Nesttun||NO|6032|535
Montélimar|Montelimar|FR|4455|475
Hot Springs||US|3450|-9306
Kualakapuas||ID|-301|11439
Wildomar||US|3360|-11728
General Alvear||AR|-3498|-6770
Kaipamangalam||IN|1033|7614
Sinkat||SD|1884|3684
Walkden||GB|5352|-240
Torre-Pacheco||ES|3774|-95
Prestea||GH|543|-214
Medchal||IN|1763|7848
Kyŏngsŏng|Kyongsong|KP|4159|12961
Beslan||RU|4319|4453
Ganaur||IN|2913|7702
Wentzville||US|3881|-9085
Sholinganallur||IN|1289|8023
Korem||ET|1251|3952
Kovūr|Kovur|IN|1450|7999
Tuljāpur|Tuljapur|IN|1801|7607
Riacho de Santana||BR|-1361|-4294
Kaminoyama||JP|3815|14027
Ilhabela||BR|-2378|-4536
Tremblay-en-France||FR|4895|257
Choisy-le-Roi||FR|4877|242
Jagodina||RS|4398|2126
Cieszyn||PL|4975|1863
Ban Phai||TH|1606|10273
Emsdetten||DE|5217|753
Roseville||US|4501|-9316|Minnesota
Barpeta Road||IN|2650|9097
Uravakonda||IN|1494|7725
Caijiagang||CN|2974|10648
Longhe||CN|3002|10718|Chongqing
Oleiros||ES|4333|-832
Valrico||US|2794|-8224
Isumi||JP|3523|14040
Porto União|Porto Uniao|BR|-2624|-5108
Babīna|Babina|IN|2524|7847
Rafiganj||IN|2482|8463
‘Afak|'Afak|IQ|3206|4525
Wangon||ID|-752|10905
Misungwi||TZ|-285|3308
Saint-Martin-d'Hères|Saint-Martin-d'Heres|FR|4518|576
Coventry||US|4170|-7168
Kangle||CN|3111|10943
Dúbravka|Dubravka|SK|4819|1704
Skellefteå|Skelleftea|SE|6475|2095
Camajuaní|Camajuani|CU|2248|-7975
Kalalé|Kalale|BJ|1029|338
Sidi ech Chahmi||DZ|3566|-52
Rosenberg||US|2956|-9581
Stutterheim||ZA|-3257|2742
Şaḩneh|Sahneh|IR|3448|4769
Abucay||PH|1473|12053
Aroa||VE|1044|-6889
Bettendorf||US|4152|-9052
Harper||LR|438|-771
Ghinnir||ET|714|4071
Gīdolē|Gidole|ET|565|3737
Ziyang Chengguanzhen||CN|3252|10853
Esim||GH|487|-224
Sanjiao||CN|2905|10674|Chongqing
Mâcon|Macon|FR|4631|483
Umarga||IN|1784|7662
Jarosław|Jaroslaw|PL|5002|2268
Kami||JP|3353|13076
Hınıs|Hinis|TR|3936|4169
East Point||US|3368|-8444
Marvila||PT|3874|-910
Igatpuri||IN|1970|7356
Perumanna||IN|1125|7589
Abay||KZ|4964|7287|Karaganda
Ōfunato|Ofunato|JP|3907|14172
Santa Ana||VE|764|-7228|Táchira
El Kala||DZ|3690|844
Budhāna|Budhana|IN|2929|7748
Garibaldi||BR|-2926|-5153
Wageningen||NL|5197|567
Ambato Boeny||MG|-1647|4672
Feijó|Feijo|BR|-817|-7035
Pleebo City||LR|459|-767
Prattville||US|3246|-8646
Domingos Martins||BR|-2036|-4066
Bermejo||BO|-2273|-6434
Lingsugūr|Lingsugur|IN|1616|7652
Chirundu||ZM|-1604|2884
Nkoranza||GH|757|-171
Ponte Vedra Beach||US|3024|-8139
Zorgo||BF|1225|-62
Dwarsloop||ZA|-2479|3110
Tala||MX|2065|-10370
Kohtla-Järve|Kohtla-Jaerve|EE|5940|2727
Rājpīpla|Rajpipla|IN|2187|7350
San Martín Azcatepec|San Martin Azcatepec|MX|1969|-9897
Baradero||AR|-3381|-5950
Uwa||JP|3336|13251
Camamu||BR|-1395|-3910
Boardman||US|4102|-8066
Dharangaon||IN|2101|7527
Chur||CH|4685|953
Tai Koo||HK|2228|11422
Ad Dilam||SA|2399|4716
Pilar||BR|-960|-3596
Mahemdāvād|Mahemdavad|IN|2282|7276
Shidui||CN|3639|11931
Yongjing||TW|2392|12055
Cooper City||US|2606|-8027
Dinar||TR|3806|3017
Mapo||CN|3452|11707
Pilão Arcado|Pilao Arcado|BR|-1000|-4248
Hillerød|Hillerod|DK|5593|1230
Kasimov||RU|5494|4140
Oxon Hill-Glassmanor||US|3880|-7697
Quimbaya||CO|462|-7576
Langao Chengguanzhen||CN|3230|10889
Bragança|Braganca|PT|4181|-676
Tlapacoyan||MX|1996|-9721
Tonalá|Tonala|MX|1609|-9375|Chiapas
Funaishikawa||JP|3647|14057
Paris 08 Élysée|Paris 08 Elysee|FR|4888|232
Falkirk||GB|5600|-379
Conceição do Jacuípe|Conceicao do Jacuipe|BR|-1232|-3877
Tahuna||ID|361|12549
Villamaría|Villamaria|CO|505|-7551
Badessa||ET|688|3794
Yerköy|Yerkoey|TR|3964|3447
Neu-Isenburg||DE|5005|869
Goya||CI|656|-743
Tha Bo||TH|1785|10258
Sumberpucung||ID|-816|11248
Karamsad||IN|2254|7290
Egypt Lake-Leto||US|2802|-8251
Znojmo||CZ|4886|1605
Loei||TH|1749|10173
Sūrandai|Surandai|IN|898|7742
Sinendé|Sinende|BJ|1035|238
Amparafaravola||MG|-1759|4822
Aosta||IT|4574|732
Hendek||TR|4080|3075
Manali||IN|1317|8027
Yakami||JP|3414|13450
La Possession||RE|-2093|5533
Wāris Alīganj|Waris Aliganj|IN|2502|8564
Oak Creek||US|4289|-8786
Safranbolu||TR|4125|3269
Santiago de las Vegas||CU|2297|-8239
Peachtree City||US|3340|-8460
Châtelet|Chatelet|BE|5040|453
Taastrup||DK|5565|1230
Pulgaon||IN|2072|7832
Bollate||IT|4555|912
Záběhlice|Zabehlice|CZ|5006|1450
Merrillville||US|4148|-8733
Villena||ES|3864|-87
Zweibrücken|Zweibruecken|DE|4925|737
Mazarrón|Mazarron|ES|3760|-131
Hitchin||GB|5195|-28
Shumerlya||RU|5550|4641
Matinhos||BR|-2583|-4854
Usilampatti||IN|997|7779
La Barca||MX|2029|-10254
Baturité|Baturite|BR|-433|-3888
Victoria Falls||ZW|-1793|2583
Puzhathi||IN|1190|7539
Rājāsan|Rajasan|BD|2385|9027
Presidente Venceslau||BR|-2188|-5184
Tchéboa|Tcheboa|CM|903|1318
Ōzu|Ozu|JP|3288|13087|Kumamoto
Praya||ID|-871|11627
Saint Cloud||US|2825|-8128|Florida
Briton Ferry||GB|5163|-382
Hoddesdon||GB|5176|-1
Perunād|Perunad|IN|895|7664
N’diareme limamoulaye|N'diareme limamoulaye|SN|1478|-1738
Tamura||JP|3743|14060
Xã Long Hải|Xa Long Hai|VN|1039|10724
Kāramadai|Karamadai|IN|1124|7696
Lębork|Lebork|PL|5454|1775
Tunceli||TR|3910|3954
Bridlington||GB|5408|-19
Akçakoca|Akcakoca|TR|4109|3112
Nusle||CZ|5006|1444
Giddalūr|Giddalur|IN|1537|7893
La Porte||US|2967|-9502|Texas
Milange||MZ|-1610|3577
Ndouci||CI|586|-476
Tortosa||ES|4081|52
Puqiakeqi||CN|3732|7971
San Pablo Autopan||MX|1936|-9966
Atmakūr|Atmakur|IN|1588|7859
Pāppinisshēri|Pappinissheri|IN|1196|7534
Iyo||JP|3375|13270
Promissão|Promissao|BR|-2154|-4986
Poço Redondo|Poco Redondo|BR|-980|-3768
Juara||BR|-1126|-5752
Heqiao||CN|3445|11690
Vijāpur|Vijapur|IN|2356|7275
Āq Qalā|Aq Qala|IR|3701|5446
Laranjal do Jari||BR|-83|-5251
Alhaurín de la Torre|Alhaurin de la Torre|ES|3666|-456
Tangkak||MY|227|10255
Bell Ville||AR|-3263|-6269
Prince Albert||CA|5320|-10577
Rāwatsār|Rawatsar|IN|2927|7440
Moussoro||TD|1364|1649
Barneveld||NL|5214|558
Magaria||NE|1300|891
Korsakov||RU|4663|14278
Tiassalé|Tiassale|CI|590|-482
Ieper||BE|5085|289
Dubrājpur|Dubrajpur|IN|2379|8738
Panjakent||TJ|3950|6761
La Asunción|La Asuncion|VE|1103|-6386
Carini||IT|3813|1318
Greven||DE|5209|759
Goryachevodskiy||RU|4402|4309
El Affroun||DZ|3647|263
Smarhoń|Smarhon|BY|5448|2640
Slavuta||UA|5030|2687
Fāyīd|Fayid|EG|3031|3231
Samut Songkhram||TH|1341|10000
Karumattampatti||IN|1111|7718
Zalinjay||SD|1291|2347
Ciudad Melchor Múzquiz|Ciudad Melchor Muzquiz|MX|2788|-10152
University City||US|3866|-9031
A Yun Pa||VN|1340|10844
Lage||DE|5199|879
Albany||AU|-3503|11788
Jalālābād|Jalalabad|IN|2773|7966|Uttar Pradesh
Sopot||PL|5444|1856
Helsingør|Helsingor|DK|5604|1261
Ubajara||BR|-385|-4092
Ouro Preto do Oeste||BR|-1075|-6222
Sabanagrande||CO|1079|-7476
New Amsterdam||GY|625|-5752
Notsé|Notse|TG|695|117
Nanuque||BR|-1784|-4035
Jaguariaíva|Jaguariaiva|BR|-2424|-4971
Yecla||ES|3861|-111
Charqueadas||BR|-2995|-5163
Māranchēri|Marancheri|IN|1074|7597
Parnarama||BR|-568|-4309
Diriamba||NI|1186|-8624
Prado||BR|-1734|-3922
Romans-sur-Isère|Romans-sur-Isere|FR|4505|507
Xangongo||AO|-1674|1497
Podaturpet||IN|1328|7949
Gero||JP|3580|13723
Denai Alam||MY|316|10152
Sibu Jaya||MY|224|11197
Alam Damai||MY|306|10174
Bukit Kerinchi||MY|311|10167
Oke Ila||NG|795|498
Malakwal City||PK|3255|7321
Shu‘fāţ|Shu'fat|PS|3182|3523
Oeiras||PT|3869|-931
Arima||TT|1064|-6128
Magu||TZ|-259|3345
Shtime||XK|4243|2104
Podujeva||XK|4291|2119
Dragash||XK|4203|2065
Uelzen||DE|5296|1057
Curralinho||BR|-181|-4980
Smíchov|Smichov|CZ|5007|1440
Nishihara||JP|2625|12774
Marijampolė|Marijampole|LT|5456|2335
Mlimba||TZ|-880|3582
Yizhuang||CN|3416|11759
Padre Bernardo||BR|-1517|-4828
Niquelândia|Niquelandia|BR|-1447|-4846
Baiyang||CN|3082|10861
Changling||CN|3077|10848|Chongqing
Shāhābād|Shahabad|IN|2857|7901|Uttar Pradesh
Ez Zahra||TN|3675|1031
Kaizu||JP|3520|13664
Chipinge||ZW|-2019|3262
Mafinga||TZ|-725|3507|Iringa
Garoua||CM|930|1340
Gul’kevichi|Gul'kevichi|RU|4535|4069
Al Burayj||PS|3144|3440
Hoogvliet||NL|5186|436
Khangah Dogran||PK|3183|7362
Yepocapa||GT|1450|-9095
Sungai Lalang||MY|570|10051
Peruvallur||IN|1110|7593
Arzano||IT|4091|1427
Rairangpur||IN|2227|8617
Sīrkāzhi|Sirkazhi|IN|1124|7974
San Pedro Alcántara|San Pedro Alcantara|ES|3649|-499
Qīdar|Qidar|IR|3611|4859
Djamaa||DZ|3353|599
Saint-Raphaël|Saint-Raphael|FR|4342|677
Santa Cruz||CL|-3464|-7137
Miaoyu||CN|3087|10965
Wedel||DE|5358|970
Simav||TR|3909|2898
Upper Arlington||US|3999|-8306
Torrington||US|4180|-7312
Kichha||IN|2891|7952
Tianzhong||TW|2386|12059
Jalajala||PH|1435|12132
Piskent||UZ|4090|6935
Date||JP|4247|14087|Hokkaido
Accrington||GB|5375|-236
Saint-Leu||RE|-2117|5529
Cieza||ES|3824|-142
Kahoku||JP|3676|13671
Chambishi||ZM|-1263|2805
Dedza||MW|-1438|3433
San Isidro||CR|937|-8370
Azogues||EC|-274|-7885
Sabana de Mendoza||VE|943|-7077
Bernau bei Berlin||DE|5268|1359
Vijayapura||IN|1330|7780|Karnataka
Sōma|Soma|JP|3779|14093
Newala||TZ|-1093|3930
Saïoua|Saioua|CI|649|-628
Inver Grove Heights||US|4485|-9304
Spišská Nová Ves|Spisska Nova Ves|SK|4894|2056
Tuttlingen||DE|4798|882
São José do Belmonte|Sao Jose do Belmonte|BR|-786|-3876
Cumberland||US|4197|-7143|Rhode Island
Curumaní|Curumani|CO|920|-7354
Kathu||TH|792|9833
Bayview-Hunters Point||US|3773|-12238
La Unión|La Union|PE|-540|-8074
Sinop||TR|4203|3516
Rivadavia||AR|-3319|-6846
Hebbagodi||IN|1283|7768
Bentley||GB|5353|-115
Chēmanchēri|Chemancheri|IN|1140|7572
Erāttupetta|Erattupetta|IN|969|7678
Ixmiquilpan||MX|2048|-9922
Pleasant Hill||US|3795|-12206
Eruwa||NG|754|342
Rāmdurg|Ramdurg|IN|1595|7530
Selama||MY|522|10069
Rishton||UZ|4036|7128
Taikoo Shing||HK|2229|11422
Aqsay||KZ|5117|5300
Pontault-Combault||FR|4880|261
Vidin||BG|4399|2288
Atbasar||KZ|5181|6836
Stow||US|4116|-8144
Lauderdale Lakes||US|2617|-8021
Ninove||BE|5083|403
Santa Fé do Sul|Santa Fe do Sul|BR|-2021|-5093
La Vergne||US|3602|-8658
Targovishte||BG|4325|2657
Lanciano||IT|4223|1439
Winter Springs||US|2870|-8131
Uddevalla||SE|5835|1194
Merseburg||DE|5135|1199
Six-Fours-les-Plages||FR|4309|582
Narang Mandi||PK|3190|7452
Rapperswil||CH|4723|882
Jāmadoba|Jamadoba|IN|2372|8640
Joliette||CA|4602|-7342
Périgueux|Perigueux|FR|4519|71
Amnat Charoen||TH|1586|10463
Dungun||MY|478|10342
Dupnitsa||BG|4226|2312
Mokambo||CD|-1243|2835
Beja||PT|3801|-786
Bromsgrove||GB|5234|-206
Yau Tong||HK|2230|11424
Aznakayevo||RU|5486|5308
Merritt Island||US|2836|-8069
Lichfield||GB|5268|-183
Gorinchem||NL|5184|497
Humansdorp||ZA|-3403|2477
Janīn|Janin|PS|3246|3530
Safidon||IN|2941|7667
Aurillac||FR|4493|244
Al Waqf||EG|2609|3242
Theunissen||ZA|-2841|2670
Tudela||ES|4206|-160
Teresa||PH|1456|12122
Uster||CH|4735|872
Awa||JP|3409|13428
Sitten||CH|4623|736
Ojiya||JP|3730|13880
Czechowice-Dziedzice||PL|4991|1900
La Guardia||VE|1100|-6402
West Little River||US|2586|-8024
Geel||BE|5117|499
Kutum||SD|1420|2467
Brunswick||US|4124|-8184|Ohio
Azuqueca de Henares||ES|4057|-327
La Vela de Coro||VE|1146|-6957
Rheinfelden||DE|4756|779
Tādif|Tadif|SY|3635|3753
Abinsk||RU|4487|3816
Cartierville||CA|4553|-7370
Bolārum|Bolarum|IN|1756|7835
Homagama||LK|684|8000
Bareli||IN|2300|7823
Al Maḩmūdīyah|Al Mahmudiyah|EG|3118|3052
Huangdi||CN|3881|7745
Erāmala|Eramala|IN|1169|7559
Ti Port-de-Paix||HT|1993|-7283
Itapemirim||BR|-2101|-4083
Taoyuan||CN|2623|10056|Yunnan
Rio Pardo||BR|-2999|-5238
Shikārpūr|Shikarpur|IN|2828|7801
Haitou||CN|1951|10895
Namerikawa||JP|3676|13736
Sankeshwar||IN|1626|7448
Fraccionamiento Real Palmas||MX|2590|-10016
Boca do Acre||BR|-875|-6740
Guxi||CN|3033|10587
San Dimas||US|3411|-11781
Salgótarján|Salgotarjan|HU|4810|1980
Okunoya||JP|3628|14042
Mascouche||CA|4575|-7360
Mirabel||CA|4565|-7408
Esposende||PT|4154|-878
Monroe||US|3499|-8055|North Carolina
Bejuma||VE|1017|-6826
Queen Creek||US|3325|-11163
Pīrgaaj|Pirgaaj|BD|2586|8836
Caivano||IT|4096|1431
San Miguel Topilejo||MX|1920|-9914
Úbeda|Ubeda|ES|3801|-337
San José de Metán|San Jose de Metan|AR|-2550|-6497
Santa Cruz del Sur||CU|2072|-7800
Steinfurt||DE|5215|734
Uden||NL|5166|562
Barcellona Pozzo di Gotto||IT|3815|1521
Kaneohe||US|2140|-15780
Nakhon Phanom||TH|1741|10478
Gahanna||US|4002|-8288
Malakwal||PK|3255|7321
Curridabat||CR|991|-8404
Leawood||US|3897|-9462
Swadlincote||GB|5277|-156
Dinskaya||RU|4522|3923
Mildura||AU|-3419|14216
Thabazimbi||ZA|-2459|2741
Bājitpur|Bajitpur|BD|2422|9095
Yeonil||KR|3600|12932
Nakamura||JP|3298|13293
Ōizumi-gakuenchō|Oizumi-gakuencho|JP|3577|13959
Tage'erqi||CN|3855|7726
Karjat||IN|1891|7332
Wujia||CN|2963|10539|Chongqing
Maddaloni||IT|4104|1438
Burriana||ES|3989|-8
Jangheung||KR|3468|12691
Satun||TH|662|10007
Owasso||US|3627|-9585
Longqiao||CN|2971|10729
Baltiysk||RU|5465|1991
Derry Village||US|4289|-7131
Sighișoara|Sighisoara|RO|4622|2479
Bakhtiyārpur|Bakhtiyarpur|IN|2546|8553
Tibiri||NE|1356|705
Sundbyberg||SE|5936|1797
Bagasra||IN|2149|7096
Tecpán Guatemala|Tecpan Guatemala|GT|1476|-9099
Bāft|Baft|IR|2923|5660
Mandaguari||BR|-2352|-5168
Makouda||DZ|3679|406
Capela||BR|-1050|-3705|Sergipe
Karabulak||RU|4331|4490
Wuying||CN|3501|10590
Villiappally||IN|1162|7563
Logīya|Logiya|ET|1173|4098
Trëkhgornyy|Trekhgornyy|RU|5482|5845
Zhmerynka||UA|4904|2811
Sassandra||CI|495|-609
Cahul||MD|4590|2820
Miercurea-Ciuc||RO|4635|2580
Uonuma||JP|3724|13896
Halle||BE|5073|423
Třebíč|Trebic|CZ|4921|1588
Aymanam||IN|961|7650
Gerāsh|Gerash|IR|2767|5414
Neuilly-sur-Marne||FR|4885|255
Frankston East||AU|-3813|14513
Orange||US|4077|-7423|New Jersey
Nurlat||RU|5443|5081
Central Islip||US|4079|-7320
Lianhua||CN|3506|10579
San Vicente||CR|996|-8405
San Vicente de Moravia||CR|996|-8405
Paz de Ariporo||CO|588|-7189
Adrano||IT|3766|1483
Bela Vista de Goiás|Bela Vista de Goias|BR|-1697|-4895
Hoboken||BE|5118|435
Ye||MM|1525|9786
Gorizia||IT|4594|1362
Victoriaville||CA|4605|-7197
Char Bhadrāsan|Char Bhadrasan|BD|2331|9023
Zharkent||KZ|4417|8001
Ungheni||MD|4721|2780
Minas de Matahambre||CU|2259|-8395
Kuji||JP|4019|14177
Brant||CA|4313|-8035
Balingen||DE|4828|885
’Aïn Merane|'Ain Merane|DZ|3616|97
Norristown||US|4012|-7534
Rio Negro||BR|-2611|-4980
Itaporanga d'Ajuda||BR|-1100|-3731
Tucacas||VE|1079|-6833
Margate||ZA|-3086|3037
Elmina||GH|508|-135
Ostrogozhsk||RU|5087|3908
Macuelizo||HN|1531|-8854
Nong Bua Lamphu||TH|1720|10244
Paxtaobod||UZ|4093|7250
Angamāli|Angamali|IN|1019|7639
Empoli||IT|4372|1095
Boyarka||UA|5032|3030
Mechraa Bel Ksiri||MA|3457|-596
Gotō|Goto|JP|3268|12881
Nema Kunku||GM|1325|-1588
São Domingos do Maranhão|Sao Domingos do Maranhao|BR|-558|-4439
Villianur||IN|1191|7976
Pila||PH|1423|12136
Maravatío de Ocampo|Maravatio de Ocampo|MX|1989|-10044
Miramar||AR|-3827|-5784
Porsgrunn||NO|5914|966
Cherchell||DZ|3660|219
Liévin|Lievin|FR|5042|278
Agen||FR|4420|62
Seelze||DE|5240|959
Lālsot|Lalsot|IN|2656|7633
Mehidpur||IN|2349|7566
Kondopoga||RU|6220|3427
Ferreñafe|Ferrenafe|PE|-664|-7979
Felling||GB|5495|-157
Ōdachō-ōda|Odacho-oda|JP|3519|13251
Hirara||JP|2480|12530
Mãe do Rio|Mae do Rio|BR|-205|-4755
Police||PL|5355|1457
São Joaquim de Bicas|Sao Joaquim de Bicas|BR|-2005|-4427
Kaoma||ZM|-1478|2480
Barra Bonita||BR|-2249|-4856
Hādīshahr|Hadishahr|IR|3885|4566
Sainte-Marie||RE|-2090|5555
Cottonwood Heights||US|4062|-11181
Gojō|Gojo|JP|3435|13570
Soyāgaon|Soyagaon|IN|2055|7451
Tábor|Tabor|CZ|4941|1466
Ranipur||PK|2729|6851
Kinel’|Kinel'|RU|5323|5063
Chalinze||TZ|-664|3835
Gallatin||US|3639|-8645
Afurada de Baixo||PT|4114|-865
Formigine||IT|4457|1085
Same||TZ|-407|3773
Sāngola|Sangola|IN|1744|7519
Tsuma||JP|3210|13140
Kangasala||FI|6146|2408
Manapla||PH|1096|12312
Mātuail|Matuail|BD|2371|9046
Czeladź|Czeladz|PL|5032|1908
Wavre||BE|5072|460
Staraya Russa||RU|5800|3136
Isingiro||UG|-87|3083
Xinmiao||CN|2966|10705
Kunwi||KR|3623|12857
Houma||US|2960|-9072
Franconville||FR|4898|223
Rubidoux||US|3400|-11741
Sāqultah|Saqultah|EG|2666|3167
Sertânia|Sertania|BR|-807|-3726
Nova Cruz||BR|-648|-3543
Lautaro||CL|-3853|-7244
São Desidério|Sao Desiderio|BR|-1236|-4497
Vedaraniyam||IN|1037|7985
Bimbila||GH|885|6
Alghero||IT|4056|832
Kochani||MK|4192|2241
Utmanzai||PK|3419|7176
Zhelou||CN|2497|10582
Beruwala||LK|648|7998
Aoji-ri||KP|4252|13040
Varberg||SE|5711|1225
Göksun|Goeksun|TR|3802|3650
Kuruvattūr|Kuruvattur|IN|1134|7584
Katsuren-haebaru||JP|2633|12787
Blagoveshchensk||RU|5504|5598|Bashkortostan Republic
Mahrīz|Mahriz|IR|3158|5444
San Nicolas||PH|1817|12060
Pórticos de San Antonio|Porticos de San Antonio|MX|3244|-11703
Atami||JP|3509|13905
Starokostyantyniv||UA|4976|2721
Mugnano di Napoli||IT|4091|1421
Saraqib||SY|3586|3681
Serra do Ramalho||BR|-1354|-4358
Ferdowsīyeh|Ferdowsiyeh|IR|3560|5106
Douz||TN|3347|902
Collinwood||US|4156|-8157
Razzakov||KG|3984|6953
Muddebihāl|Muddebihal|IN|1634|7613
Victoria||HN|1494|-8739
Çay|Cay|TR|3859|3103
Pangururan||ID|261|9870
Glendale Heights||US|4191|-8806
Navāpur|Navapur|IN|2116|7379
Naranjito||EC|-217|-7946
Ladispoli||IT|4195|1208
Bayt al Faqīh|Bayt al Faqih|YE|1452|4332
Pioltello||IT|4550|933
Goiatuba||BR|-1801|-4935
Gelemso||ET|882|4052
Ābīy Ādī|Abiy Adi|ET|1356|3897
Zaida||PK|3406|7247
Meppen||DE|5269|729
Ambatolampy||MG|-1938|4742
Ấp Long Thạnh|Ap Long Thanh|VN|1076|10527
San Antero||CO|937|-7576
Herrenberg||DE|4860|887
Khāchrod|Khachrod|IN|2342|7528
Butte||US|4600|-11253
Rehoboth||NA|-2332|1709
Pandaan||ID|-765|11269
Dana Point||US|3347|-11770
Curaçá|Curaca|BR|-899|-3991
Imishli||AZ|3987|4806
Gafargaon||BD|2443|9056
Yanamalakuduru||IN|1649|8067
Benton||US|3456|-9259
Malajkhand||IN|2205|8072
Szekszárd|Szekszard|HU|4635|1871
Vestavia Hills||US|3345|-8679
Oświęcim|Oswiecim|PL|5003|1921
Totton||GB|5092|-149
La Presa||US|3271|-11700
Ágioi Anárgyroi|Agioi Anargyroi|GR|3803|2372
Dzierżoniów|Dzierzoniow|PL|5073|1665
Râs el Aïoun|Ras el Aioun|DZ|3567|565
Oakton||US|3888|-7730
Caja Seca||VE|914|-7107
Vapi INA||IN|2036|7293
São Luís de Montes Belos|Sao Luis de Montes Belos|BR|-1652|-5037
Kunigal||IN|1302|7703
Rovereto||IT|4589|1104
Sambir||UA|4952|2320
Kadūr|Kadur|IN|1355|7601
Tobelo||ID|173|12801
Chelambra||IN|1115|7587
Xintian||CN|3070|10840|Chongqing
Hamīrpur|Hamirpur|IN|2596|8015|Uttar Pradesh
Águilas|Aguilas|ES|3741|-158
Slavgorod||RU|5300|7865
Bordj Ghdir||DZ|3590|490
Risod||IN|1998|7679
Kokrajhar||IN|2640|9027
Nawābganj|Nawabganj|IN|2854|7963|Uttar Pradesh
Kālka|Kalka|IN|3084|7694
Fusō|Fuso|JP|3536|13691
Irvine||GB|5562|-466
Đông Phú|GJong Phu|VN|1567|10822
Papenburg||DE|5308|742
Zhuxi||CN|2954|10567|Chongqing
San Juan Nepomuceno||CO|995|-7508
Palmeira||BR|-2543|-5001
Remedios||CU|2249|-7955
Mawlamyinegyunn||MM|1638|9526
Rio Preto da Eva||BR|-270|-5970
Kāgal|Kagal|IN|1658|7432
Kempen||DE|5136|642
Ahuachapán|Ahuachapan|SV|1392|-8984
Guaratuba||BR|-2588|-4857
Bako||ET|578|3657
Rolleston||NZ|-4358|17238
Argyroúpoli|Argyroupoli|GR|3791|2375
Fereydūn Kenār|Fereydun Kenar|IR|3668|5252
Pārassāla|Parassala|IN|834|7715
Chester||US|3985|-7536|Pennsylvania
Cullinan||ZA|-2567|2852
Almeirim||BR|-152|-5258
Bodø|Bodo|NO|6728|1438
Portão|Portao|BR|-2970|-5124
Quinchía|Quinchia|CO|534|-7573
Titlāgarh|Titlagarh|IN|2029|8315
Kushva||RU|5829|5975
Ranam||KP|4171|12968
Mount Vernon||US|4842|-12233|Washington
Anloga||GH|579|90
Aragua de Barcelona||VE|946|-6483
Piombino||IT|4293|1053
Biharamulo||TZ|-263|3131
Coatzintla||MX|2049|-9747
Salto||AR|-3429|-6025
Begamganj||IN|2360|7834
Nagalapuram||IN|1339|7980
Aliaga||PH|1550|12084
Jāmkhed|Jamkhed|IN|1874|7531
Salisbury||US|3567|-8047|North Carolina
Geldern||DE|5152|632
Asilah||MA|3547|-603
Pomerode||BR|-2674|-4918
Fatehpur||IN|2717|8121|Uttar Pradesh
Almada||PT|3868|-916
Dīvāndarreh|Divandarreh|IR|3591|4702
Riviera Beach||US|2678|-8006
Ust’-Dzheguta|Ust'-Dzheguta|RU|4408|4198
Cazombo||AO|-1190|2290|Moxico
Cazombo||AO|-873|1537|Cuanza Norte
Fadhigaradle||ET|618|4530
Āykel|Aykel|ET|1255|3707
Neefkuceliye||ET|655|4539
Lushoto||TZ|-478|3828
Kramatorsk||UA|4873|3757
Itaíba|Itaiba|BR|-895|-3742
Liushan||CN|3645|11876
Letchworth Garden City||GB|5198|-23
Auderghem||BE|5082|443
Longfeng||CN|2982|10643|Chongqing
Kornwestheim||DE|4886|919
Lüfeng|Luefeng|CN|2986|10597
Dipayal||NP|2926|8094
Orangevale||US|3868|-12123
Elampalloor||IN|896|7667
Oswego||US|4168|-8835|Illinois
Yawa||CN|3741|7951
Jayamkondacholapuram||IN|1121|7936
Matões|Matoes|BR|-552|-4320
Eldorado dos Carajás|Eldorado dos Carajas|BR|-610|-4936
Ahouanou||CI|551|-486
El Mirage||US|3361|-11232
Somanda||TZ|-337|3395
Tabount||MA|3090|-692
West Lake Sammamish||US|4758|-12210
Ocotal||NI|1363|-8647
Chelmsford||US|4260|-7137
Tudiyalūr|Tudiyalur|IN|1108|7694
Ālankōd|Alankod|IN|1075|7603
Bay City||US|4359|-8389|Michigan
Jülich|Juelich|DE|5092|636
Quthing||LS|-3040|2770
Tōon|Toon|JP|3379|13289
Shāhpura|Shahpura|IN|2739|7596|Rajasthan
Réo|Reo|BF|1232|-247
Nacogdoches||US|3160|-9466
Shrewsbury||US|4230|-7171
McMinnville||US|4521|-12320
Dakota Ridge||US|3962|-10514
Moose Jaw||CA|5040|-10553
Chorley||GB|5365|-262
Zuwarah||LY|3293|1208
Leer||DE|5323|746
Navan||IE|5365|-668
IJsselstein||NL|5202|504
Wushan||CN|3625|11884|Shandong
Sabá|Saba|HN|1547|-8625
Itiúba|Itiuba|BR|-1069|-3985
Wakkanai||JP|4541|14167
Nagua||DO|1938|-6985
Elayavur||IN|1189|7541
Ceerigaabo||SO|1062|4737
Dalton||US|3477|-8497
Guledagudda||IN|1605|7579
Baclaran||PH|1453|12099
Wembesi||ZA|-2905|2978
Corinto||CO|317|-7626
Beni Tamou||DZ|3654|282
Bicester||GB|5190|-115
Haywards Heath||GB|5100|-10
Olney||US|3915|-7707
Whittlesea||ZA|-3218|2682
North Providence||US|4185|-7147
Miguel Alves||BR|-417|-4290
Nzega||RW|-248|2956
Hadjout||DZ|3651|241
Iramallūr|Iramallur|IN|1006|7657
Kandoeng||KH|1129|10484
Strumica||MK|4144|2264
Limburg an der Lahn||DE|5038|805
Luuq||SO|380|4254
Parras de la Fuente||MX|2544|-10218
Newark||US|3968|-7575|Delaware
Oak Hill||US|3893|-7740
Hikiso||JP|3454|13574
Deer Park||US|2971|-9512|Texas
Tai Kok Tsui||HK|2232|11416
Madruga||CU|2291|-8186
Villajoyosa||ES|3851|-23
Casalecchio di Reno||IT|4448|1127
Olivais||PT|3877|-911
Piro||IN|2533|8440
Akwatia||GH|604|-81
Knokke-Heist||BE|5135|327
Concórdia do Pará|Concordia do Para|BR|-200|-4795
Guskhara||IN|2349|8773
Bla||ML|1295|-576
Braço do Norte|Braco do Norte|BR|-2828|-4917
Shuangjiang||CN|3022|10575|Chongqing
General Mariano Alvarez||PH|1429|12100
Antiguo Cuscatlán|Antiguo Cuscatlan|SV|1366|-8925
Azzaba||DZ|3674|711
Puerto Rico||CO|191|-7516
Nowy Targ||PL|4948|2003
Umreth||IN|2270|7312
Penticton||CA|4948|-11959
Caracal||RO|4412|2435
Américo Brasiliense|Americo Brasiliense|BR|-2172|-4810
Narsīpatnam|Narsipatnam|IN|1767|8261
Gurupá|Gurupa|BR|-140|-5164
Bahjoi||IN|2840|7863
Jaguarari||BR|-1026|-4020
Várzea da Palma|Varzea da Palma|BR|-1760|-4473
Holland||US|4279|-8611
Dharmābād|Dharmabad|IN|1889|7785
Schio||IT|4571|1136
Baboua||CF|580|1483
San Isidro||MX|1934|-9895
Zacatlán|Zacatlan|MX|1994|-9796
Panadura||LK|671|7990
Kashmor||PK|2843|6958
Ylöjärvi|Yloejaervi|FI|6156|2360
Marmaris||TR|3685|2827
Schwedt (Oder)||DE|5306|1428
Sakhnīn|Sakhnin|IL|3287|3530
Jaguaribe||BR|-589|-3862
Barreirinha||BR|-279|-5707
Puebloviejo||CO|1099|-7428
Shuanghekou||CN|3075|10837
Hermosa||PH|1483|12051
Goch||DE|5168|616
Vemalwāda|Vemalwada|IN|1847|7887
Colgong||IN|2526|8723
Kalāleh|Kalaleh|IR|3738|5549
Artëmovskiy|Artemovskiy|RU|5735|6187
Krasnoznamensk||RU|5560|3705
Nakaloke||UG|115|3415
Palmerston||AU|-1249|13098
Mie||JP|3297|13158
L'Aquila||IT|4235|1340
Bāsudebpur|Basudebpur|IN|2112|8673
Sainte-Geneviève-des-Bois|Sainte-Genevieve-des-Bois|FR|4865|232
Juticalpa||HN|1466|-8622
Maubeuge||FR|5028|397
Kuala Tungkal||ID|-82|10346
Kayanza||BI|-292|2963
Pitangueiras||BR|-2101|-4822
Corsico||IT|4543|911
Tabanan||ID|-854|11513
Rājākhera|Rajakhera|IN|2690|7817
Penha||BR|-2677|-4865
Northbrook||US|4213|-8783
Araçoiaba da Serra|Aracoiaba da Serra|BR|-2351|-4761
Colíder|Colider|BR|-1082|-5545
Hilliard||US|4003|-8316
Unión de Reyes|Union de Reyes|CU|2280|-8154
Ono||JP|3598|13649|Fukui
Hailākāndi|Hailakandi|IN|2468|9256
Wenatchee||US|4742|-12031
Puerto Cabezas||NI|1404|-8339
Shōbara|Shobara|JP|3485|13302
Jagatsinghapur||IN|2026|8617
Mount Hagen||PG|-586|14423
Schoten||BE|5125|450
Petrovsk||RU|5231|4539
Fuxing||CN|2982|10656
Katima Mulilo||NA|-1750|2428
Beni Douala||DZ|3662|408
Pitoa||CM|938|1350
Dowlatābād|Dowlatabad|IR|3280|5170
Lebaksiu||ID|-705|10914
Jerantut||MY|394|10236
Higashinozoe||JP|3472|13488
Tangyan||MM|2249|9839
Alipur||PK|2938|7091|Punjab
Peixoto de Azevedo||BR|-1022|-5498
Sonsón|Sonson|CO|571|-7531
Ostfildern||DE|4873|925
West Fargo||US|4687|-9690
Fair Lawn||US|4094|-7413
Maromandia||MG|-1422|4808
Morro do Chapéu|Morro do Chapeu|BR|-1155|-4116
Kennesaw||US|3402|-8462
Labuan||ID|-638|10583
Aïn Taya|Ain Taya|DZ|3679|329
Sicuani||PE|-1427|-7123
Modřany|Modrany|CZ|5001|1441
Ubari||LY|2659|1278
Cachoeira||BR|-1260|-3897
Áno Liósia|Ano Liosia|GR|3808|2370
Lagdo||CM|906|1367
Maruoka||JP|3615|13627
Gevrai||IN|1926|7575
Bitam||GA|208|1150
Sant'Antimo||IT|4094|1423
Bauan||PH|1379|12101
New City||US|4115|-7399
Mussende||AO|-1051|1602
Wednesfield||GB|5260|-209
Long Beach||US|4059|-7366|New York
Caçapava do Sul|Cacapava do Sul|BR|-3051|-5348
Dianra||CI|894|-625
Bāgh|Bagh|PK|3398|7378|Azad Kashmir
Bay||PH|1418|12129
Ospino||VE|930|-6945
Mlonggo||ID|-653|11070
Madikeri||IN|1243|7574
Mulleriyawa||LK|693|7993
Biltine||TD|1453|2093
Fürstenwalde|Fuerstenwalde|DE|5236|1406
Kopāganj|Kopaganj|IN|2602|8357
Chilibre||PA|915|-7962
Ban Ratsada||TH|791|9840
Fürstenfeldbruck|Fuerstenfeldbruck|DE|4818|1125
Richmond||US|3775|-8429|Kentucky
Venaria Reale||IT|4513|763
Acornhoek||ZA|-2459|3109
Olot||ES|4218|249
Ostróda|Ostroda|PL|5370|1996
As Sūkī|As Suki|SD|1332|3388
Třinec|Trinec|CZ|4968|1867
Prachuap Khiri Khan||TH|1182|9978
Erding||DE|4831|1191
Pontevedra||AR|-3475|-5870
Suitland-Silver Hill||US|3885|-7693
Chillum||US|3896|-7699
Bray||IE|5320|-610
Delījān|Delijan|IR|3399|5068
Ribeirão|Ribeirao|BR|-851|-3538
Chamrān|Chamran|IR|3071|4916
Bagnolet||FR|4887|242
Hàm Ninh|Ham Ninh|VN|1018|10405
Bafatá|Bafata|GW|1217|-1466
Severoural’sk|Severoural'sk|RU|6015|5995
Thāna Bhawan|Thana Bhawan|IN|2959|7742
Lagos||PT|3710|-867
Zhangatas||KZ|4356|6973
Jetafe||PH|1015|12415
Pūndri|Pundri|IN|2976|7656
Otjiwarongo||NA|-2046|1665
Vagholi||IN|1858|7398
Ayagoz||KZ|4796|8043
Castelo Branco||PT|3982|-749
Mukah||MY|289|11209
Ikaruga||JP|3483|13458
Foster City||US|3756|-12227
Neuchâtel|Neuchatel|CH|4699|693
Vác|Vac|HU|4778|1914
Almendralejo||ES|3868|-641
San Luis||PH|1504|12079
Urbano Santos||BR|-321|-4340
Watari||JP|3803|14085
Chand Chaur||IN|2573|8579
Mawang||CN|2889|10895
Naudero||PK|2767|6836
Montcada i Reixac||ES|4148|218
Shetan||CN|2999|10762
Fairborn||US|3982|-8402
Menlo Park||US|3745|-12218
Chimbarongo||CL|-3471|-7104
Birmitrapur||IN|2240|8477
Voznesensk||UA|4756|3134
Sitionuevo||CO|1078|-7472
Exu||BR|-751|-3972
Yamanashi||JP|3567|13870
Monteiro||BR|-789|-3712
Cibolo||US|2956|-9823
Chaksu||IN|2661|7595
Bloemhof||ZA|-2765|2561
Yablonovskiy||RU|4499|3894
Campbell River||CA|5002|-12524
Lawndale||US|3389|-11835
Kandana||LK|705|7989
Orodara||BF|1098|-492
La Sebala du Mornag||TN|3668|1029
Sidi Abid||TN|3470|1070
Darsi||IN|1577|7968
Francavilla Fontana||IT|4053|1759
Kizilyurt||RU|4320|4687
Korschenbroich||DE|5119|651
Ciudad Vieja||GT|1452|-9076
Hinesville||US|3185|-8160
Zaidpur||IN|2683|8133
Kolín|Kolin|CZ|5003|1520
Nartkala||RU|4355|4385
Istra||RU|5592|3687
Harrismith||ZA|-2827|2913
Riachão do Jacuípe|Riachao do Jacuipe|BR|-1181|-3939
Bengkayang||ID|83|10944
Epe||NL|5235|598
Waxahachie||US|3239|-9685
Namhkam||MM|2383|9768
Gökdepe|Goekdepe|TM|3816|5796
St. Charles||US|3861|-7692|Maryland
Remuna||IN|2153|8687
Puthenvelikara||IN|1019|7625
Woodridge||US|4175|-8805
Āmli|Amli|IN|2028|7302
Carrollwood||US|2805|-8249
Segezha||RU|6375|3432
El Attaf||DZ|3622|167
Loughton||GB|5243|-257
La Oroya||PE|-1152|-7590
Al Mithnab||SA|2586|4422
Assis Chateaubriand||BR|-2442|-5352
San Sebastián de Mariquita|San Sebastian de Mariquita|CO|520|-7489
Le Port||RE|-2094|5529
Ourilândia do Norte|Ourilandia do Norte|BR|-675|-5108
Shiroishi||JP|3800|14062
Zima||RU|5392|10204
Macuba||RW|-229|2919
Tondano||ID|131|12491
Poconé|Pocone|BR|-1626|-5662
Alcabideche||PT|3873|-941
Kaka||TM|3735|5961
Guaíra|Guaira|BR|-2408|-5425|Paraná
Soo||JP|3165|13099
Santiago Atitlán|Santiago Atitlan|GT|1464|-9123
Anūpgarh|Anupgarh|IN|2919|7321
Beigang||TW|2357|12030
Ziniaré|Ziniare|BF|1258|-130
Dupax Del Norte||PH|1631|12111
Estreito||BR|-656|-4744|Maranhão
São Luiz Gonzaga|Sao Luiz Gonzaga|BR|-2841|-5496
Niangoloko||BF|1028|-492
Dobryanka||RU|5846|5641
João Câmara|Joao Camara|BR|-554|-3582
Mohnyin||MM|2478|9637
Beidou||TW|2387|12052
Shuangfeng||CN|3002|10643
Cravinhos||BR|-2134|-4773
Myszków|Myszkow|PL|5058|1932
Lier||BE|5113|457
Ramotswa||BW|-2487|2587
Calpulalpan||MX|1959|-9857
Çeşme|Cesme|TR|3833|2631
Dietzenbach||DE|5001|878
Vaḩīdīyeh|Vahidiyeh|IR|3571|5147|Tehran
Vaḩīdīyeh|Vahidiyeh|IR|3561|5103|Tehran
Zgorzelec||PL|5115|1501
Salāya|Salaya|IN|2231|6960
Idangansālai|Idangansalai|IN|1163|7799
Verkhniy Ufaley||RU|5605|6023
Kerki||TM|3784|6521
Elk Grove Village||US|4200|-8797
Capim Grosso||BR|-1138|-4001
Maragogi||BR|-901|-3522
Kampong Speu||KH|1145|10452
Saumur||FR|4726|-8
Pekin||US|4057|-8964
Socorro||US|3165|-10630
Kosamba||IN|2146|7296
Kakuda||JP|3797|14077
Gerisek||MY|221|10271
Palmeira das Missões|Palmeira das Missoes|BR|-2790|-5331
Casale Monferrato||IT|4513|845
Araguatins||BR|-565|-4811
Robertson||ZA|-3380|1989
Manghit||UZ|4212|6006
Basavana Bāgevādi|Basavana Bagevadi|IN|1657|7597
Elmont||US|4070|-7371
Hotaka||JP|3634|13788
Khvāf|Khvaf|IR|3457|6014
Biarritz||FR|4348|-156
Aranda de Duero||ES|4167|-369
Muhammadābād|Muhammadabad|IN|2562|8376|Uttar Pradesh
Mtubatuba||ZA|-2842|3218
Cramlington||GB|5509|-159
Trebinje||BA|4271|1834
Xiongjia||CN|3090|10843
Adelanto||US|3458|-11741
Lakhyabad||IN|2367|8667
Tooele||US|4053|-11230
Siaya||KE|6|3429
Fujishiro||JP|3592|14012
Anserma||CO|533|-7579
Golden Glades||US|2591|-8020
Marrero||US|2990|-9010
Baocheng||CN|1864|10970
Villa Bisonó|Villa Bisono|DO|1956|-7088
Chichigalpa||NI|1257|-8703
Koh Kong||KH|1162|10298
Jackson||US|4225|-8440|Michigan
Bayandai||CN|4397|8125
Aya Nagar||IN|2847|7713
Sibiti||CG|-368|1335
Foothill Farms||US|3868|-12135
Gualeguay||AR|-3314|-5931
Thị Trấn Lam Sơn|Thi Tran Lam Son|VN|1990|10541
Umaria||IN|2352|8084
La Ciotat||FR|4317|560
Kirando||TZ|-742|3060
Vyshhorod||UA|5058|3049
Năvodari|Navodari|RO|4432|2860
Laâttaouia|Laattaouia|MA|3184|-731
Primorsko-Akhtarsk||RU|4605|3818
Bom Jardim||BR|-354|-4561|Maranhão
São Lázaro|Sao Lazaro|CN|2220|11355
Bugembe||UG|48|3324
Béoumi|Beoumi|CI|767|-558
Échirolles|Echirolles|FR|4515|571
Catende||BR|-867|-3572
El Arrouch||DZ|3665|684
Englewood||US|3965|-10499|Colorado
Chanderi||IN|2471|7814
Copperas Cove||US|3112|-9790
Minamikyushu||JP|3135|13046
Ajānūr|Ajanur|IN|1234|7509
Prey Veng||KH|1149|10533
Kotovsk||RU|5259|4150
Empangeni||ZA|-2876|3189
Gokwe||ZW|-1820|2893
Manendragarh||IN|2321|8220
Ebbw Vale||GB|5178|-321
Ciudad Sabinas Hidalgo||MX|2650|-10018
Newbury||GB|5140|-132
Brugherio||IT|4555|930
Kamenka||RU|5318|4405
Taiobeiras||BR|-1581|-4223
Yarīm|Yarim|YE|1430|4438
Pivijay||CO|1046|-7462
Itzehoe||DE|5392|952
Didy||MG|-1812|4853
Touros||BR|-520|-3546
Oława|Olawa|PL|5095|1729
Huntington Station||US|4085|-7341
Seaside||US|3661|-12185
Rāmgarh|Ramgarh|IN|2817|7498|Rajasthan
Kearney||US|4070|-9908
Aral||KZ|4680|6166
Redan||US|3374|-8416
Kapit||MY|200|11293
Manitowoc||US|4409|-8766
Bhādāsar|Bhadasar|IN|2831|7429
Asha||RU|5500|5725
North Watford||GB|5168|-39
Zintan||LY|3193|1225
Ambodimanga II||MG|-1727|4917
Qorasuv||UZ|4073|7289
Esik||KZ|4336|7745
Villefranche-sur-Saône|Villefranche-sur-Saone|FR|4599|472
Kahin||CI|691|-763
Pápa|Papa|HU|4733|1747
Ronglong||CN|2944|10545
Goshen||US|4158|-8583
Shawei||CN|2252|11403
Radebeul||DE|5111|1366
Sidi Slimane Echcharaa||MA|3491|-235
Reggane||DZ|2672|17
St. Charles||US|4191|-8831|Illinois
Jukui||CN|3064|10760
El Aouinet||DZ|3587|789
Monaco||MC|4374|742
Calbuco||CL|-4177|-7313
Greenacres City||US|2662|-8013
San Onofre||CO|974|-7553
Kiryas Joel||US|4134|-7417
San Kamphaeng||TH|1874|9912
Itamarandiba||BR|-1786|-4286
Río Grande|Rio Grande|MX|2383|-10303
Ndibène Dahra|Ndibene Dahra|SN|1533|-1548
Imbituva||BR|-2523|-5060
Badr||EG|3014|3172|Cairo
Gyöngyös|Gyongyos|HU|4778|1993
Marks||RU|5171|4675
Motosu||JP|3548|13667
Shingū|Shingu|JP|3371|13043|Fukuoka
Portadown||GB|5442|-644
Jūybār|Juybar|IR|3664|5291
Mutuáli|Mutuali|MZ|-1487|3700
Al Başalīyah Baḩrī|Al Basaliyah Bahri|EG|2515|3272
Srvanampatti||IN|1108|7700
Canicattì|Canicatti|IT|3736|1385
Miranda||VE|1015|-6839
Kapan||AM|3921|4641
Yokadouma||CM|352|1505
Tumbi||TZ|-507|3273
Busesa||UG|63|3360
Patrātu|Patratu|IN|2367|8530
Bhokar||IN|1922|7767
Moninnpébougou|Moninnpebougou|ML|1415|-552
Salisbury||US|3836|-7560|Maryland
Douglasville||US|3375|-8475
Warrnambool||AU|-3838|14249
Cheb||CZ|5008|1237
Aguaí|Aguai|BR|-2206|-4698
Nanping||CN|2909|10699|Chongqing
Minamisatsuma||JP|3139|13028
Sakumona||GH|562|-5
Farafenni||GM|1357|-1560
Security-Widefield||US|3875|-10471
Mira Taglio||IT|4543|1213
’Aïn el Melh|'Ain el Melh|DZ|3484|416
Bairro Novo||PT|4154|-841
Sānchor|Sanchor|IN|2475|7177
General Tinio||PH|1535|12105
Brighouse||GB|5370|-178
Kurumbapet||IN|1194|7977
Campi Bisenzio||IT|4382|1113
Achim||DE|5301|903
Tanggulangin||ID|-750|11270
Feteşti|Fetesti|RO|4438|2783
Vitória do Mearim|Vitoria do Mearim|BR|-346|-4487
Tanguá|Tangua|BR|-2273|-4271
Wuhe||CN|2486|9867
Kaimganj||IN|2755|7934
Kaélé|Kaele|CM|1011|1445
Yorii||JP|3612|13919
Oeiras do Pará|Oeiras do Para|BR|-200|-4985
Buyo||CI|628|-700
University Place||US|4724|-12255
Awlād Şaqr|Awlad Saqr|EG|3093|3170
Motherwell||GB|5579|-399
Bāmaur|Bamaur|IN|2634|7810
Heilbron||ZA|-2728|2797
Pagani||IT|4074|1461
Jānjgīr|Janjgir|IN|2201|8258
Egra||IN|2190|8754
Guofu||CN|2885|10660
Bogo||CM|1073|1461
Lukaya||UG|-11|3185
Eunos||SG|132|10390
Pullman||US|4673|-11718
Sneek||NL|5303|566
Pilar||PY|-2686|-5831
Igrejinha||BR|-2957|-5079
Bihārīganj|Bihariganj|IN|2573|8699
Pombal||BR|-677|-3780
Dikhil||DJ|1110|4237
Thị Trấn Phố Lu|Thi Tran Pho Lu|VN|2232|10419
Teutônia|Teutonia|BR|-2945|-5181
Ticul||MX|2040|-8953
Arraial do Cabo||BR|-2297|-4203
Gorna Oryahovitsa||BG|4313|2570
Geleen||NL|5097|583
Kardítsa|Karditsa|GR|3936|2192
Espinho||PT|4101|-864
Abbiategrasso||IT|4540|892
Maassluis||NL|5192|425
Tangjin||KR|3689|12663
Jáltipan de Morelos|Jaltipan de Morelos|MX|1797|-9471
Gdyel||DZ|3578|-43
Lincoln||AR|-3487|-6153
Příbram|Pribram|CZ|4969|1401
Yufu||JP|3320|13138
Asakuchi||JP|3453|13360
Şarkîkaraağaç|Sarkikaraagac|TR|3808|3137
Gudermes||RU|4335|4610
Kameda-honchō|Kameda-honcho|JP|3787|13911
Bealanana||MG|-1454|4875
Abu Suweir-el-Mahatta||EG|3057|3211
Mushābani|Mushabani|IN|2251|8646
Babanūsah|Babanusah|SD|1133|2780
Udaipur||IN|2353|9148|Tripura
Hoi An||VN|1588|10834
Mörfelden-Walldorf|Moerfelden-Walldorf|DE|4999|858
Oyim||UZ|4082|7274
Riccione||IT|4400|1266
Dighwāra|Dighwara|IN|2574|8501
Ngūr|Ngur|IN|2354|9337
Mount Lebanon||US|4036|-8005
Garhākota|Garhakota|IN|2378|7914
Ventspils||LV|5739|2156
Bela Cruz||BR|-305|-4017
LaSalle||CA|4224|-8306
Víctor Rosales|Victor Rosales|MX|2295|-10270
Léré|Lere|TD|964|1422
Windsor||US|4048|-10490|Colorado
Châtenay-Malabry|Chatenay-Malabry|FR|4877|227
Höxter|Hoexter|DE|5178|938
Alabaster||US|3324|-8682
São Sebastião|Sao Sebastiao|BR|-993|-3655|Alagoas
Sungkai||MY|400|10132
Vengola Kizhakkumbāgam|Vengola Kizhakkumbagam|IN|1006|7648
Jiulongshan||CN|3119|10825
Itatiaia||BR|-2250|-4456
Shimoda||JP|3295|13299|Kochi
Wijchen||NL|5181|572
Mamun||IN|3228|7570
Nānjikkottai|Nanjikkottai|IN|1073|7914
Farmers Branch||US|3293|-9690
Oildale||US|3542|-11902
Canavieiras||BR|-1568|-3895
Bijuri||IN|2325|8212
Kholmsk||RU|4705|14205
La Verne||US|3410|-11777
Pivdenne||UA|4662|3110
Maloyaroslavets||RU|5501|3647
Kaïs|Kais|DZ|3549|692
Gevelsberg||DE|5132|734
Winsen||DE|5336|1021
Mason||US|3936|-8431
Mol||BE|5119|512
Åkersberga|Akersberga|SE|5948|1830
Eastpointe||US|4247|-8296
Santana do Acaraú|Santana do Acarau|BR|-346|-4021
Ghugus||IN|1994|7911
Sélibaby|Selibaby|MR|1516|-1218
Yōkaichiba|Yokaichiba|JP|3570|14055
Setharja Old||PK|2721|6847
Gillette||US|4429|-10550
Rorainópolis|Rorainopolis|BR|95|-6042
Lenbe||HT|1971|-7240
Velikiy Ustyug||RU|6076|4631
Atebubu||GH|776|-98
Tārānagar|Taranagar|IN|2867|7503|Rajasthan
Nienburg||DE|5264|922
Valparaiso||US|4147|-8706
Viernheim||DE|4954|858
Midvale||US|4061|-11190
Nepānagar|Nepanagar|IN|2145|7639
Ennepetal||DE|5130|736
Stains||FR|4895|238
Badarganj||BD|2567|8905
Prachin Buri||TH|1405|10137
Shaqlāwah|Shaqlawah|IQ|3640|4433
Bādepalli|Badepalli|IN|1675|7814
Spring Valley||US|4111|-7404|New York
Irituia||BR|-177|-4744
Ōiso|Oiso|JP|3532|13932
Alindao||CF|503|2121
Nautanwa||IN|2743|8342
Pīrzādagūda|Pirzadaguda|IN|1739|7859
Kuroda||JP|3535|13678
Hisua||IN|2483|8542
Shamshabad||IN|1725|7842
Vallabh Vidyanagar||IN|2253|7290
Tamalous||DZ|3684|664
Tenosique||MX|1747|-9142
Cícero Dantas|Cicero Dantas|BR|-1060|-3838
Erraguntla||IN|1464|7854
Rome||US|4321|-7546|New York
Sebdou||DZ|3464|-133
Darwen||GB|5370|-246
Jagna||PH|965|12437
Sik||MY|583|10075
Al Abyār|Al Abyar|LY|3219|2060
Zhoujia||CN|3042|10754
Pinhão|Pinhao|BR|-2570|-5166
Wundwin||MM|2109|9603
Iława|Ilawa|PL|5360|1957
Lola||GN|780|-853
Bahārak|Baharak|AF|3700|7091
Edappāl|Edappal|IN|1078|7601
Aïn Bessem|Ain Bessem|DZ|3629|367
Lewiston||US|4642|-11702|Idaho
Tewulike||CN|4226|8686
Manuguru||IN|1793|8083
Heba||CN|3394|10522
Yongxing||CN|2899|10618|Chongqing
Soro||IN|2128|8669
Coronel Suárez|Coronel Suarez|AR|-3746|-6193
Panguipulli||CL|-3964|-7233
Nagato||JP|3438|13120
In Salah||DZ|2720|248
Rio Branco do Sul||BR|-2519|-4931
Agrigento||IT|3731|1358
Königs Wusterhausen|Koenigs Wusterhausen|DE|5230|1363
Penalva||BR|-329|-4517
Shimada||JP|3276|13079|Kumamoto
Ulliyeri||IN|1145|7577
Yubileyny||RU|5593|3783
Haojiaqiao||CN|3802|10628
Stuhr||DE|5303|875
Karengera||RW|-252|2903
Saoner||IN|2139|7892
Vinces||EC|-156|-7975
Aguilares||AR|-2743|-6561
Muttayyāpuram|Muttayyapuram|IN|875|7813
Bugarama||TZ|-287|3053
Örnsköldsvik|OErnskoeldsvik|SE|6329|1872
Mateur||TN|3704|967
Yanai||JP|3397|13212
Wisbech||GB|5267|16
Manwath||IN|1930|7650
Somma Vesuviana||IT|4087|1444
North Ridgeville||US|4139|-8202
Petersburg||US|3723|-7740
Jeffreys Bay||ZA|-3405|2492
Ṣafādasht|Safadasht|IR|3569|5085
Dhandhuka||IN|2238|7199
Jūjūvādi|Jujuvadi|IN|1277|7779
Boryslav||UA|4929|2343
Mazeikiai||LT|5632|2233
Rethymno||GR|3537|2448
Nueva Italia de Ruiz||MX|1902|-10209
Hatta||IN|2413|7960
Santa Rosa Beach||US|3040|-8623
Cendajuru||BI|-329|3060
Correntina||BR|-1334|-4464
Caucete||AR|-3165|-6828
Howick||ZA|-2948|3023
Desnogorsk||RU|5415|3328
Victoria||CL|-3823|-7233
Shaodian||CN|3413|11843
Jagdīspur|Jagdispur|IN|2547|8442
Ngudu||TZ|-297|3333
Richmond||ZA|-2987|3027
Careiro||BR|-377|-6037
Almora||IN|2960|7966
Thuraiyur||IN|1115|7860
Ken Caryl||US|3958|-10511
Bor||TR|3789|3456
Randallstown||US|3937|-7680
Nouna||BF|1273|-386
Westlake||US|4146|-8192
Granadero Baigorria||AR|-3286|-6072
Awoshi||GH|558|-28
Danderyd||SE|5940|1802
Cambrils||ES|4107|106
Mixia||CN|3845|7725
Villa de San Antonio||HN|1433|-8761
Caicedonia||CO|433|-7583
Santana do Araguaia||BR|-934|-5035
Al-'Ula||SA|2661|3792
Thívai|Thivai|GR|3833|2332
Nova Russas||BR|-471|-4056
Xiasi||CN|3229|10551|Sichuan
Lampertheim||DE|4960|847
Ōharu|Oharu|JP|3517|13682
Kazincbarcika||HU|4825|2063
Kudat||MY|689|11682
Farrokh Shahr||IR|3227|5098
Bangor||US|4480|-6877
Clermont||US|2855|-8177
Lukhovitsy||RU|5498|3904
Saknepalli||IN|1893|7946
Châtillon|Chatillon|FR|4880|229
Gligbeuadji||CI|520|-670
Rayleigh||GB|5159|60
Jaten||ID|-758|11090
Anta||IN|2515|7630
Lakota||CI|585|-568
Zapotlanejo||MX|2062|-10307
Gödöllő|Godollo|HU|4760|1936
Pires do Rio||BR|-1730|-4828
Udomlya||RU|5788|3501
Chocope||PE|-779|-7922
Sun Prairie||US|4318|-8921
Slobodskoy||RU|5873|5017
Mawu||CN|2959|10731
Gajendragarh||IN|1574|7597
Georgetown||US|3821|-8456|Kentucky
Saybag||CN|3715|7966
Jayrūd|Jayrud|SY|3381|3674
Drozhzhino||RU|5552|3759
Xóm Mỹ Xuân|Xom My Xuan|VN|1062|10707
Nuevo Imperial||PE|-1308|-7632
Imperial||PE|-1306|-7635
Futian||CN|3122|10971
Biberach an der Riß|Biberach an der Riss|DE|4809|979
Otavalo||EC|23|-7826
Narsinghgarh||IN|2371|7709
Kalyandurg||IN|1455|7711
Fairbanks||US|6484|-14772
Aki-takata||JP|3467|13268
Dagzê|Dagze|CN|2967|9135
De Aar||ZA|-3065|2401
Comalapa||GT|1474|-9089
Guimba||PH|1566|12077
Wenquan||CN|4718|11995|Inner Mongolia
College Park||US|3898|-7694
Nurota||UZ|4056|6569
Chittūr|Chittur|IN|1070|7675
Vienne||FR|4553|487
Madhapar||IN|2324|6970
Rongjiang||CN|2655|10125
Schiltigheim||FR|4861|775
Boyolangu||ID|-812|11189
Komárno|Komarno|SK|4812|1832|Nitra Region
Komárno|Komarno|SK|4776|1812|Nitra Region
Macia||MZ|-2503|3310
Springville||US|4017|-11161
Chhabra||IN|2466|7684
El Triunfo||EC|-193|-7997
Chalchuapa||SV|1399|-8968
Banī Suwayf al Jadīdah|Bani Suwayf al Jadidah|EG|2903|3111
Actopan||MX|2027|-9894
Natick||US|4228|-7135
Bogdanovich||RU|5678|6205
Gyula||HU|4665|2128
Maşyāf|Masyaf|SY|3507|3634
Itapicuru||BR|-1132|-3823
Zarqān|Zarqan|IR|2977|5272
Trindade||BR|-776|-4027|Pernambuco
Manamadurai||IN|967|7847
Chestermere||CA|5103|-11382
São Gabriel da Palha|Sao Gabriel da Palha|BR|-1902|-4054
Massillon||US|4080|-8152
Guanhães|Guanhaes|BR|-1877|-4293
Tawaramoto||JP|3455|13579
Walla Walla||US|4606|-11834
Weil am Rhein||DE|4759|762
São Bento|Sao Bento|BR|-628|-3775|Paraíba
Huzhai||CN|3467|11701
Ruma||RS|4501|1982
Landskrona||SE|5587|1283
Florence||US|3900|-8463|Kentucky
Kawasan Penempatan Ulu Sungai Benut||MY|175|10328
Kawasan Penempatan Ulu Benut Tiga||MY|175|10328
Kawasan Penempatan Ulu Benut Lima||MY|174|10332
Macuspana||MX|1776|-9260
Meschede||DE|5135|828
Lucera||IT|4151|1534
Fonseca||CO|1089|-7285
Puerto de la Cruz||ES|2842|-1655
Demnate||MA|3173|-701
Paraipaba||BR|-344|-3915
Shaqra||SA|2524|4525
Pyawbwe||MM|2059|9605
Dajin||CN|3151|10845
Andover||US|4523|-9329
Câmara de Lobos|Camara de Lobos|PT|3265|-1698
Yamashita||JP|3357|13370
Hopkinsville||US|3687|-8749
Komagane||JP|3572|13794
Cochrane||CA|5118|-11447
Whitstable||GB|5136|103
Rheinberg||DE|5155|660
Nazaré da Mata|Nazare da Mata|BR|-774|-3523
Namegata||JP|3601|14050
Estrela||BR|-2950|-5197|Rio Grande do Sul
Ts’khinvali|Ts'khinvali|GE|4223|4397
San Narciso||PH|1501|12008
Paris 03 Temple||FR|4886|236
Mascalucia||IT|3757|1505
Ibaté|Ibate|BR|-2195|-4800
Gandu||BR|-1374|-3949
Curtea de Argeş|Curtea de Arges|RO|4513|2467
Ja Ela||LK|707|7989
Kumru||TR|4087|3726
Zaqatala||AZ|4163|4664
Tiruchchendur||IN|850|7812
Ḩarir|Harir|IQ|3655|4435
Wernigerode||DE|5184|1078
Tirat Karmel||IL|3276|3497
Colonia del Sacramento||UY|-3446|-5784
Ahwiaa||GH|676|-159|Ashanti
Ma‘arratmişrīn|Ma'arratmisrin|SY|3601|3667
Centro Familiar la Soledad||MX|2114|-10175
Laramie||US|4131|-10559
Greenville||US|3341|-9106|Mississippi
Bisauli||IN|2831|7894
Coxim||BR|-1851|-5476
Werl||DE|5155|791
Kangayam||IN|1101|7756
Hizume||JP|3955|14117
Anfu||CN|3497|10563|Gansu
São Domingos do Capim|Sao Domingos do Capim|BR|-167|-4777
Laranjeiras do Sul||BR|-2541|-5242
Mannanchōri|Mannanchori|IN|957|7635
Kakching||IN|2450|9398
Les Mureaux||FR|4899|191
Turaiyūr|Turaiyur|IN|1115|7860
Żywiec|Zywiec|PL|4969|1919
La Ligua||CL|-3245|-7123
Bijaynagar||IN|2593|7465
Fajardo||PR|1833|-6565
Ferokh||IN|1118|7584
Palotina||BR|-2428|-5384
Bethel Park||US|4033|-8004
Kamogawa||JP|3510|14010
Sint-Amandsberg||BE|5106|375
Kurtalan||TR|3793|4168
Akçakale|Akcakale|TR|3671|3895
Bernburg||DE|5179|1174
Cookeville||US|3616|-8550
Randolph||US|4216|-7104|Massachusetts
Favara||IT|3732|1366
Oceanside||US|4064|-7364|New York
Danville||US|4012|-8763|Illinois
Campo Alegre||BR|-978|-3635
Ouro Fino||BR|-2228|-4637
Dhāmnod|Dhamnod|IN|2221|7547
Barrinha||BR|-2119|-4816
Helena||US|4659|-11204|Montana
Jora Khurd||IN|2649|7798
Quitilipi||AR|-2687|-6022
Rumbek||SS|681|2968
Bekwai||GH|645|-158
Antsohimbondrona||MG|-1308|4885
Inta||RU|6603|6017
Shunzhou||CN|2662|10055
Holstebro||DK|5636|862
Yeşilli|Yesilli|TR|3734|4082
Huilong||CN|3053|10748|Chongqing
Shepparton||AU|-3638|14540
Pāvugada|Pavugada|IN|1410|7728
Limbiate||IT|4560|913
Fenhe||CN|3114|10952
Aïn Smara|Ain Smara|DZ|3627|650
Eisenhüttenstadt|Eisenhuettenstadt|DE|5215|1465
Naranjal||EC|-268|-7962
Thenhippalam||IN|1113|7588
Quţūr|Qutur|EG|3097|3096
San Pawl il-Baħar|San Pawl il-Bahar|MT|3595|1442
Macau||BR|-512|-3663
São Miguel Arcanjo|Sao Miguel Arcanjo|BR|-2388|-4800
Puerto Iguazú|Puerto Iguazu|AR|-2560|-5457
Nguigmi||NE|1425|1311
Huixtla||MX|1514|-9247
Montgomery Village||US|3918|-7720
Binche||BE|5041|416
Sant Joan Despí|Sant Joan Despi|ES|4137|206
Yamoto||JP|3843|14121
Villaguay||AR|-3187|-5903
Chachapoyas||PE|-623|-7787
Brasília de Minas|Brasilia de Minas|BR|-1621|-4443
Halvad||IN|2302|7118
Nyanza||RW|-235|2975
Le Perreux-sur-Marne||FR|4885|250
Chindumbo||AO|-1195|1447
Meerpet||IN|1732|7853
Zamānia|Zamania|IN|2542|8356
Ciudad Fernández|Ciudad Fernandez|MX|2194|-10001
Manouba||TN|3681|1010
North Olmsted||US|4142|-8192
Casilda||AR|-3304|-6116
Curanilahue||CL|-3748|-7334
Lower Earley||GB|5143|-92
Deeside||GB|5320|-304
Bhatkal||IN|1399|7456
Malkapur||IN|1726|7418|Maharashtra
Kyzyl-Kyya||KG|4026|7213
Itampolo||MG|-2468|4395
Taman Pelangi||MY|243|10268
Midoun||TN|3381|1099
Danai||MM|2636|9672
Djidiouia||DZ|3593|83
Land O' Lakes||US|2822|-8246
Makhdumpur||IN|2507|8497
Lommel||BE|5123|531
Jiangzhuang||CN|3449|11740|Jiangsu
Guyancourt||FR|4877|207
Falmouth||GB|5015|-507
Palaiseau||FR|4872|225
Yawatahama||JP|3346|13243
Sibut||CF|572|1907
Banigbé|Banigbe|BJ|665|271
Barbacha||DZ|3657|497
Longju||CN|3061|10864
Akatsi||GH|613|80
Castro-Urdiales||ES|4338|-322
Medicilândia|Medicilandia|BR|-345|-5289
Nkhotakota||MW|-1293|3430
San Isidro||AR|-2846|-6572|Catamarca
Arfoud||MA|3144|-423
Donskoy||RU|5397|3833
Hajdúböszörmény|Hajduboszormeny|HU|4767|2152
Of||TR|4094|4026
Kimovsk||RU|5397|3854
Shafi Pur Ranhola||IN|2866|7704
Alto Alegre do Pindaré|Alto Alegre do Pindare|BR|-367|-4585
Nísia Floresta|Nisia Floresta|BR|-609|-3521
Guōlèmùdé|Guolemude|CN|3643|9482
Vallentuna||SE|5953|1808
Kampung Kerubong||MY|230|10225
Ivaiporã|Ivaipora|BR|-2425|-5168
Katobu||ID|-483|12273
IJmuiden||NL|5246|461
Nola||CF|352|1605
Bougaa||DZ|3633|509
Znamensk||RU|4858|4573
Maḩallat Damanah|Mahallat Damanah|EG|3107|3150
Tatau||MY|288|11285
Santo Antônio do Tauá|Santo Antonio do Taua|BR|-115|-4813
Xaxim||BR|-2696|-5253
Saint-Dizier||FR|4864|495
Menen||BE|5080|312
’Aïn el Bell|'Ain el Bell|DZ|3434|322
İmamoğlu|Imamoglu|TR|3727|3566
Watertown||US|4237|-7118|Massachusetts
Mamu Kanjan||PK|3083|7280
Neuruppin||DE|5293|1280
Hīt|Hit|IQ|3364|4283
Slagelse||DK|5540|1135
el hed||DZ|3665|477
Punta de Piedras||VE|1090|-6410
Néa Ionía|Nea Ionia|GR|3938|2293|Thessaly
Jāridih|Jaridih|IN|2377|8594
Rasrā|Rasra|IN|2586|8385
Glastonbury||US|4171|-7261
Amlapura||ID|-845|11562
Amlapura city||ID|-845|11561
Oudenaarde||BE|5085|361
Creil||FR|4926|248
Tanchang Chengguanzhen||CN|3404|10439
Fenggao||CN|2943|10568
Saḩar|Sahar|YE|1532|4431
Palmeiras de Goiás|Palmeiras de Goias|BR|-1680|-4993
Borj Cedria||TN|3670|1039
Sādpalli|Sadpalli|IN|1721|8084
Baliwan||CN|3485|10537
Sattur||IN|936|7792
Sharqpur Sharif||PK|3146|7410
Westmont||US|3394|-11830|California
Maur||IN|3008|7525
Privolzhskiy||RU|5141|4605
Ayabe||JP|3530|13525
Anbyŏn-ŭp|Anbyon-up|KP|3904|12752
Hyde Park||US|4226|-7112
Maḩmūdābād|Mahmudabad|IR|3663|5226
Chhota Gobindpur||IN|2275|8626
Ansbach||DE|4930|1059
Remchi||DZ|3506|-143
Emmerich||DE|5184|625
Pekan||MY|348|10340
Thamesmead||GB|5150|12
Sāsvad|Sasvad|IN|1834|7403
Galapagar||ES|4058|-400
Karłowice-Różanka|Karlowice-Rozanka|PL|5114|1704
Alvalade||PT|3875|-914
Santa Rita||VE|1054|-7151
Al Qanţarah|Al Qantarah|EG|3086|3231
Bandar Nabawan||MY|504|11643
Cañete|Canete|CL|-3780|-7338
Garfield||US|4088|-7411
Dasheng||CN|3632|11886|Shandong
Taolin||CN|3580|11953
Ulundi||ZA|-2834|3142
São Luís do Quitunde|Sao Luis do Quitunde|BR|-932|-3556
Nieuw-Vennep||NL|5226|463
Hlukhiv||UA|5168|3392
Shek Lei||HK|2237|11414
Gorodets||RU|5665|4347
El Sombrero||VE|939|-6706
Caucagua||VE|1028|-6638
Vandœuvre-lès-Nancy|Vandoeuvre-les-Nancy|FR|4866|617
Bhera||PK|3248|7291
Aurora do Pará|Aurora do Para|BR|-213|-4756
Yanqi||CN|4206|8657
Kreuztal||DE|5097|799
Milazzo||IT|3822|1524
Kabacan||PH|711|12483
Bale Hawassa||ET|692|3753
Hakonegasaki||JP|3577|13935
Cabrobó|Cabrobo|BR|-851|-3931
Vilavoorkkal||IN|848|7702
Santa Pola||ES|3819|-57
General José de San Martín|General Jose de San Martin|AR|-2654|-5934
Descalvado||BR|-2190|-4762
Viby||DK|5612|1015
Kotma||IN|2320|8198
Urambo||TZ|-507|3205
Bandjoun||CM|538|1041
Al Qaryatayn||SY|3423|3724
Laguna Hills||US|3361|-11771
Tienen||BE|5081|494
Santa Maria Capua Vetere||IT|4108|1425
Momostenango||GT|1504|-9141
Isoka||ZM|-1016|3263
Radolfzell||DE|4774|897
Dursh Khela||PK|3500|7245
Villanueva||CO|528|-7197|Casanare Department
Kottaikuppam||IN|1196|7984
Kiskunfélegyháza|Kiskunfelegyhaza|HU|4671|1984
Katagami||JP|3988|14000
Mariakani||KE|-386|3947
Nakhabino||RU|5585|3718
Megarine||DZ|3319|609
Kavār|Kavar|IR|2921|5269
Fushimi||JP|3511|13890
Jaguaruana||BR|-483|-3778
Leku||ET|687|3844
Allanridge||ZA|-2775|2664
Khaira||IN|1979|7276
Puerto Wilches||CO|735|-7390
West Bend||US|4343|-8818
Tālīkota|Talikota|IN|1647|7631
Uekimachi-mōno|Uekimachi-mono|JP|3290|13069
Amecameca||MX|1912|-9877
Thonon-les-Bains||FR|4637|648
Castelvetrano||IT|3768|1279
Nabīnagar|Nabinagar|BD|2389|9097
Oristano||IT|3990|859
Fianga||TD|991|1514
Willingboro||US|4003|-7487
Puzhal||IN|1316|8020
Hayama||JP|3528|13958
Placas||BR|-387|-5422
Kyauktaga||MM|1749|9698
Chichester||GB|5084|-78
Barros Blancos||UY|-3475|-5600
Morrelgonj||BD|2246|8986
Zhonghe||CN|1974|10934|Hainan
Ibaiti||BR|-2385|-5019
Puerto Cumarebo||VE|1149|-6935
Turilândia|Turilandia|BR|-222|-4531
Angri||IT|4074|1457
Sosnovoborsk||RU|5612|9334
Cicero||US|4318|-7612|New York
Zentsujichó|Zentsujicho|JP|3423|13378
Nantan||JP|3511|13549
Floresta||BR|-860|-3857
Papendrecht||NL|5183|469
San Carlos de Bolívar|San Carlos de Bolivar|AR|-3623|-6112
Barnstaple||GB|5108|-406
Evergem||BE|5111|371
Salqīn|Salqin|SY|3614|3645
Sīdī Bin Zīnah|Sidi Bin Zinah|LY|3289|1199
Youri Kourtéré|Youri Kourtere|NE|1333|225
Kudymkar||RU|5902|5465
Bariri||BR|-2207|-4874
Zégoua|Zegoua|ML|1049|-565
Mchinji||MW|-1380|3288
Raiwind||PK|3125|7422
San Lorenzo||AR|-2474|-6549|Salta
Lloydminster||CA|5327|-11002
Mundelein||US|4226|-8800
Kalpatta||IN|1161|7608
Centereach||US|4086|-7310
Rass el Djebel||TN|3722|1013
Kop’ung|Kop'ung|KP|4060|12595
Villanueva||HN|1531|-8799
Béthune|Bethune|FR|5053|264
Cachoeira Paulista||BR|-2266|-4501
Windsor||GB|5148|-60
Cananea||MX|3098|-11030
Cururupu||BR|-183|-4487
Mozhaysk||RU|5550|3603
Obukhiv||UA|5012|3063
Takahashi||JP|3478|13362
Juneau||US|5830|-13442
Hartbeestfontein-A||ZA|-2544|2751
Ambad||IN|1961|7579
Lebohang||ZA|-2638|2892
Gành Hào|Ganh Hao|VN|903|10542
Figuil||CM|976|1396
Ponta de Pedras||BR|-139|-4887
Dade||CN|3121|10834
Anlan||CN|2925|10659
Mount Juliet||US|3620|-8652
Naugatuck||US|4149|-7305
Sijua||IN|2378|8633
Rāhatgarh|Rahatgarh|IN|2379|7839
Zapala||AR|-3890|-7007
Vandavāsi|Vandavasi|IN|1250|7961
Tirumuruganpūndi|Tirumuruganpundi|IN|1116|7731
Kōshū|Koshu|JP|3572|13877
Wudalike||CN|3836|7713
Thanneermukkom||IN|966|7638
Hafnarfjörður|Hafnarfjoerdur|IS|6407|-2194
Vitorino Freire||BR|-429|-4525
San Luis||US|3249|-11478
San Carlos||CL|-3642|-7196
Pankshin||NG|933|944
Sédhiou|Sedhiou|SN|1271|-1556
Confresa||BR|-1064|-5157
Barabinsk||RU|5535|7836
Kita-Akita||JP|4020|14039
Parūr|Parur|IN|1015|7623
Welench’ītī|Welench'iti|ET|867|3943
Prestwich||GB|5353|-228
Sapezal||BR|-1354|-5882
Jiuxian||CN|2986|10620
Bouarfa||MA|3253|-196
Frederico Westphalen||BR|-2736|-5339
Gomoh||IN|2387|8615
Lavras da Mangabeira||BR|-675|-3896
Aldaia||ES|3947|-46
Rahachow||BY|5309|3005
Epsom||GB|5133|-27
Ceylanpınar|Ceylanpinar|TR|3685|4005
Crema||IT|4536|968
Samjiyŏn-ŭp|Samjiyon-up|KP|4180|12832
Elūr|Elur|IN|1007|7628
Stratford||CA|4337|-8095
Michigan City||US|4171|-8690
Mandaguaçu|Mandaguacu|BR|-2335|-5210
Airmadidi||ID|143|12498
Dania Beach||US|2605|-8014
Parambu||BR|-621|-4069
Savé|Save|BJ|803|249
Bandar||ID|205|9975
Kalisizo||UG|-54|3162
Jam||IR|2783|5233
Makiki / Lower Punchbowl / Tantalus||US|2132|-15783
San Javier||ES|3781|-84
San José|San Jose|CR|1095|-8514|Alajuela Province
Bulanık|Bulanik|TR|3909|4227
Pindaré-Mirim|Pindare-Mirim|BR|-361|-4534
Alaminos||PH|1406|12125
Marapong||ZA|-2366|2762
Lewiston Orchards||US|4638|-11698
Chemmumiahpet||IN|1446|7881
Oldenzaal||NL|5231|693
Ajka||HU|4710|1756
Osterholz-Scharmbeck||DE|5323|879
Bale Robe||ET|712|4000
Bektemir||UZ|4121|6933
Mehdia daira de meghila||DZ|3543|176
Arroyomolinos||ES|4027|-392
Côte-Saint-Luc|Cote-Saint-Luc|CA|4547|-7367
Guojia||CN|3130|10848|Chongqing
Lexington||US|4245|-7122|Massachusetts
Nova Mamoré|Nova Mamore|BR|-1040|-6533
Gedera||IL|3181|3478
Jalālpur|Jalalpur|IN|2631|8274
Kharagpur||IN|2512|8656|Bihar
Songo||AO|-735|1485
Navarre||US|3040|-8686
Holly Springs||US|3565|-7883
Maluso||PH|654|12188
Orosháza|Oroshaza|HU|4657|2067
Christchurch||GB|5074|-178
Mangistau||KZ|4369|5132
Río Bueno|Rio Bueno|CL|-4033|-7296
Sri Mādhopur|Sri Madhopur|IN|2747|7560
Novoyavorivs'k||UA|4993|2357
Colomiers||FR|4361|133
Kutoarjo||ID|-772|10991
Maralal||KE|110|3670
Diré|Dire|ML|1626|-340
Lumding Railway Colony||IN|2575|9317
Wenxian Chengguanzhen||CN|3295|10468
Lohmar||DE|5084|721
Wenfeng||CN|3140|10923
Bussum||NL|5227|516
Tandaltī|Tandalti|SD|1302|3187
Rio das Pedras||BR|-2284|-4761
Guarantã do Norte|Guaranta do Norte|BR|-995|-5491
Grand-Zattry||CI|612|-654
Bagre||BR|-190|-5021
Mvomero||TZ|-625|3867
Frankfort||ZA|-2728|2850
Grottaglie||IT|4054|1744
Pilczyce-Kozanów-Popowice Północne|Pilczyce-Kozanow-Popowice Polnocne|PL|5113|1698
Souk et Tnine Jorf el Mellah||MA|3449|-551
Santa Eulària des Riu|Santa Eularia des Riu|ES|3898|153
Cheongsong gun||KR|3643|12906
Kolenté|Kolente|GN|1029|-1244
Huatusco||MX|1915|-9697
Ahmedgarh||IN|3068|7583
Stanley||GB|5487|-170
Al Burayqah||LY|3041|1957
Chītāpur|Chitapur|IN|1712|7708
Eyvān|Eyvan|IR|3383|4631
San José Guadalupe Otzacatipan|San Jose Guadalupe Otzacatipan|MX|1934|-9959
Yby Yaú|Yby Yau|PY|-2297|-5654
Shawnee||US|3533|-9693|Oklahoma
Savonlinna||FI|6187|2888
Jhanjhārpur|Jhanjharpur|IN|2626|8628
Láng Thượng|Lang Thuong|VN|2102|10580
Cô Tô|Co To|VN|1035|10502
Bāqa el Gharbīya|Baqa el Gharbiya|IL|3242|3504
Bandeirantes||BR|-2311|-5037
Jinan-gun||KR|3579|12743
Bahau||MY|281|10240
Galesburg||US|4095|-9037
Osvaldo Cruz||BR|-2180|-5088
Banī Suhaylā|Bani Suhayla|PS|3134|3432
Mehdya||MA|3426|-667
Sarahs||TM|3652|6121
Sakai-nakajima||JP|3627|13925
General Salipada K. Pendatun||PH|683|12472
Carballo||ES|4321|-869
Tracuateua||BR|-108|-4690
Siliana||TN|3608|937
Ţafas|Tafas|SY|3274|3607
Bowling Green||US|4137|-8365|Ohio
Ancien-Prozi||CI|767|-697
Georgsmarienhütte|Georgsmarienhuette|DE|5220|804
Nāspur|Naspur|IN|1885|7946
Kaminokawa||JP|3643|13992
Carangola||BR|-2073|-4203
Ar-Rawḍah|Ar-Rawdah|EG|3132|3176
Dún Laoghaire|Dun Laoghaire|IE|5329|-614
Singānallūr|Singanallur|IN|1100|7703
Unchagao||IN|1670|7427
Guararema||BR|-2342|-4604
Nogent-sur-Marne||FR|4884|248
Karangampel||ID|-646|10845
Esperança|Esperanca|BR|-703|-3586
Bagru||IN|2681|7555
Athis-Mons||FR|4871|239
Nemuro||JP|4332|14557
Des Moines||US|4740|-12232|Washington
Krabi||TH|807|9891
Güstrow|Guestrow|DE|5380|1217
Chūō|Chuo|JP|3559|13850|Yamanashi
Ołbin|Olbin|PL|5112|1705
Bama||BF|1204|-440
Sasaguri||JP|3362|13055
Cheriyamundam||IN|1095|7596
Allapuram||IN|1290|7913
Bittou||BF|1126|-31
Arcos de la Frontera||ES|3675|-581
Villa Regina||AR|-3910|-6708
Barra do Choça|Barra do Choca|BR|-1488|-4058
Songbai||CN|3176|11067
Pontypridd||GB|5160|-334
Al Maḩāwīl|Al Mahawil|IQ|3266|4441
Leioa||ES|4333|-299
Hirado||JP|3337|12955
Wheat Ridge||US|3977|-10508
Kuala Belait||BN|458|11423
Cloppenburg||DE|5285|805
Bembèrèkè|Bembereke|BJ|1023|266
Saint-Georges||CA|4611|-7067
Zhakou||CN|2171|10948
Rāmāpuram|Ramapuram|IN|1310|7918|Andhra Pradesh
Orillia||CA|4461|-7942
Kawambwa||ZM|-979|2908
Thornton-Cleveleys||GB|5387|-302
Chilapa de Álvarez|Chilapa de Alvarez|MX|1759|-9918
Rosera||IN|2575|8603
Ban Khlong Bang Sao Thong||TH|1364|10083
Koungheul||SN|1398|-1480
Valdepeñas|Valdepenas|ES|3876|-338
Podili||IN|1561|7961
Barberà del Vallès|Barbera del Valles|ES|4152|212
Ortaköy|Ortakoey|TR|3874|3404
Ganderkesee||DE|5304|855
Aberdare||GB|5171|-345
Shrīgonda|Shrigonda|IN|1862|7470
Atar||MR|2052|-1305
Pavlovskaya||RU|4614|3979
Viry-Châtillon|Viry-Chatillon|FR|4867|239
Travnik||BA|4423|1767
Kičevo|Kicevo|MK|4151|2096
Kalliyasshēri|Kalliyassheri|IN|1198|7536
Houilles||FR|4892|219
Zhong’ao|Zhong'ao|CN|2976|10567
Merzig||DE|4944|664
Šibenik|Sibenik|HR|4373|1589
Cabadbaran||PH|912|12554
Yengisar||CN|3893|7617
Daocheng||CN|2904|10030
Yaring||TH|687|10137
Florence||US|3303|-11139|Arizona
Tigre||AR|-3443|-5858
Omaezaki||JP|3460|13822
’Aïn Benian|'Ain Benian|DZ|3680|292
Songo||MZ|-1560|3276
Shambu||ET|957|3710
Īteya|Iteya|ET|813|3923
Soissons||FR|4938|332
Likino-Dulevo||RU|5571|3895
Kula||TR|3855|2865
Kannānendal|Kannanendal|IN|996|7814
Pāndharkawada|Pandharkawada|IN|2002|7855
Mankāchar|Mankachar|IN|2553|8986
Bedworth||GB|5248|-147
Katirur||IN|1178|7553
Dyurtyuli||RU|5549|5486
Bugarama||RW|-269|2901
Deggendorf||DE|4884|1296
Liverpool||AU|-3392|15093
Kuçovë|Kucove|AL|4080|1992
Erandol||IN|2092|7533
Valkenswaard||NL|5135|546
Verbania||IT|4592|855
Freha||DZ|3675|432
Adirampattinam||IN|1034|7938
Victoria-Fraserview||CA|4922|-12307
Kuala Kurau||MY|502|10043
Flores da Cunha||BR|-2903|-5118
Caerphilly||GB|5157|-322
Kūrāli|Kurali|IN|3083|7658
Dreux||FR|4874|137
Gurnee||US|4237|-8790
Foya Kamara||LR|836|-1021
Pagaluñgan|Pagalungan|PH|714|12438
Burgdorf||DE|5245|1001
San Giuliano Milanese||IT|4539|929
Pompéu|Pompeu|BR|-1922|-4494
Termoli||IT|4200|1499
Guararapes||BR|-2126|-5064
Rostov Veliky||RU|5719|3941
Myrtle Beach||US|3369|-7889
Jagdīshpur|Jagdishpur|IN|2675|8055
Nagai||JP|3810|14004
Ponneri||IN|1334|8019
Na Klang||TH|1731|10219
Kanzakimachi-kanzaki||JP|3331|13037
Heusden||BE|5104|528
Tsuru||JP|3555|13891
Taman Seremban Jaya||MY|268|10197
Shamsābād|Shamsabad|IN|2702|7812|Uttar Pradesh
Malakanagiri||IN|1836|8189
Yurigaoka||JP|3385|13063
São José do Egito|Sao Jose do Egito|BR|-748|-3727
Písek|Pisek|CZ|4931|1415
Mimarsinan||TR|4101|2856
Caluquembe||AO|-1387|1443
Dayē|Daye|ET|988|3827
Ruislip||GB|5157|-42
Wobulenzi||UG|73|3251
Deolali||IN|1947|7462|Maharashtra
Bubanza||BI|-308|2939
Chapadão do Sul|Chapadao do Sul|BR|-1879|-5262
Lucban||PH|1411|12156
Parkersburg||US|3927|-8156
Iguape||BR|-2471|-4756
Mangrūl Pīr|Mangrul Pir|IN|2031|7734
Aungban||MM|2066|9663
Yushan||CN|2953|10843
Port Alfred||ZA|-3359|2688
Tianfu||CN|2987|10650|Chongqing
Terracina||IT|4129|1324
Hellín|Hellin|ES|3851|-170
Miami Lakes||US|2591|-8031
Şān al Ḩajar al Qiblīyah|San al Hajar al Qibliyah|EG|3097|3187
Saratoga||US|3726|-12202
Khairpur Tamewah||PK|2958|7224
Narsampet||IN|1793|7989
East Lake||US|2811|-8269
Pingkai||CN|2843|10900
Shuangtang||CN|3437|11847
Fandriana||MG|-2023|4738
Wevelgem||BE|5080|317
Famaillá|Famailla|AR|-2705|-6540
Berasia||IN|2363|7743
Rutherglen||GB|5583|-421
Nasarawa||NG|854|771
Kafr Shukr||EG|3055|3124
Banning||US|3393|-11688
Motala||SE|5854|1504
Goleta||US|3444|-11983
Wanghong||CN|3821|10622
Bādāmi|Badami|IN|1591|7568
Lakeside||US|3013|-8177|Florida
Yaese||JP|2613|12774
Long Branch||US|4030|-7399
Hirakawa||JP|4059|14057
Goré|Gore|TD|865|1652
Tsugaru||JP|4080|14040
Magba||CM|595|1122
Bayanhongor||MN|4619|10072
Ladybrand||ZA|-2919|2746
Shaping||CN|3047|10744|Chongqing
Pasān|Pasan|IN|2284|8220|Chhattisgarh
Minase||JP|3488|13567
Kesabpur||BD|2291|8922
Emmen||CH|4708|827
Pāmban|Pamban|IN|928|7921
Ḩadīthah|Hadithah|IQ|3414|4238
Banda||IN|2404|7896|Madhya Pradesh
Kondagaon||IN|1959|8166
Kalakkādu|Kalakkadu|IN|851|7755
Mamporal||VE|1037|-6613
Deal||GB|5122|140
Baalbek||LB|3401|3622
Arendal||NO|5846|877
Toretsk||UA|4839|3785
Fair Oaks||US|3864|-12127
Charenton-le-Pont||FR|4882|241
Nahiyat Ghammas||IQ|3174|4462
Dzodze||GH|624|100
Chanika||TZ|-542|3802
Kusŏng-si|Kusong-si|KP|3998|12525
Puthuppariyāram|Puthuppariyaram|IN|1081|7663
Northeim||DE|5171|1000
Kachia||NG|987|795
Wayne||US|4004|-7539|Pennsylvania
Aïn Taoujdat|Ain Taoujdat|MA|3394|-521
Sidi Moussa||DZ|3661|309
Posorja||EC|-271|-8025
Lake Stevens||US|4802|-12206
Vilāngudi|Vilangudi|IN|995|7809
Gumdag||TM|3920|5459
Senigallia||IT|4372|1321
Villeneuve-Saint-Georges||FR|4873|245
Champotón|Champoton|MX|1934|-9072
Dover||US|4320|-7087|New Hampshire
Yugorsk||RU|6131|6333
Radnor||US|4005|-7536
Massafra||IT|4059|1712
Ganning||CN|3067|10828
Rūdarpur|Rudarpur|IN|2644|8361
Miguel Alemán (La Doce)|Miguel Aleman (La Doce)|MX|2884|-11148
Gerik||MY|542|10113
Pinerolo||IT|4489|733
Holladay||US|4067|-11182
Nsoatre||GH|740|-247
Mompós|Mompos|CO|924|-7443
Ruy Barbosa||BR|-1228|-4049
Sholinghur||IN|1312|7942
Jubayt||SD|1895|3683
Mānāvadar|Manavadar|IN|2150|7014
Careiro da Várzea|Careiro da Varzea|BR|-320|-5983
Macerata||IT|4330|1345
Kharan||PK|2858|6542
Cholargós|Cholargos|GR|3800|2380
Raposa||BR|-242|-4410
Kostopil||UA|5088|2645
Baie-Mahault||GP|1627|-6159
Herriman||US|4051|-11203
Élancourt|Elancourt|FR|4878|196
Koulamoutou||GA|-114|1246
Mpophomeni||ZA|-2957|3019
Purāini|Puraini|IN|2514|8698
Deūlgaon Rāja|Deulgaon Raja|IN|2002|7604
Jinhu||TW|2444|11842
South Kingstown||US|4145|-7152
Tillabéri|Tillaberi|NE|1421|145
San Andrés del Rabanedo|San Andres del Rabanedo|ES|4261|-562
Pingtan||CN|2985|10588
Saint Neots||GB|5222|-27
Werne||DE|5166|763
Geraardsbergen||BE|5077|388
Tabuleiro do Norte||BR|-525|-3813
Dharmadam||IN|1178|7546
Buriti||BR|-394|-4292
Estero||US|2644|-8181
Madurāntakam|Madurantakam|IN|1251|7988
Cambuslang||GB|5581|-416
Escuinapa de Hidalgo||MX|2283|-10578
Ithaca||US|4244|-7650
Alençon|Alencon|FR|4843|9
North Tonawanda||US|4304|-7886
Kalomo||ZM|-1703|2648
Ţūd|Tud|EG|2558|3253
Barão de Cocais|Barao de Cocais|BR|-1995|-4349
Reino de Antula||GW|1190|-1558
Dorohoi||RO|4795|2640
Āsbe Teferī|Asbe Teferi|ET|909|4087
Kizhuvalam-Koonthalloor||IN|866|7681
Brooklyn Center||US|4508|-9333
San Luis de Sincé|San Luis de Since|CO|924|-7515
Conegliano||IT|4589|1230
San Benito||GT|1692|-8992
Dharamsala||IN|3222|7632
Pikesville||US|3937|-7672
Nungwi||TZ|-573|3930
Hoyerswerda||DE|5144|1424
New Iberia||US|3000|-9182
Alamogordo||US|3290|-10596
Panarukan||ID|-770|11392
Karasu||TR|4110|3070
Vrilissia||GR|3803|2383
Quedas do Iguaçu|Quedas do Iguacu|BR|-2545|-5290
Chak Five Hundred Seventy-five||PK|3155|7383
Orangeville||CA|4392|-8010
Parkville||US|3938|-7654
Sorochinsk||RU|5243|5315
Bad Hersfeld||DE|5087|971
Wattala||LK|699|7989
Augusta||IT|3724|1522
Petrich||BG|4140|2321
Pedana||IN|1626|8114
Statesboro||US|3245|-8178
Ipubi||BR|-765|-4015
Ḥawṭah Banī Tamīm|Hawtah Bani Tamim|SA|2350|4688
Dahmani||TN|3594|883
Além Paraíba|Alem Paraiba|BR|-2189|-4270
Juatuba||BR|-1995|-4434
Şūrān|Suran|SY|3529|3675
Aglipay||PH|1649|12164
Făgăraș|Fagaras|RO|4585|2497
Fort Erie||CA|4290|-7893
Shagang||CN|2167|10903
Dois Irmãos|Dois Irmaos|BR|-2958|-5109
Morgantown||US|3963|-7996
Xiagezhuang||CN|3669|12043
Tamesna||MA|3382|-692
Los Gatos||US|3723|-12197
Kaij||IN|1871|7607
Kallamchavadi||IN|1295|8013
Dēra|Dera|ET|840|3885
Yany Kapu||UA|4596|3379
Meppel||NL|5270|619
Lokbatan||AZ|4033|4973
Lahat||MY|454|10104
Smolyan||BG|4157|2471
Zarhalol||TJ|3746|6817
Alcázar de San Juan|Alcazar de San Juan|ES|3939|-321
Catolé do Rocha|Catole do Rocha|BR|-634|-3775
Afonso Cláudio|Afonso Claudio|BR|-2007|-4112
Izu||JP|3497|13895
Matthews||US|3512|-8072
Mednogorsk||RU|5141|5759
Baixo Guandu||BR|-1952|-4102
Harpenden||GB|5182|-36
Tongjing||CN|2986|10684
Campo Alegre de Lourdes||BR|-952|-4301
Un||IN|2389|7177|Gujarat
Los Altos||US|3739|-12211
Longsheng||CN|2908|10682
Coria del Río|Coria del Rio|ES|3729|-605
Vadanappally||IN|1047|7608
Chajarí|Chajari|AR|-3075|-5798
Clearfield||US|4111|-11203
Vushtrri||XK|4282|2097
Mercedes||AR|-2918|-5808|Corrientes
Mont Kiara||MY|317|10165
Franklin||US|4208|-7140|Massachusetts
Burgess Hill||GB|5096|-13
Irimbiliyam||IN|1086|7609
Mūdbidri|Mudbidri|IN|1307|7500
Xingyi||CN|2996|10782|Chongqing
Al-Fāw|Al-Faw|SD|1411|3409
Pallappatti||IN|1072|7788
Salt||ES|4197|279
Owings Mills||US|3942|-7678
Nok Kundi||PK|2883|6275
Sotteville-lès-Rouen|Sotteville-les-Rouen|FR|4941|109
Sabirabad||AZ|4001|4848
Caarapó|Caarapo|BR|-2263|-5482
L’Arbaa Naït Irathen|L'Arbaa Nait Irathen|DZ|3663|420
São José da Tapera|Sao Jose da Tapera|BR|-956|-3738
Aiken||US|3356|-8172
Guder||ET|897|3776
Nowshera Cantonment||PK|3400|7200
Cheranellūr|Cheranellur|IN|1005|7629
Diéma|Diema|ML|1454|-919
Banamba||ML|1355|-745
Plainfield||US|3970|-8640|Indiana
Mohyliv-Podilskyy||UA|4844|2780
Beverley||GB|5385|-42
Tantoyuca||MX|2135|-9823
Niimi||JP|3498|13347
Cosamaloapan||MX|1837|-9580
Ballwin||US|3860|-9055
Manchester||US|4178|-7252|Connecticut
Aïn Kercha|Ain Kercha|DZ|3592|670
Topki||RU|5528|8561
Caetés|Caetes|BR|-877|-3662
Puruándiro|Puruandiro|MX|2009|-10152
Algonquin||US|4217|-8829
Bel Air North||US|3955|-7637
Kirzhach||RU|5615|3886
Playas||EC|-263|-8039
Newington||US|4170|-7272
Vera Cruz||BR|-1263|-4103|Bahia
Spalding||GB|5279|-15
Levice||SK|4822|1861
Synelnykove||UA|4832|3553
Anwen||CN|2868|10676|Chongqing
Ichikikushikino||JP|3173|13029
Mahārāganj|Maharaganj|IN|2714|8356
Masaki-chō|Masaki-cho|JP|3379|13271
Westfield||US|4066|-7435|New Jersey
Santa Paula||US|3435|-11906
Dulce Nombre de Culmí|Dulce Nombre de Culmi|HN|1510|-8553
Xingang||TW|2356|12035
Zug||CH|4717|852
Bula Atumba||AO|-867|1480
Suzak||KG|4090|7290
Fallbrook||US|3338|-11725
Eldersburg||US|3940|-7695
Orange||FR|4414|481
San Pedro de Urabá|San Pedro de Uraba|CO|828|-7638
Mairo Inya||KE|3|3641
Oadar Temsia||MA|3037|-941
Karamürsel|Karamuersel|TR|4069|2962
Şaḩnāyā|Sahnaya|SY|3343|3623
Sherwood||US|3482|-9222|Arkansas
Guamo||CO|403|-7497
Sandaoling Lutiankuang Wuqi Nongchang||CN|4301|9288
Nyachera||UG|-90|3042
Manises||ES|3949|-46
Ban Aranyik||TH|1683|10028
Takehara||JP|3434|13292
Oued Sly||DZ|3610|120
Fārsān|Farsan|IR|3226|5056
Nāgāvaram|Nagavaram|IN|1749|7860
Insēno|Inseno|ET|807|3847
Khorugh||TJ|3749|7155
Stratford-upon-Avon||GB|5219|-171
Paraiso||PH|1088|12336
Lawrenceville||US|3396|-8399
Murzuk||LY|2592|1392
Lupeni||RO|4536|2324
Effiduase||GH|685|-140
Springfield||US|3879|-7719|Virginia
Mizque||BO|-1794|-6534
Pau dos Ferros||BR|-611|-3820
Amīr Kolā|Amir Kola|IR|3660|5267
Sam Sen Nai||TH|1378|10055
Tarakeswar||IN|2289|8801
Huatabampo||MX|2683|-10964
Kaysville||US|4104|-11194
Rongai||KE|-17|3586
Santa Bárbara|Santa Barbara|BR|-1996|-4342|Minas Gerais
Łuków|Lukow|PL|5193|2238
Granger||US|4175|-8611
Chemor||MY|472|10112
Starominskaya||RU|4653|3905
Burlingame||US|3758|-12237
Yujia||CN|3081|10795
Post Falls||US|4772|-11695
Humenné|Humenne|SK|4894|2192
Liberty||US|3925|-9442
Sint-Pieters-Leeuw||BE|5078|424
Robbah||DZ|3328|691
Siraspur||IN|2876|7713
Kundapura||IN|1363|7469
Espinosa||BR|-1493|-4282
Forchheim||DE|4972|1106
West Roxbury||US|4228|-7115
Uran||IN|1888|7294
Illéla|Illela|NE|1446|524
Luís Correia|Luis Correia|BR|-288|-4167
Ipixuna||BR|-705|-7169
Bandar-e Lengeh||IR|2656|5488
Kwinana||AU|-3223|11578
Chichaoua||MA|3154|-876
Mehar||PK|2718|6782
Honghu||CN|3000|10695
Pontal do Paraná|Pontal do Parana|BR|-2567|-4851
Yanwo||CN|3033|10607
Kasba||IN|2586|8754
Borzya||RU|5039|11653
Carlos Barbosa||BR|-2930|-5150
Bonoufla||CI|713|-647
Nanyō|Nanyo|JP|3804|14011
Schönebeck|Schoenebeck|DE|5202|1173
Kemalpaşa|Kemalpasa|TR|3843|2742
Oer-Erkenschwick||DE|5164|726
Andernach||DE|5043|740
Pililla||PH|1449|12131
San Pablo||US|3796|-12235
Karjan||IN|2205|7312
Śrem|Srem|PL|5209|1702
Abomsa||ET|998|3998
Mambali||TZ|-455|3268
Arrecifes||AR|-3406|-6010
Muvattupuzha||IN|998|7657
Nerópolis|Neropolis|BR|-1641|-4922
Manāwar|Manawar|IN|2224|7509
Savage||US|4478|-9334
Tagoloan||PH|854|12475
Myoko||JP|3703|13826
Görele|Goerele|TR|4103|3900
Mporokoso||ZM|-937|3013
New Tafo||GH|672|-161
Saladillo||AR|-3564|-5978
Buwenge||UG|65|3317
Dolores||AR|-3632|-5768
Poughkeepsie||US|4170|-7392
Glória do Goitá|Gloria do Goita|BR|-800|-3529
Pihānī|Pihani|IN|2762|8020
Ujiie||JP|3668|13997
Mosonmagyaróvár|Mosonmagyarovar|HU|4787|1727
Madukkarai||IN|1091|7696
Amlai||IN|2320|8158
Binnish||SY|3596|3671
Texarkana||US|3344|-9404|Arkansas
Iki||JP|3378|12972
Villenave-d'Ornon||FR|4478|-57
Mānsa|Mansa|IN|2343|7266|Gujarat
Dhāruhera|Dharuhera|IN|2821|7680
Ishigami||JP|3625|13915
Sarkhej||IN|2298|7250
Karlovo||BG|4263|2480
Beykonak||TR|3633|3030
Banmankhi Bazar||IN|2589|8719
Kaeng Khoi||TH|1459|10100
Rehli||IN|2364|7906
Voluntari||RO|4449|2617
Sidareja||ID|-748|10879
Yegyi||GH|823|-65
Télimélé|Telimele|GN|1090|-1303
North Royalton||US|4131|-8172
To‘rqao‘rg‘on|To'rqao'rg'on|UZ|4100|7151
Mengla||CN|2146|10156
Tönisvorst|Toenisvorst|DE|5132|649
Bad Nauheim||DE|5036|874
Pontoise||FR|4905|210
Chimichagua||CO|926|-7381
Khairpur Nathan Shah||PK|2709|6773
Chicago Heights||US|4151|-8764
Jāsim|Jasim|SY|3299|3606
Mampikony||MG|-1609|4765
Bakri||MY|204|10265
Tahla||MA|3405|-442
Apóstoles|Apostoles|AR|-2791|-5575
Nsanje||MW|-1692|3526
Bretten||DE|4904|871
Tlajomulco de Zúñiga|Tlajomulco de Zuniga|MX|2047|-10345
Bouinan||DZ|3653|299
Lumbang||PH|1430|12146
Inami||JP|3475|13491
Bardejov||SK|4929|2127
Udaipur||IN|2772|7547|Rajasthan
Camargo||ES|4341|-388
Lebanon||US|3621|-8629|Tennessee
Winsford||GB|5319|-252
Villazón|Villazon|BO|-2209|-6559
Villiers-sur-Marne||FR|4883|255
Asprópyrgos|Aspropyrgos|GR|3806|2359
Hufeng||CN|2972|10611
Dunakeszi||HU|4764|1914
Puente-Genil||ES|3739|-477
Ribáuè|Ribaue|MZ|-1494|3832
Walnut||US|3402|-11787
Motomiya||JP|3751|14040
Schwelm||DE|5129|729
Kade||GH|609|-84
Shibushi||JP|3148|13110
Şidfā|Sidfa|EG|2697|3138
Dalung||ID|-863|11517
Tāramangalam|Taramangalam|IN|1169|7797
Culleredo||ES|4329|-839
Waltrop||DE|5162|740
Bhāndāria|Bhandaria|BD|2249|9006
Konéfla|Konefla|CI|665|-561
Serenje||ZM|-1323|3024
Bogoroditsk||RU|5377|3812
Kessel-Lo||BE|5089|474
Blauwput||BE|5089|472
Amla||IN|2192|7813
Okotoks||CA|5073|-11398
Pakisaji||ID|-807|11260
Tirukkoyilur||IN|1197|7920
Kuah||MY|633|9984
Parramatta||AU|-3382|15100
Musiri||IN|1095|7844
Lewe||MM|1964|9611
Hīrākud|Hirakud|IN|2153|8387
Narimasu||JP|3578|13963
Madison Heights||US|4249|-8311
DeLand||US|2903|-8130
Balabanovo||RU|5518|3666
Al Ḩawātah|Al Hawatah|SD|1342|3463
Cedar City||US|3768|-11306
Selogiri||ID|-778|11087
Mugala||CN|3685|8166
Parkland||US|2631|-8024|Florida
Kórinthos|Korinthos|GR|3794|2295
Khair||IN|2794|7784
Berriane||DZ|3283|377
Rajauli||IN|2464|8550
Kibiti||TZ|-772|3894
Liptovský Mikuláš|Liptovsky Mikulas|SK|4908|1962
Pointe-Claire||CA|4545|-7382
Cláudio|Claudio|BR|-2044|-4477
Kashima||JP|3311|13009
Bankass||ML|1408|-352
Svishtov||BG|4362|2535
Yverdon-les-Bains||CH|4678|664
Arrentela||PT|3862|-910
Camberley||GB|5134|-74
Lewoleba||ID|-837|12342
Ōtake|Otake|JP|3421|13222
Joaçaba|Joacaba|BR|-2718|-5150
West Warwick||US|4170|-7152
Taunusstein||DE|5015|815
Kifrī|Kifri|IQ|3469|4496
Teknāf|Teknaf|BD|2086|9230
Kostomuksha||RU|6457|3058
Năm Căn|Nam Can|VN|876|10499
Shangpa||CN|2692|9895
Kakkalapalle||IN|1464|7757
Cherukavu||IN|1117|7591
Buhi||PH|1343|12352
Tōmi|Tomi|JP|3636|13836
Cam Lộ|Cam Lo|VN|1681|10699
Ahrensburg||DE|5368|1024
Oyam||GA|-20|1068
Seoni Mālwa|Seoni Malwa|IN|2245|7747
Muborak||UZ|3926|6515
Chahe||CN|3453|11788
Ulaangom||MN|4998|9207
Yebao||CN|3494|10565
Chatou||FR|4889|216
Postmasburg||ZA|-2833|2307
Nhamatanda||MZ|-1927|3421
Vernier||CH|4622|608
Mīnūdasht|Minudasht|IR|3723|5537
Togitsu||JP|3283|12985
Akonolinga||CM|377|1225
Jamestown||US|4210|-7924|New York
Meskiana||DZ|3563|767
Rosignano Marittimo||IT|4341|1047
Karpinsk||RU|5977|6001
New Bern||US|3511|-7704
Shatura||RU|5557|3953
Oddanchathiram||IN|1048|7775
Nīlī|Nili|AF|3372|6613
Ózd|Ozd|HU|4822|2030
Rietberg||DE|5181|843
Kédougou|Kedougou|SN|1256|-1218
Trâu Quỳ|Trau Quy|VN|2102|10594
Houthalen||BE|5103|537
Helchteren||BE|5106|538
Wishaw||GB|5577|-392
Goussainville||FR|4901|247
Ptolemaḯda|Ptolemaida|GR|4051|2168
Kerugoya||KE|-50|3728
El Rosario||HN|1458|-8773
Whampoa Garden||HK|2231|11419
Rochester||US|4330|-7098|New Hampshire
Velika Gorica||HR|4571|1608
Purral||CR|996|-8403
Tambo Grande||PE|-493|-8034
Taiping||CN|2466|9785|Yunnan
Chalkidóna|Chalkidona|GR|4073|2260
Fatehpur Sīkri|Fatehpur Sikri|IN|2709|7766
Azhiyūr|Azhiyur|IN|1169|7556
Cleburne||US|3235|-9739
Divnogorsk||RU|5596|9238
Bidur||MY|412|10128
Byādgi|Byadgi|IN|1467|7549
Kavajë|Kavaje|AL|4119|1956
Kuta||ID|-872|11517
Montijo||PT|3871|-897
Xirivella||ES|3947|-43
Dibba Al-Fujairah||AE|2559|5626
Ghormach||AF|3573|6378
Nagqu||CN|3148|9206
Fuyuan||CN|4836|13430
Wittenberg||DE|5187|1265
Albertslund||DK|5566|1236
Lardjem||DZ|3575|155
Rais Hamidou||DZ|3682|301
Atamaría|Atamaria|ES|3760|-81
Puerto del Carmen||ES|2892|-1367
Tulu Bolo||ET|867|3822
Barnet||GB|5165|-20
Maros||ID|-501|11957
Birpara||IN|2670|8915
Cherpulassery||IN|1088|7631
Suong||KH|1191|10566
Kurye||KR|3521|12746
Chmistâr|Chmistar|LB|3396|3602
Tokai||MY|603|10041
Taman Universiti||MY|153|10362
Taman Scientex||MY|151|10392
Ozezebiri||NG|477|620
Rivas||NI|1144|-8583
Ypenburg||NL|5204|437
Zahir Peer Mamay Wala||PK|2918|7135
Petrovskaya||RU|5555|3778
Lazarevskoye||RU|4391|3933
Kudrovo||RU|5990|3051
Burj Islām|Burj Islam|SY|3567|3580
Mpwapwa||TZ|-635|3648
Kisesa||TZ|-255|3303|Mwanza
Chato||TZ|-264|3177
Masany||UA|5153|3123
Kayunga||UG|70|3289
Ashmont||US|4228|-7107
Eagle Foothills||US|4374|-11639
Cát Bà|Cat Ba|VN|2073|10705
Oranjestad||AW|1252|-7003
Socorro||CO|647|-7326
Arivonimamo||MG|-1902|4718
Pitanga||BR|-2476|-5176
Eshtehārd|Eshtehard|IR|3573|5037
Sombrio||BR|-2911|-4962
Soledade||BR|-2882|-5251|Rio Grande do Sul
Nyêmo|Nyemo|CN|2944|9015
Anchieta||BR|-2081|-4065
Jarabacoa||DO|1912|-7064
Xihu||CN|3545|11924|Shandong
Multai||IN|2177|7826
Holenarasipura||IN|1279|7624
Giżycko|Gizycko|PL|5404|2176
Vila Galvão|Vila Galvao|BR|-2347|-4658
Ramallo||AR|-3349|-6001
Shūrash|Shurash|IQ|3552|4484
Luoyu||CN|3384|10523
Friedberg||DE|4836|1098|Bavaria
Radcliffe||GB|5356|-232
Talāja|Talaja|IN|2135|7204
Tebourba||TN|3683|984
Qarek||CN|3837|7699
Winter Park||US|2860|-8134
Carney||US|3939|-7652
Southlake||US|3294|-9713
Gérakas|Gerakas|GR|3802|2386
Pind Dadan Khan||PK|3259|7304
Arari||BR|-345|-4478
Marhaura||IN|2597|8487
San Carlos||US|3751|-12226
Yishikuli||CN|3849|7720
Kareli||IN|2292|7906
Sesheke||ZM|-1748|2430
Săcele|Sacele|RO|4562|2571
Araklı|Arakli|TR|4094|4006
Anhua||CN|3351|10505
Kushchyovskaya||RU|4656|3963
Bhongaon||IN|2726|7918
Baddi||IN|3096|7679
Puerto Escondido||MX|1586|-9707
Marigliano||IT|4092|1446
Haji Zeynalabdin||AZ|4062|4956
Paraparaumu||NZ|-4092|17502
Woodstock||US|3410|-8452|Georgia
Pānakkudi|Panakkudi|IN|832|7758
Serra Negra||BR|-2261|-4670
Lomme||FR|5064|299
Huyanghe||CN|4470|8483
Metamórfosi|Metamorfosi|GR|3807|2376
Delbrück|Delbrueck|DE|5177|856
Malvar||PH|1404|12116
East Hill-Meridian||US|4741|-12217
Winnenden||DE|4888|940
Vierzon||FR|4722|207
Niles||US|4202|-8780|Illinois
Gadhada||IN|2197|7158
Pūlakkōd|Pulakkod|IN|1131|7595
Laplace||US|3007|-9048
Upper Dir||PK|3521|7188
Ati||TD|1321|1834
Westchester||US|2575|-8033|Florida
Sasovo||RU|5435|4192
Triunfo||BR|-2994|-5172|Rio Grande do Sul
El Idrissia||DZ|3445|253
Faaa||PF|-1756|-14960
Mitú|Mitu|CO|126|-7024
Yemanzhelinsk||RU|5475|6132
Canosa di Puglia||IT|4122|1607
Prainha||BR|-180|-5348
Ujeścisko-Łostowice|Ujescisko-Lostowice|PL|5432|1860
Gihombo||RW|-222|2923
Mukeriān|Mukerian|IN|3195|7562
San Rafael del Sur||NI|1185|-8644
Rāmgarh|Ramgarh|IN|2725|7518|Rajasthan
Shiyeli||KZ|4417|6673
Springe||DE|5221|955
Pāsārgād|Pasargad|IR|3020|5318
Tsiombe||MG|-2530|4548
Aringay||PH|1639|12035
Frattamaggiore||IT|4094|1428
Kfar Yona||IL|3232|3494
Atascadero||US|3549|-12067
Tongeren||BE|5078|546
Deinze||BE|5098|353
Kent||US|4115|-8136|Ohio
Łowicz|Lowicz|PL|5211|1995
Wangaratta||AU|-3636|14632
Ariyānkuppam|Ariyankuppam|IN|1190|7981
Karumālūr|Karumalur|IN|1013|7628
Kisesa||TZ|-308|3415|Simiyu
Dembech’a|Dembech'a|ET|1055|3748
San Paolo||IT|4112|1679
Khovd||MN|4801|9164
Blenheim||NZ|-4152|17395
Shar’ya|Shar'ya|RU|5837|4552
Tequisquiapan||MX|2052|-9989
Jingui||CN|3850|10642
Santa Elena de Uairén|Santa Elena de Uairen|VE|460|-6111
Fayfā’|Fayfa'|SA|1728|4314
Amdjarass||TD|1607|2284
Villa General San Martín|Villa General San Martin|AR|-3144|-6852
Kottārakara|Kottarakara|IN|900|7677
Mandalī|Mandali|IQ|3375|4556
Levittown||PR|1845|-6618
Puerto Asís|Puerto Asis|CO|51|-7650
Mavoor||IN|1127|7592
San Miguel Ajusco||MX|1922|-9920
Gloucester||US|4261|-7066
Waterloo||BE|5071|440
Mookgophong||ZA|-2452|2872
Gemas||MY|258|10261
Lobatse||BW|-2522|2568
Ghauspur||PK|2814|6908
Charneca de Caparica||PT|3862|-919
Soledad||VE|816|-6357
Arteixo||ES|4330|-851
Mathba||BD|2229|8996
Shāhbāzpur Town|Shahbazpur Town|BD|2405|9117
Tallkalakh||SY|3467|3626
Nicholasville||US|3788|-8457
Augustów|Augustow|PL|5384|2298
Oak Park||US|4246|-8318|Michigan
Einbeck||DE|5182|987
Tu Bông|Tu Bong|VN|1277|10930
Akora Khattak||PK|3400|7213
Atronie||GH|715|-240
Anyinam||GH|638|-55
Highland Park||US|4218|-8780
Saint-Médard-en-Jalles|Saint-Medard-en-Jalles|FR|4490|-72
Gounou Gaya||TD|963|1551
Pilāni|Pilani|IN|2837|7560
Campo Magro||BR|-2537|-4945
Sovetskaya Gavan’|Sovetskaya Gavan'|RU|4897|14029
Sardrūd|Sardrud|IR|3803|4615
Morales||CO|275|-7663|Cauca Department
Bom Jardim||BR|-2215|-4242|Rio de Janeiro
Karakoçan|Karakocan|TR|3895|4003
Sidi Amrane||DZ|3350|601
Devarkonda||IN|1669|7892
Vechta||DE|5273|829
Hucknall||GB|5303|-120
Rājgarh|Rajgarh|IN|2401|7673|Madhya Pradesh
Karambi||RW|-232|2924
Thiais||FR|4876|240
Naumburg||DE|5115|1181
Karahrūd|Karahrud|IR|3406|4964
Tangub||PH|806|12375
Dachang Shandao||CN|3928|12260
Sanana||ID|-206|12598
Mīnād|Minad|IN|885|7670
Bergen||NL|5267|470
Carpentras||FR|4406|505
Nedumbassery||IN|1016|7640
Vertientes||CU|2126|-7815
Nuozhadu||CN|2258|10027
L'Haÿ-les-Roses|L'Hay-les-Roses|FR|4878|234
Hengchun||TW|2200|12074
Armavir||AM|4016|4404
Buyende||UG|115|3316
Tongxi||CN|3000|10613
Lukuledi||TZ|-1057|3880
Laylá|Layla|SA|2229|4672
Yantai||CN|3015|10732|Chongqing
Waegwan||KR|3599|12840
Anajás|Anajas|BR|-99|-4994
Micolene||MZ|-1673|3923
Vyanda||BI|-410|2961
Biritiba Mirim||BR|-2357|-4604
Uychi||UZ|4103|7185
Kimokawa||JP|3488|13537
Bushekeri||RW|-242|2909
La Rinconada||PE|-1463|-6945
Elizabethtown||US|3769|-8586
Austintown||US|4110|-8076
North Cowichan||CA|4884|-12369
Ajab Shīr|Ajab Shir|IR|3748|4589
Coyula||MX|2066|-10323
Yunlong||CN|3052|10764|Chongqing
Seýdi|Seydi|TM|3948|6291
Itapissuma||BR|-778|-3489
Canguaretama||BR|-638|-3513
Rājūra|Rajura|IN|1978|7936
Nardò|Nardo|IT|4018|1803
Meijiang||CN|2826|10903
Bilāri|Bilari|IN|2862|7880
Campanhã|Campanha|PT|4116|-857
Mūvattupula|Muvattupula|IN|998|7658
Egham||GB|5143|-55
Pedras de Fogo||BR|-740|-3512
East Palo Alto||US|3747|-12214
South Gate||US|3913|-7663|Maryland
Adūr|Adur|IN|916|7673
Zouan-Hounien||CI|692|-821
Menton||FR|4378|750
Caotang||CN|3109|10962
Labutta||MM|1615|9476
Yau Ma Tei||HK|2231|11417
Kawasi||ID|-159|12741
Pueblo West||US|3835|-10472
Walwadi||IN|2092|7476
Kaitaichi||JP|3437|13253
Puthuppally||IN|956|7657
Ahmed Bel Hadj||DZ|3680|761
Rāisinghnagar|Raisinghnagar|IN|2954|7345
Mīrānpur Katra|Miranpur Katra|IN|2803|7967
Kidarakulam||IN|857|7699
Winterswijk||NL|5197|672
Bilzen||BE|5087|552
Port Chester||US|4100|-7367
Paty do Alferes||BR|-2243|-4342
Kuttuparamba||IN|1183|7557
Isawa||JP|3565|13863
Nalong||CN|2204|11221
Holbæk|Holbaek|DK|5572|1171
Dzyarzhynsk||BY|5368|2713
Cativá|Cativa|PA|936|-7983
Sebauh||MY|312|11327
Psie Pole Zawidawie||PL|5115|1711
Kirovsk||RU|6761|3367|Murmansk
Pinotepa Nacional||MX|1634|-9805
Betong||TH|577|10107
Princeton||US|4035|-7466|New Jersey
Rembau||MY|259|10209
Ārangaon|Arangaon|IN|1903|7471
Yamaguma||JP|3342|13061
Fort Cavazos||US|3113|-9778
LaGrange||US|3304|-8503
Alushta||UA|4468|3441
Pakridayal||IN|2656|8505
São Gabriel do Oeste|Sao Gabriel do Oeste|BR|-1940|-5457
Tuomuwusitang||CN|3836|7723
Dhanera||IN|2451|7202
Kalur Kot||PK|3216|7127
Iguaba Grande||BR|-2284|-4223
Barra do Bugres||BR|-1507|-5718
Chengamanād|Chengamanad|IN|1015|7634
Fălticeni|Falticeni|RO|4745|2630
Tokmak||UA|4726|3571
Lākheri|Lakheri|IN|2567|7618
Kalavoor||IN|957|7633
Abalak||NE|1545|628
Ciro Redondo||CU|2202|-7870
Mekla||DZ|3668|426
Az Zabadānī|Az Zabadani|SY|3372|3610
Salem||US|4279|-7120|New Hampshire
Bang Phae||TH|1369|9993
Burirchar||BD|2214|9021
Lower Wong Tai Sin Estate (I & II)||HK|2234|11419
Sola||NO|5889|565
Purificación|Purificacion|CO|386|-7493
Cambuí|Cambui|BR|-2261|-4606
Lawksawk||MM|2125|9687
Turek||PL|5202|1850
Behror||IN|2789|7628
Gaggenau||DE|4880|833
Srandakan||ID|-794|11025
Opelika||US|3265|-8538
Alma||CA|4855|-7165
Stanford-le-Hope||GB|5152|43
Louvain-la-Neuve||BE|5067|461
Saint-Laurent-du-Var||FR|4367|719
Begoro||GH|639|-38
Saintes||FR|4575|-63
Reddipālaiyam|Reddipalaiyam|IN|1311|8012
Boxtel||NL|5159|533
Boon Lay||SG|131|10369
Rahway||US|4061|-7428
Jinotepe||NI|1185|-8620
Sevenoaks||GB|5127|19
Arad||IL|3126|3521
Kozluk||TR|3819|4148
Sidi Okba||DZ|3475|590
Zunheboto||IN|2597|9452
Silistra||BG|4412|2726
North Chicago||US|4233|-8784
Geesthacht||DE|5344|1037
’Aïn Abid|'Ain Abid|DZ|3623|694
Rajaori||IN|3338|7431
Santa Vitória do Palmar|Santa Vitoria do Palmar|BR|-3352|-5337
Nirasaki||JP|3570|13845
Constanza||DO|1891|-7074
Kidsgrove||GB|5309|-224
Hamar||NO|6079|1107
Morristown||US|3621|-8329|Tennessee
Escárcega|Escarcega|MX|1861|-9075
Abqaiq||SA|2593|4967
Courcelles||BE|5046|437
Jarrow||GB|5498|-148
Tabou||CI|442|-735
Setabganj||BD|2581|8846
Sankagiri||IN|1148|7787
Mharal Bk||IN|1925|7318
Dassa-Zoumè|Dassa-Zoume|BJ|775|218
Maināguri|Mainaguri|IN|2656|8882
Nedumpana||IN|891|7669
N’Gaous|N'Gaous|DZ|3556|561
Garzón|Garzon|CO|220|-7563
Montalbán|Montalban|VE|1021|-6833
Cândido Mota|Candido Mota|BR|-2275|-5039
Dabola||GN|1074|-1111
Bačka Palanka|Backa Palanka|RS|4525|1940
Puttankulam||IN|881|7672
Cheshire||US|4150|-7290
Sāgwāra|Sagwara|IN|2368|7402
Nāgar Karnūl|Nagar Karnul|IN|1648|7832
Branford||US|4128|-7282
Piraju||BR|-2319|-4938
Obama||JP|3550|13575
Paung||MM|1662|9746
Ibrāhīmpatnam|Ibrahimpatnam|IN|1658|8051
Mzimba||MW|-1190|3360
Haan||DE|5119|701
Minamata||JP|3222|13040
Bujaru||BR|-152|-4804
Rochefort||FR|4594|-97
Chaotian||CN|3264|10589
Malakoff||FR|4882|230
Arvayheer||MN|4626|10278
Singojuruh||ID|-832|11423
Vadakku Valliyūr|Vadakku Valliyur|IN|838|7761
Jāmtāra|Jamtara|IN|2396|8680
Espigão dOeste|Espigao dOeste|BR|-1152|-6101
Gürpınar|Guerpinar|TR|4099|2860
Muritiba||BR|-1263|-3899|Bahia
Pingshan||CN|3010|10742|Chongqing
Dā‘il|Da'il|SY|3275|3613
Giv'at Shmuel||IL|3208|3485
Draa Ben Khedda||DZ|3673|396
Khedbrahma||IN|2403|7305
Raytown||US|3901|-9446
Komtikas||ET|696|3556
Kyegegwa||UG|50|3104
Mława|Mlawa|PL|5311|2038
Xichuan||CN|3503|10606
Mlandizi||TZ|-670|3873
Qahderījān|Qahderijan|IR|3258|5145
South Horizons||HK|2224|11415
Tirukkalikkunram||IN|1261|8006
Umm Şalāl Muḩammad|Umm Salal Muhammad|QA|2542|5141
Bagong Pagasa||PH|1466|12103
Talakkolattur||IN|1135|7576
Xàtiva|Xativa|ES|3899|-52
Santarém|Santarem|PT|3923|-869
Lamerd||IR|2733|5318
Bela||PK|2623|6631
Pālkonda|Palkonda|IN|1860|8376
Marfil||MX|2100|-10129
Riesa||DE|5131|1329
George Town||KY|1929|-8137
Nueva Imperial||CL|-3874|-7295
Newtownards||GB|5459|-569
Fruit Cove||US|3011|-8164
Guaçuí|Guacui|BR|-2078|-4168
Atimonan||PH|1400|12192
Collo||DZ|3701|656
Kiskunhalas||HU|4643|1948
Cheruthazham||IN|1208|7526
Dhāri|Dhari|IN|2133|7103
Sosnogorsk||RU|6360|5389
Alaquàs|Alaquas|ES|3946|-46
Didcot||GB|5161|-124
Amballūr|Amballur|IN|1043|7626
Koovappady||IN|1016|7649
Trutnov||CZ|5056|1591
Rosario de la Frontera||AR|-2580|-6497
Thal||PK|3548|7224
Port Huron||US|4297|-8242
Smach Mean Chey||KH|1155|10304
Chendamangalam||IN|1016|7623
Tewksbury||US|4261|-7123
Glenville||US|4293|-7405|New York
Tela||HN|1577|-8747
Vega Baja||PR|1844|-6639
Franklin Square||US|4071|-7368
Ingenio||ES|2792|-1543
Nelson||GB|5383|-220
Draveil||FR|4868|241
Jewar||IN|2812|7756
Trelleborg||SE|5538|1316
Nawāpāra|Nawapara|IN|2097|8186
Pitou||TW|2390|12048
Yehud-Monosson||IL|3203|3488
Santa Isabel||MX|3263|-11557
Inca||ES|3972|291
Tarsadi||IN|2147|7295
Ner||IN|2049|7787
Oak Ridge||US|3601|-8427|Tennessee
Timaru||NZ|-4440|17125
Xindian||CN|2528|10156|Yunnan
Oelde||DE|5183|815
Flandes||CO|429|-7482
Longfellow Community||US|4494|-9323
Tambunan||MY|572|11640
Nyabitekeli||RW|-235|2903
Southgate||US|4221|-8319
Iúna|Iuna|BR|-2035|-4154
Morozovsk||RU|4835|4183
As Sarw||EG|3124|3165
Qingxi||CN|2980|10746
Limoeiro do Ajuru||BR|-190|-4938
Mbandjok||CM|445|1190
Saint-Leu||FR|4673|450
Piton Saint-Leu||RE|-2122|5532
Colwyn Bay||GB|5329|-373
Machiya||JP|3575|13978
Zernograd||RU|4685|4031
Cocula||MX|2037|-10382
Shīnḏanḏ|Shindand|AF|3330|6215
Saito||JP|3208|13140
Shāhpura|Shahpura|IN|2562|7492|Rajasthan
Ţayyibat al Imām|Tayyibat al Imam|SY|3527|3671
East Haven||US|4128|-7287
Brunssum||NL|5095|597
Paratinga||BR|-1269|-4318
Upper Alton||US|3891|-9015
San Roque||ES|3621|-538
Vijayapuram||IN|959|7656
Johnston||US|4182|-7151|Rhode Island
Burntwood||GB|5268|-193
Husainābād|Husainabad|IN|2453|8400
Seonghwan||KR|3692|12713
Olhão|Olhao|PT|3703|-784
Saint-Sébastien-sur-Loire|Saint-Sebastien-sur-Loire|FR|4721|-150
Santiago Sacatepéquez|Santiago Sacatepequez|GT|1464|-9068
Hajīn|Hajin|SY|3470|4083
Atwater||US|3735|-12061
Udaipurwati||IN|2773|7547
Bucak||TR|3746|3060
Jandiāla Gurū|Jandiala Guru|IN|3156|7503
Bachhraon||IN|2893|7823
Bielawa||PL|5069|1662
San Vicente||AR|-2700|-5448|Misiones
Krotoszyn||PL|5170|1744
Hōshakuji|Hoshakuji|JP|3663|13998
Galdakao||ES|4323|-284
Ténès|Tenes|DZ|3651|131
Mapun||PH|697|11851
Leusden||NL|5213|543
Shuanglong||CN|2996|10720|Chongqing
Totana||ES|3777|-150
Ban Phan Don||TH|1714|10297
Carrickfergus||GB|5472|-581
Irinjālakuda|Irinjalakuda|IN|1034|7621
West Falls Church||US|3886|-7719
Wutan||CN|2926|10606
Shahhat||LY|3280|2187
Tequila||MX|2088|-10384
Renwāl|Renwal|IN|2716|7536
Williamsport||US|4124|-7700
Mehoni||ET|1280|3964
Wonji||ET|845|3922
Bulung’ur Shahri|Bulung'ur Shahri|UZ|3976|6727
Redondela||ES|4228|-861
Wongsorejo||ID|-799|11440
Kumbalam||IN|991|7631
Ilula||TZ|-768|3604
Duluth||US|3400|-8414|Georgia
São João dos Inhamuns|Sao Joao dos Inhamuns|BR|-600|-4028
Basni||IN|2717|7365
Santa Cruz Cabrália|Santa Cruz Cabralia|BR|-1628|-3902
Kampong Masjid Tanah||MY|235|10212
Bochnia||PL|4997|2043
Timbiras||BR|-426|-4394
Fort Bragg||US|3514|-7901
Tabira||BR|-759|-3754
South Horizons (Estate)||HK|2224|11415
Kamaterón|Kamateron|GR|3806|2371
Alegre||BR|-2076|-4153
San Fernando||MX|2485|-9815
Codajás|Codajas|BR|-384|-6206
San Sebastián|San Sebastian|GT|1456|-9165
Russellville||US|3528|-9313
Pacasmayo||PE|-740|-7957
Morigaon||IN|2625|9235
Ciutadella||ES|4000|384
Leighton Hill||HK|2228|11418
Madhugiri||IN|1366|7721
Idar-Oberstein||DE|4971|731
Urakam||IN|1105|7599
Le Chesnay||FR|4882|212
Khowrzūq|Khowrzuq|IR|3278|5165
Navolato||MX|2477|-10770
Garh Maharaja||PK|3083|7190
Kendal||GB|5433|-275
Wetter||DE|5139|739
Islāmnagar|Islamnagar|IN|2833|7873
Ariyalūr|Ariyalur|IN|1114|7908
Damāvand|Damavand|IR|3572|5207
Sanford||US|3548|-7918|North Carolina
Harker Heights||US|3108|-9766
Ponmana||IN|901|7652|Kerala
Consett||GB|5485|-183
Makak||CM|355|1103
Dongwenquan||CN|2946|10686
Blankenfelde-Mahlow||DE|5234|1341
Huşi|Husi|RO|4667|2806
Mahendragarh||IN|2827|7615
Mudalgi||IN|1634|7497
Burbank||US|4173|-8778|Illinois
Nakrekal||IN|1716|7943
Maó|Mao|ES|3989|427
Monterusciello||IT|4087|1408
Tournefeuille||FR|4359|132
Muikamachi||JP|3707|13888
Unamaucheri||IN|1286|8011
New Bani Sewif City||EG|2904|3112
Tanah Merah||MY|580|10215
Gorai||IN|1925|7278
Witney||GB|5178|-149
Selçuk|Selcuk|TR|3795|2737
Mendī|Mendi|ET|980|3510
Budaka||UG|100|3393
Tame||CO|646|-7174
Jahanian Shah||PK|3181|7228
Shizhi||CN|3005|10779
Aldoar||PT|4117|-867
Trenggalek||ID|-808|11171
Gragnano||IT|4069|1452
Mastung||PK|2980|6685
Marion||US|4056|-8566|Indiana
Cernusco sul Naviglio||IT|4553|933
Inkhil||SY|3302|3613
Heswall||GB|5333|-310
Best||NL|5151|539
Ipatovo||RU|4572|4291
Kalgoorlie||AU|-3075|12147
Itaperuçu|Itaperucu|BR|-2522|-4935
Chŏngju-si|Chongju-si|KP|3969|12521
Clichy-sous-Bois||FR|4891|255
Kitui||KE|-137|3801
Mioveni||RO|4496|2494
Paripiranga||BR|-1069|-3786
Kaeng Khro||TH|1611|10226
Piraí|Pirai|BR|-2263|-4390
Granite City||US|3870|-9015
Shiqiao||CN|3415|10513|Gansu
Uttamapālaiyam|Uttamapalaiyam|IN|981|7733
San Simon||PH|1500|12078
Boaco||NI|1247|-8566
Khandela||IN|2760|7550
Póvoa de Varzim|Povoa de Varzim|PT|4138|-876
Milford Mill||US|3935|-7677
Maki||JP|3775|13888
Ixtapa||MX|2072|-10521
Sirsāganj|Sirsaganj|IN|2706|7869
Layka||CN|3708|7973
Shelek||KZ|4360|7826
Tocache||PE|-819|-7652
Bibai||JP|4332|14186
Unecha||RU|5284|3269
Dikwa||NG|1204|1392
Nova Santa Rita||BR|-2985|-5128
Lake in the Hills||US|4218|-8833
Sainte-Julie||CA|4558|-7333
Bethlehem||PS|3170|3520
Krimpen aan den IJssel||NL|5192|460
Hendījān|Hendijan|IR|3024|4971
Ouled Haddaj||DZ|3671|334
Carmo do Paranaíba|Carmo do Paranaiba|BR|-1900|-4632
Lillehammer||NO|6112|1047
Tandag||PH|908|12620
Evans||US|3353|-8213|Georgia
Swarzędz|Swarzedz|PL|5241|1709
Krasnoarmeyskaya||RU|4537|3821
O'Fallon||US|3859|-8991|Illinois
Santa Clara||AO|-1019|1543
Chodavaram||IN|1783|8294
Manhala||PK|3153|7455
Mugumu||TZ|-185|3470
Kasaali||UG|-62|3155
Boumerdas||DZ|3677|348
Umarkot||IN|1967|8221
Wadayama||JP|3532|13487
Senftenberg||DE|5153|1400
Touboro||CM|777|1536
Mariel||CU|2299|-8275
Touba||CI|828|-768
Asse||BE|5091|420
Kokhma||RU|5693|4109
Oyabe||JP|3667|13685
Chaumont||FR|4811|514
Mullaittivu||LK|927|8082
Agoo||PH|1608|12010
Ogawamachi||JP|3605|13927
Germī|Germi|IR|3902|4808
Ferdows||IR|3402|5817
Grzegórzki|Grzegorzki|PL|5006|1997
Crevillente||ES|3825|-81
Carlsbad||US|3242|-10423|New Mexico
Turrialba||CR|990|-8368
Saint-Étienne-du-Rouvray|Saint-Etienne-du-Rouvray|FR|4938|110
Hupari||IN|1662|7440
Mollendo||PE|-1702|-7201
Hajira||PK|3377|7389
Cheadle Hulme||GB|5338|-219
Lasem||ID|-669|11145
Yara||CU|2027|-7695
Suār|Suar|IN|2903|7906
Humberto de Campos||BR|-260|-4346
Ballymena||GB|5486|-628
Razgrad||BG|4353|2652
Jaguaré|Jaguare|BR|-1891|-4008
Senhora da Hora||PT|4119|-865
Meyzieu||FR|4577|500
Devadurga||IN|1642|7694
Manoharpur||IN|2730|7595
Agüimes|Aguimes|ES|2791|-1545
Kangdong-ŭp|Kangdong-up|KP|3914|12610
Ferry Pass||US|3051|-8721
Sumiyoshi||JP|3475|13825
Marinha Grande||PT|3975|-893
Kingman||US|3519|-11405
Pallanza-Intra-Suna||IT|4594|857
Sueca||ES|3920|-31
Bregenz||AT|4750|975
Candelária|Candelaria|BR|-2967|-5279
Dayr Ḩāfir|Dayr Hafir|SY|3616|3771
Orcutt||US|3487|-12044
Póvoa de Santa Iria|Povoa de Santa Iria|PT|3886|-906
Masterton||NZ|-4096|17566
Nāhan|Nahan|IN|3056|7729
Quelele||GW|1187|-1563
Yerres||FR|4872|249
Três Marias|Tres Marias|BR|-1821|-4524
Coromandel||BR|-1847|-4720
Kasempa||ZM|-1346|2583
Henderson||US|3784|-8759|Kentucky
Lādwa|Ladwa|IN|2999|7705
Quezaltepeque||SV|1383|-8927
Needham||US|4228|-7123
Gil||IN|3085|7586
Gagarin||RU|5555|3500
Crown Point||US|4142|-8737
Piracuruca||BR|-393|-4171
Wangu||CN|2968|10594
Gunupur||IN|1908|8381
Carinhanha||BR|-1430|-4376
Avinashi||IN|1119|7727
Montbéliard|Montbeliard|FR|4751|680
Sarny||UA|5134|2661
Santa Cruz das Palmeiras||BR|-2183|-4725
Vihti||FI|6042|2432
Oba||TR|3655|3206
Big Spring||US|3225|-10148
El Marsa||EH|2710|-1342
Rota||ES|3662|-636
Kotagiri||IN|1142|7686
Kelaniya||LK|696|7992
N'zeto||AO|-723|1287
Bissikrima||GN|1085|-1093
Saint-Cloud||FR|4885|220
Sarno||IT|4081|1462
M’Bengué|M'Bengue|CI|1000|-590
Jalpatagua||GT|1414|-9001
Catabola||AO|-1215|1728
Dracut||US|4267|-7130
Busumbala||GM|1334|-1669
San Miguel||CR|987|-8406
Ibimirim||BR|-854|-3769
Tiaoshi||CN|2928|10664
Manyama||ZM|-1231|2585
Allston||US|4236|-7113
Garupá|Garupa|AR|-2748|-5583
Sikka||IN|2243|6984
Yakuplu||TR|4099|2868
Guanzhuang||CN|2851|10901|Chongqing
Panipat Taraf Rajputan||IN|2936|7694
Gbapleu||CI|648|-717
Valente||BR|-1141|-3946
Sirdaryo||UZ|4084|6866
Vaihingen an der Enz||DE|4894|896
La Salud||CU|2287|-8242
Kondotty||IN|1114|7597
Minaçu|Minacu|BR|-1353|-4822
West Kelowna||CA|4986|-11958
Schererville||US|4148|-8745
Burton||US|4300|-8362
Matsubushi||JP|3592|13981
Yoshioka||JP|3844|14088
Esztergom||HU|4779|1874
Heshan||CN|3552|11951|Shandong
Peliyagoda||LK|697|7988
Turnu Măgurele|Turnu Magurele|RO|4375|2487
Rusera||IN|2575|8603
Desāīganj|Desaiganj|IN|2062|7996
Ridgecrest||US|3562|-11767
Inozemtsevo||RU|4409|4309
Windsor||US|4185|-7264|Connecticut
Uvarovo||RU|5198|4226
Eagle Pass||US|2871|-10050
Zighout Youcef||DZ|3653|671
Zarzal||CO|440|-7607
Agawam||US|4207|-7261
Gobernador Virasora||AR|-2805|-5603
Maddūr|Maddur|IN|1258|7704
Pilón|Pilon|CU|1991|-7732
Longxing||CN|3019|10606|Chongqing
Osipovichi||BY|5331|2863
Utan||ID|-618|10695
Nongstoin||IN|2552|9126
Weatherford||US|3276|-9780
Ituberá|Itubera|BR|-1374|-3915
Czerwionka-Leszczyny||PL|5015|1868
Chillán Viejo|Chillan Viejo|CL|-3662|-7213
Moriki||NG|1287|649
Rāikot|Raikot|IN|3065|7560
West Elkridge||US|3921|-7673
Makuhari||JP|3565|14005
Ain el Hadjel||DZ|3567|388
Maiurno||SD|1342|3367
Pomasqui||EC|-5|-7845
Dinapur Cantonment||IN|2564|8502
Tanuma||JP|3637|13958
Jhālod|Jhalod|IN|2310|7416
Shwe Lin Ban||MM|1690|9607
Köthen|Koethen|DE|5175|1197
Partinico||IT|3805|1312
Kuvandyk||RU|5148|5736
Karera||IN|2546|7814
Września|Wrzesnia|PL|5233|1757
Sens||FR|4820|328
Cervia||IT|4426|1235
Pakwach||UG|246|3150
East Chicago||US|4164|-8745
Le Gosier||GP|1621|-6149
Beluru||MY|398|11410
Porto da Folha||BR|-992|-3728
Santo Tomás|Santo Tomas|CO|1076|-7475
Sabaa Aiyoun||MA|3390|-537
Murlīganj|Murliganj|IN|2590|8700
Gusev||RU|5459|2220
Laon||FR|4956|363
Itacaré|Itacare|BR|-1428|-3900
Soron||IN|2789|7875
Mondragone||IT|4111|1389
Amphoe Sikhiu||TH|1490|10171
Tecamachalco||MX|1888|-9773
Santo Antônio do Sudoeste|Santo Antonio do Sudoeste|BR|-2607|-5373
El Charco||CO|248|-7811
Bideford||GB|5102|-421
Rochester||GB|5139|51
Avola||IT|3691|1514
Chaupimarca||PE|-1041|-7646
Kibondo||TZ|-359|3072
Yenişehir|Yenisehir|TR|4026|2965
Geislingen an der Steige||DE|4862|983
Redmond||US|4427|-12117|Oregon
Änew|AEnew|TM|3789|5852
Boukadir||DZ|3607|113
Delfzijl||NL|5333|692
Partille||SE|5774|1211
Mukher||IN|1871|7737
Ceper||ID|-767|11068
Vandiyūr|Vandiyur|IN|991|7816
Chuk Yuen||HK|2235|11419
Alandi||IN|1868|7390
Bahār|Bahar|IR|3491|4844
Nasirshahr||IR|3549|5114
Nasir Abaad||IR|3561|5116
Bah-Bah||PH|861|12591
Jacksonville||US|3487|-9211|Arkansas
Bignona||SN|1281|-1623
Socorro Mission Number 1 Colonia||US|3164|-10629
Târnăveni|Tarnaveni|RO|4633|2430
Pabellón de Arteaga|Pabellon de Arteaga|MX|2215|-10228
Pattāmbi|Pattambi|IN|1080|7618
Tekkali||IN|1861|8424
Sue||JP|3359|13050
Horki||BY|5429|3099
Duliajan||IN|2736|9532
Duliajan Oil Town||IN|2736|9531
Marghera||IT|4545|1222
Carmona||ES|3747|-565
Camas||ES|3740|-603
Kombissiri||BF|1207|-134
Manga||BF|1166|-107
Lambersart||FR|5065|303
Ruidian||CN|2553|9841
Riihimäki|Riihimaeki|FI|6074|2478
Fray Bernardino de Sahagún|Fray Bernardino de Sahagun|MX|1977|-9858
Gorlice||PL|4966|2116
Bühl|Buehl|DE|4870|814
Anapu||BR|-347|-5120
Kopargo||BJ|984|154
Kaman||TR|3936|3372
Pandacaqui||PH|1517|12065
Kāraippudūr|Karaippudur|IN|1106|7731
Norwood||US|4219|-7120|Massachusetts
Gangxia||CN|2254|11406
Kyenjojo||UG|63|3062
Bom Jesus das Selvas||BR|-448|-4685
Xizhou||TW|2428|12069
Nazaré|Nazare|BR|-1304|-3901
Foça|Foca|TR|3867|2676
Ambikāpuram|Ambikapuram|IN|1079|7665
Karasuk||RU|5374|7804
Rancharia||BR|-2223|-5089
Sūryampālaiyam|Suryampalaiyam|IN|1140|7771
Gerede||TR|4080|3220
Buturlinovka||RU|5083|4060
Tula de Allende||MX|2006|-9934
Motipur||IN|2625|8516
Kurunegala||LK|748|8037
Isakogorka||RU|6445|4065
Sanqu||CN|2964|10562
Toshbuloq||UZ|4092|7158
Qingshizui||CN|3747|10143
Ālangulam|Alangulam|IN|886|7750
Mouzaïa|Mouzaia|DZ|3647|269
Grarem||DZ|3652|633
El Copey||CO|1015|-7396
Addanki||IN|1581|7997
Shipley||GB|5383|-177
Northampton||US|4233|-7264
Englewood||US|4089|-7397|New Jersey
Hammamet||DZ|3545|795
Bemetāra|Bemetara|IN|2172|8153
Sept-Îles|Sept-Iles|CA|5020|-6638
Mühlheim am Main|Muehlheim am Main|DE|5012|883
Rūdehen|Rudehen|IR|3573|5191
Warstein||DE|5144|835
Randudongkal||ID|-710|10932
Bulan||PH|1267|12388
Hiji||JP|3337|13153
Bamba||ML|1038|-715
Formia||IT|4126|1361
Nanga Eboko||CM|468|1237
Cajati||BR|-2474|-4812
Honchō|Honcho|JP|4189|14069
Sandanski||BG|4157|2328
Zlatopil||UA|4938|3622
Tainai||JP|3806|13941
Lake Magdalene||US|2807|-8247
Carauari||BR|-488|-6690
Milak||IN|2861|7917
Losal||IN|2740|7492
Majayjay||PH|1415|12147
Kartaly||RU|5306|6064
Tsushima||JP|3421|12929|Nagasaki
Sequeira||PT|4055|-723
Hāyk’|Hayk'|ET|1130|3968
Lamin||GM|1335|-1643
Longaví|Longavi|CL|-3596|-7168
Alirajpur||IN|2230|7436
Sa Kaeo||TH|1381|10207
Pārdi|Pardi|IN|2051|7295
Meissen||DE|5116|1347
Kochubeyevskoye||RU|4464|4185
Al Khurmah||SA|2191|4203
Sumpango||GT|1465|-9073
Esquel||AR|-4291|-7132
Balapulang||ID|-705|10910
Unterschleißheim|Unterschleissheim|DE|4828|1158
Perry Hall||US|3941|-7646
Bearsden||GB|5592|-433
Makutano||KE|126|3510
Zhifeng||CN|2965|10578
Maryville||US|3576|-8397
Zheleznogorsk-Ilimskiy||RU|5658|10413
Bozyazı|Bozyazi|TR|3611|3296
Kinwat||IN|1963|7820
Wood Green||GB|5160|-12
San Felipe||MX|2148|-10122|Guanajuato
Marapanim||BR|-72|-4770
Pasan||IN|2316|8193|Madhya Pradesh
Lālgola|Lalgola|IN|2442|8825
Goioerê|Goioere|BR|-2418|-5303
Utraula||IN|2732|8242
Luwingu||ZM|-1026|2993
Uithoorn||NL|5224|483
Ghazaouet||DZ|3510|-186
Mananwala||PK|3159|7369
Baikunthpur||IN|2326|8256
Nālūt|Nalut|LY|3187|1098
Migdal Ha‘Emeq|Migdal Ha'Emeq|IL|3268|3524
Jowai||IN|2544|9219
Ankazobe||MG|-1832|4712
Khust||UA|4817|2330
Yangiqo‘rg‘on|Yangiqo'rg'on|UZ|4119|7172
Courtenay||CA|4969|-12499
Oliva||ES|3892|-12
Bushey||GB|5164|-36
Ochira||IN|913|7651
An Trạch|An Trach|VN|907|10540
Miracema||BR|-2141|-4220
Rāpar|Rapar|IN|2357|7065
Ambodifotatra||MG|-1698|4985
Hobart||US|4153|-8726
Massaguet||TD|1248|1544
Ölgii|OElgii|MN|4897|8996
Ben Mehidi||DZ|3677|791
Terme||TR|4121|3697
Jammu Cantonment||IN|3270|7486
Chortkiv||UA|4902|2580
Frankfort||US|3820|-8487|Kentucky
Bānswāda|Banswada|IN|1838|7788
Nanya||CN|3108|10809
Rich||MA|3226|-450
Conceição das Alagoas|Conceicao das Alagoas|BR|-1991|-4839
Mehlville||US|3851|-9032
Bang Bo District||TH|1358|10082
Rufā‘a|Rufa'a|SD|1476|3337
Neuburg an der Donau||DE|4873|1119
Hosadurga||IN|1380|7628
Majie||CN|3346|10496|Gansu
Ramanayyapeta||IN|1695|8224
Trappes||FR|4877|202
Greer||US|3494|-8223
Voúla|Voula|GR|3784|2378
Elburgon||KE|-30|3581
Hutan Melintang||MY|388|10093
Aioi||JP|3480|13447
Sant Pere de Ribes||ES|4126|177
Kungyangon||MM|1644|9602
San Donato Milanese||IT|4541|927
Gierłoż|Gierloz|PL|5408|2150
Yio Chu Kang||SG|139|10385
Lansing||US|4156|-8754|Illinois
Harrison||US|4097|-7371|New York
Prata||BR|-1931|-4892
Narra||PH|927|11840
Aiud||RO|4631|2372
Passira||BR|-800|-3558
Monterey||US|3660|-12189
Rodez||FR|4435|257
Mīnjūr|Minjur|IN|1328|8026
West Islip||US|4071|-7331
Desert Hot Springs||US|3396|-11650
Geilenkirchen||DE|5097|612
Kpandu||GH|700|29
Sonāmukhi|Sonamukhi|IN|2331|8741
Fukiage-fujimi||JP|3610|13945
Zheshan||CN|3615|11895
Kiến An|Kien An|VN|1057|10537|An Giang
Kukshi||IN|2221|7476
Zeitz||DE|5105|1214
Kansad||IN|2107|7288
American Fork||US|4038|-11180
Rendsburg||DE|5430|967
Mytilene||GR|3911|2656
Saky||UA|4513|3360
Ippy||CF|627|2122
Bergerac||FR|4485|48
Kālāvad|Kalavad|IN|2221|7038
Tomilino||RU|5566|3795
Higashikagawa||JP|3421|13434
Olindina||BR|-1137|-3833
Novyi Rozdil||UA|4947|2413
Jashpur Nagar||IN|2289|8414
Arapoti||BR|-2416|-4983
Dabat||ET|1298|3776
Gutin||ET|957|3664
Wacha||ET|715|3582
Māvelikara|Mavelikara|IN|926|7656
Pokhvistnevo||RU|5365|5213
Dalnerechensk||RU|4593|13374
Segrate||IT|4549|930
Central||US|3055|-9104
Hadapu Zhen||CN|3423|10422
Newburgh||US|4150|-7401
Truskavets||UA|4928|2350
Dhanaura||IN|2896|7826
Patigi||NG|873|576
Buri Ram||TH|1499|10310
Turubah||SA|2826|4292
Maisí|Maisi|CU|2025|-7415
Jalgaon Jamod||IN|2105|7653
Pallipuram||IN|976|7636
Annemasse||FR|4619|624
Vinaròs|Vinaros|ES|4047|48
Rio Pardo de Minas||BR|-1561|-4254
Sujānpur|Sujanpur|IN|3232|7561
Annigeri||IN|1543|7543
Adrogué|Adrogue|AR|-3480|-5838
Busogo||RW|-156|2954
La Garde||FR|4312|601
Juan Griego||VE|1108|-6397
Piravam||IN|987|7650
Álvares Machado|Alvares Machado|BR|-2208|-5147
Kraksaan||ID|-776|11340
Chamblee||US|3389|-8430
Tampin||MY|247|10223
Schwandorf in Bayern||DE|4933|1211
Ganderbal||IN|3423|7477
Bardaskan||IR|3526|5797
Uliyazhathura||IN|858|7692
Millville||US|3940|-7504
Durango||ES|4317|-263
Nhlazatje||ZA|-2604|3079
Thung Song||TH|816|9968
Ulu Kelang||MY|318|10177
North Andover||US|4270|-7114
Miranda||BR|-2024|-5638
Bramsche||DE|5241|797
Mandi||IN|3171|7693
SeaTac||US|4745|-12229
Atholi||IN|1139|7576
Fazilpur||PK|3218|7507
Elmira||US|4209|-7681
Cocal||BR|-347|-4156
Newton Mearns||GB|5577|-433
Shiggaon||IN|1499|7522
Plettenberg||DE|5121|787
Pandua||IN|2307|8829
Metepec||MX|1925|-9960
Spring Valley||US|3274|-11700|California
Ban Chang||TH|1272|10106
Amirdzhan||AZ|4043|4998
Stockbridge||US|3354|-8423
Whitehorse||CA|6072|-13505
Chatan||JP|2631|12777
Glen Ellyn||US|4188|-8807
Tikil Dingay||ET|1298|3704
Popondetta||PG|-877|14823
Pūnch|Punch|IN|3377|7409
Kandyagash||KZ|4947|5742
Zaventem||BE|5088|447
Burgos||PH|1573|12057
Monroeville||US|4042|-7979
Lagunillas||VE|850|-7139|Mérida
Kelkheim||DE|5014|845
Ayoun El Atrous||MR|1666|-961
Kottaikādu|Kottaikadu|IN|1226|7998
Dobropillya||UA|4847|3709
Benicia||US|3805|-12216
Cruz del Eje||AR|-3073|-6480
Itabela||BR|-1658|-3955
Hāngal|Hangal|IN|1476|7512
Honda||CO|521|-7474
Veendam||NL|5311|688
Hiratachō|Hiratacho|JP|3543|13282
Talamba||PK|3053|7224
Jhadeshwar||IN|2171|7303
Tupanatinga||BR|-875|-3734
Sīdī Ghāzī|Sidi Ghazi|EG|3121|3105
Nuevo México|Nuevo Mexico|MX|2076|-10344
Batubulan||ID|-862|11526
Berriozábal|Berriozabal|MX|1680|-9327
Longsha||CN|3064|10824
Driefontein||ZA|-2697|3044
Miguel Pereira||BR|-2245|-4347
Daventry||GB|5226|-116
Polūr|Polur|IN|1251|7912
Ōuda-yamaguchi|Ouda-yamaguchi|JP|3446|13595
Fredericksburg||US|3830|-7746
Ermont||FR|4899|226
Dabajuro||VE|1102|-7068
Sheohar||IN|2651|8529
Jogonalan||ID|-770|11054
Miyaodai||JP|3385|13071
Bezhetsk||RU|5778|3670
Massamá|Massama|PT|3875|-928
Vinkovci||HR|4529|1880
Suisun||US|3824|-12204
Neukirchen-Vluyn||DE|5145|655
Perumbavoor||IN|1011|7647
Bố Hạ|Bo Ha|VN|2145|10620
Gundlupēt|Gundlupet|IN|1181|7669
Lennestadt||DE|5112|807
Sachīn|Sachin|IN|2109|7288
Lipkovo||MK|4216|2159
Aberdeen||US|4546|-9849|South Dakota
Conchal||BR|-2233|-4717
Sungai Dua||MY|544|10043
Argun||RU|4329|4587
Kakiri||UG|42|3239
Cranberry Township||US|4068|-8011
Garfield Heights||US|4142|-8161
Cataño|Catano|PR|1844|-6612
Cornelius||US|3549|-8086
Badr||EG|3058|3071|Beheira
Koynanagar||IN|1740|7377
Wegberg||DE|5114|628
Lohne||DE|5267|824
Casa Branca||BR|-2177|-4709
Poykovskiy||RU|6100|7189
Oakdale||US|4496|-9296|Minnesota
Pô|Po|BF|1117|-114
Sibulan||PH|936|12328
Leichlingen||DE|5111|702
Goryachiy Klyuch||RU|4463|3914
Gölbaşı|Goelbasi|TR|3778|3764|Adıyaman Province
Rillieux-la-Pape||FR|4582|490
Gotegaon||IN|2303|7948
Oak Forest||US|4160|-8774
Dronten||NL|5252|572
Machagai||AR|-2693|-6005
Matosinhos||PT|4118|-869
Llallagua||BO|-1842|-6658
Shcherbinka||RU|5550|3756
Kevelaer||DE|5158|625
Shangi||RW|-240|2901
Kalwākurti|Kalwakurti|IN|1666|7849
Chengjiang||CN|2987|10638
Yahaba||JP|3961|14115
Mima||JP|3405|13414
Sheoganj||IN|2514|7307
Garner||US|3571|-7861
Devanahalli||IN|1325|7771
Rhennouch||TN|3394|1006
Irará|Irara|BR|-1205|-3877
Drexel Hill||US|3995|-7529
Vestal||US|4209|-7605
North Kingstown||US|4155|-7147
Ojinaga||MX|2957|-10454
Mkuranga||TZ|-712|3921
Xinmin||CN|3040|10739|Chongqing
Ajalpan||MX|1838|-9726
’Aïn el Hammam|'Ain el Hammam|DZ|3656|431
Mranggen||ID|-703|11052
Polysayevo||RU|5460|8628
Saalfeld||DE|5065|1137
Aleysk||RU|5250|8277
Pichanal||AR|-2332|-6422
Tultitlán de Mariano Escobedo|Tultitlan de Mariano Escobedo|MX|1965|-9917
Javea||ES|3878|17
Leifeng||CN|2820|11285
Āron|Aron|IN|2438|7742
Villa Dolores||AR|-3195|-6519
Aleksandrovskoye||RU|4471|4300
Kamyshlov||RU|5685|6271
Yitang||CN|3426|11789
Yinqiao Zhen||CN|2575|10012
Santa Maria||PH|1695|12044|Ilocos
Villemomble||FR|4888|250
Jinqiao||CN|3127|12159
Brierley Hill||GB|5248|-212
Batifa||IQ|3717|4301
Saint Helier||JE|4919|-210
Sahavato||MG|-2060|4833
Mirnyy||RU|6276|4034
Shanwa||TZ|-317|3377
Kagadi||UG|94|3081
Pop||UZ|4087|7111
Kitsuki||JP|3342|13162
Bella Vista||US|3648|-9427
Melrose||US|4246|-7107
Kafr Qāsim|Kafr Qasim|IL|3211|3498
Fitchburg||US|4296|-8947|Wisconsin
Bultfontein||ZA|-2829|2615
Muswell Hill||GB|5159|-14
Hōjō|Hojo|JP|3398|13278
Apaseo el Alto||MX|2046|-10062
Rincón de Romos|Rincon de Romos|MX|2223|-10232
Guasipati||VE|748|-6190
Byaroza||BY|5253|2498
Mirandópolis|Mirandopolis|BR|-2113|-5110
Wellesley||US|4230|-7129
Ukiha||JP|3336|13075
Dịch Vọng|Dich Vong|VN|2103|10580
Enterprise||US|3132|-8586|Alabama
Winchester||US|3613|-11512|Nevada
Tizi Gheniff||DZ|3659|377
Kintinian||GN|1160|-938
Hadagalli||IN|1502|7593
Houqiao||CN|2532|9828
Patran||IN|2996|7605
Yanaul||RU|5627|5493
Camiri||BO|-2004|-6352
San Francisco Acuautla||MX|1935|-9886
Qiryat Mal’akhi|Qiryat Mal'akhi|IL|3173|3475
Tharād|Tharad|IN|2440|7163
Labasa||FJ|-1643|17936
Yaguachi Nuevo||EC|-210|-7969
Slidell||US|3028|-8978
Deli Tua||ID|351|9868
Missour||MA|3305|-399
Sanctorum||MX|1910|-9825
Morro Agudo||BR|-2073|-4806
Panāgar|Panagar|IN|2329|8000
Terneuzen||NL|5134|383
Baunatal||DE|5125|941
Eséka|Eseka|CM|365|1077
Dāsna|Dasna|IN|2868|7752
Bogd||MN|4467|10217
Ennis||IE|5284|-899
Kroměříž|Kromeriz|CZ|4930|1739
Sfizef||DZ|3523|-24
Pierrefitte-sur-Seine||FR|4897|236
West Springfield||US|4211|-7262|Massachusetts
Dodge City||US|3775|-10002
Ban Bang Kadi||TH|1400|10055
Lovech||BG|4313|2472
Kulittalai||IN|1093|7841
Sulur||IN|1102|7713
Mocímboa|Mocimboa|MZ|-1132|4035
Sant Vicenç dels Horts|Sant Vicenc dels Horts|ES|4139|201
Kofelē|Kofele|ET|707|3878
Geldrop||NL|5142|556
Paragould||US|3606|-9050
Szentes||HU|4666|2026
El Campello||ES|3843|-40
Jhawarian||PK|3236|7262
Rangia||IN|2645|9161
Maywood||US|3399|-11819|California
Melgaço|Melgaco|BR|-180|-5071
Königsbrunn|Koenigsbrunn|DE|4828|1089
Kolpashevo||RU|5832|8290
Bungu||TZ|-763|3906
Zanandore||BI|-325|3011
Le Kremlin-Bicêtre|Le Kremlin-Bicetre|FR|4881|236
Seguin||US|2957|-9796
Tapah Road||MY|417|10120
Bāmor Kalān|Bamor Kalan|IN|2489|7815
Sisak||HR|4547|1638
Umargām|Umargam|IN|2020|7275
Watamu||KE|-335|4002
Welingara||GM|1340|-1667
Shirley||US|4080|-7287
Livingston||US|4080|-7431
Round Lake Beach||US|4237|-8809
Martorell||ES|4147|193
Longhua||CN|2921|10621
Sabana de Torres||CO|739|-7350
Morón de la Frontera|Moron de la Frontera|ES|3712|-545
Nalbāri|Nalbari|IN|2644|9144
Termas de Río Hondo|Termas de Rio Hondo|AR|-2749|-6486
Kuangshi||CN|3807|11405
Cheraga||DZ|3677|296
Dagestanskiye Ogni||RU|4212|4819
Muchun||TJ|3988|6918
Baesweiler||DE|5091|619
Toyoshina||JP|3630|13790
Traipu||BR|-997|-3700
Bad Neuenahr-Ahrweiler||DE|5054|711
Sterling||US|3901|-7743|Virginia
Pallikunnu||IN|1189|7536
Zolotonosha||UA|4967|3204
Giannitsá|Giannitsa|GR|4079|2241
Şāfītā|Safita|SY|3482|3612
Margasari||ID|-709|10902
Charata||AR|-2722|-6119
Kurihashi||JP|3613|13970
Middletown||US|4145|-7442|New York
Remuera||NZ|-3688|17480
Nasirabad||PK|2738|6792
Jaciara||BR|-1597|-5497
Zhengxing||CN|2946|10613
Guangcun||CN|1964|10935
Trittāla|Trittala|IN|1080|7613
Elorza||VE|706|-6950
Buurhakaba||SO|280|4408
Vadnagar||IN|2379|7264
Gasuba||ET|672|3757
Sijunjung||ID|-70|10098
Sunbury-on-Thames||GB|5140|-42
Jaswantnagar||IN|2688|7890
Champs-sur-Marne||FR|4885|260
Vicuña|Vicuna|CL|-3004|-7071
Fountain||US|3868|-10470
Sønderborg|Sonderborg|DK|5491|979
Saratoga Springs||US|4308|-7378|New York
Ehingen||DE|4828|973
Zarechnyy||RU|5681|6133|Sverdlovsk Oblast
Newry||GB|5418|-634
Nong Phai||TH|1599|10106
Santa Rosa de Copán|Santa Rosa de Copan|HN|1477|-8878
Afzalgarh||IN|2939|7867
Monção|Moncao|BR|-349|-4525
Kirkwood||US|3858|-9041
Qibray||UZ|4139|6946
Drexel Heights||US|3214|-11103
Dogomet||GN|1059|-1118
Tristán Suárez|Tristan Suarez|AR|-3489|-5857
Chongkan||CN|3016|10561
Gangāpur|Gangapur|IN|1970|7501|Maharashtra
Deer Park||US|4076|-7333|New York
Nedroma||DZ|3501|-175
Xinsheng||CN|3084|10772|Chongqing
Rijssen||NL|5231|652
Melton Mowbray||GB|5277|-89
Presidente Tancredo Neves||BR|-1345|-3942
Mahna||IN|3023|7499
Wiesloch||DE|4930|870
Batken||KG|4006|7082
Lafayette||US|3999|-10509|Colorado
Loutété|Loutete|CG|-430|1385
João Alfredo|Joao Alfredo|BR|-786|-3559
Lijun||CN|3819|10612
Zawyat ech Cheïkh|Zawyat ech Cheikh|MA|3264|-592
São José do Norte|Sao Jose do Norte|BR|-3201|-5204
Ballitoville||ZA|-2954|3121
Boyabat||TR|4147|3477
Neftekumsk||RU|4476|4499
Al Aşābi‘ah|Al Asabi'ah|LY|3203|1287
Fridley||US|4509|-9326
Allen||AR|-3898|-6783
Khmilnyk||UA|4956|2796
West Scarborough||US|4357|-7039
Queensbury||US|4338|-7361
Rāipur|Raipur|IN|3031|7809|Uttarakhand
Samungli||PK|3024|6692
Aleshtar||IR|3386|4826
Heiligenhaus||DE|5133|697
Charef||DZ|3462|280
Mī’ēso|Mi'eso|ET|923|4076
Takahagi||JP|3672|14072
El Dabaa||EG|3103|2844
Almuñécar|Almunecar|ES|3673|-369
Matam||SN|1566|-1326
Gondomar||PT|4114|-853
Nahualá|Nahuala|GT|1484|-9132
Porto Belo||BR|-2716|-4855
Águas Santas|Aguas Santas|PT|4121|-858
Evesham||GB|5209|-195
Menuma||JP|3622|13938
Roslindale||US|4229|-7112
Mponela||MW|-1353|3374
Rodniki||RU|5711|4174
Kasamwa||TZ|-285|3243
Eṭ Ṭīra|Et Tira|IL|3223|3495
Nkoteng||CM|452|1203
Aparecida do Taboado||BR|-2009|-5109
Hanwang||CN|3334|10501|Gansu
Mathur||IN|1317|8025
Prokuplje||RS|4323|2159
Ashington||GB|5518|-156
Luotian||CN|3052|10856
Sitges||ES|4124|181
Lucas||BR|-1633|-5593
Brufut||GM|1339|-1675
Rexburg||US|4383|-11179
Lagoa Vermelha||BR|-2821|-5153
Phuntsholing||BT|2685|8939
Aarschot||BE|5099|484
Dorstfeld||DE|5150|741
Sundern||DE|5133|800
Aix-les-Bains||FR|4569|591
Nova Prata||BR|-2878|-5161
Wheeling||US|4006|-8072|West Virginia
Mantena||BR|-1878|-4098
Luruaco||CO|1062|-7515
Shaker Heights||US|4147|-8154
Vila do Conde||PT|4135|-875
Barcelos||BR|-97|-6293
Bhimber||PK|3297|7408
Iskandar||UZ|4155|6970
Mutum||BR|-1980|-4144
Plaque||GW|1188|-1562
Nowy Dwór Mazowiecki|Nowy Dwor Mazowiecki|PL|5243|2072
Paramonga||PE|-1067|-7783
Mililani Town||US|2145|-15802
Theniet el Had||DZ|3587|203
Quijingue||BR|-1075|-3921
Novogrudok||BY|5359|2582
Tomohon||ID|132|12480
Bergenfield||US|4093|-7400
Marshalltown||US|4205|-9291
Pilar do Sul||BR|-2381|-4772
Lagoa Seca||BR|-717|-3585
Az̧ Z̧āhirīyah|Az Zahiriyah|PS|3141|3497
Água Azul do Norte|Agua Azul do Norte|BR|-679|-5047
Catemaco||MX|1842|-9511
Tehri||IN|3039|7848
Contla||MX|1933|-9817
Novoaleksandrovsk||RU|4550|4123
Māgadi|Magadi|IN|1296|7722
Itako||JP|3593|14055
Gibara||CU|2111|-7613
Panauti̇̄|Panauti|NP|2758|8551|Bagmati Province
Mertule Maryam||ET|1083|3827
Kotel’nich|Kotel'nich|RU|5830|4834
Kariba||ZW|-1652|2880
Pūvātūparamba|Puvatuparamba|IN|1127|7589
Hebao||CN|2957|10554
Villaviciosa de Odón|Villaviciosa de Odon|ES|4036|-390
Cabrero||CL|-3703|-7240
Sofifi||ID|74|12756
Guerou||MR|1708|-1204
Ōmiya|Omiya|JP|3655|14042
Hōryūji|Horyuji|JP|3461|13574
Sita Road||PK|2703|6785
Tucker||US|3385|-8422
Bouknadel||MA|3412|-674
São Miguel do Iguaçu|Sao Miguel do Iguacu|BR|-2535|-5424
Bou Hanifia el Hamamat||DZ|3531|-5
Ouled Slama Fouaga||DZ|3655|311
Shakhtarske||UA|4835|3640
Nutley||US|4082|-7416
Bezons||FR|4892|221
Mu‘aydhir Rawḑat Rāshid|Mu'aydhir Rawdat Rashid|QA|2526|5140
Mékhé|Mekhe|SN|1511|-1662
Kulmbach||DE|5010|1145
Yunji||CN|2992|10734
Ninomiya||JP|3530|13926
Bāspalli|Baspalli|IN|1754|7836
Roldanillo||CO|441|-7615
Ōmachi|Omachi|JP|3650|13787
Mulchén|Mulchen|CL|-3772|-7224
Atkarsk||RU|5188|4501
Pombos||BR|-814|-3540
Bad Zwischenahn||DE|5318|800
Novo Oriente||BR|-553|-4077
Selm||DE|5170|747
Kirkby in Ashfield||GB|5310|-124
Mechernich||DE|5059|665
Mahād|Mahad|IN|1808|7342
Gabriel Leyva Solano||MX|2566|-10864
Wickford||GB|5161|52
Piscinola||IT|4089|1423
Lake Jackson||US|2903|-9543
Ammi Moussa||DZ|3587|111
Boboniessoko||CI|697|-666
Grimma||DE|5123|1272
Ezhupunna||IN|982|7630
Tanout||NE|1497|889
Abarkūh|Abarkuh|IR|3113|5328
Awara||JP|3622|13619
Sānkrāil|Sankrail|IN|2255|8823
Tuxpan||MX|1956|-10338|Jalisco
Kalach-na-Donu||RU|4869|4353
Caransebeş|Caransebes|RO|4542|2222
Mae Sai||TH|2043|9988
Ribeira||ES|4274|-844
Port Moody||CA|4928|-12282
Bouansa||CG|-422|1376
Lambari d'Oeste||BR|-1532|-5800
Mirassol d'Oeste||BR|-1568|-5809
Plum||US|4050|-7975
Ismayilli||AZ|4078|4815
Huruta||ET|815|3935
Ch’ench’a|Ch'ench'a|ET|625|3757
Nuwara Eliya||LK|697|8078
Wārāseonī|Waraseoni|IN|2176|8004
Shingū|Shingu|JP|3373|13598|Wakayama
Karlskoga||SE|5933|1452
Maryborough||AU|-2554|15270
Beldānga|Beldanga|IN|2393|8826
Inajá|Inaja|BR|-890|-3782
Friedberg||DE|5034|876|Hesse
Oiapoque||BR|384|-5184
Burngreave||GB|5339|-146
Arai||JP|3700|13823|Niigata
Kętrzyn|Ketrzyn|PL|5408|2138
San Pedro||CR|993|-8405
Dashi||CN|3490|10519|Gansu
Bali||CM|589|1001
San Carlos||UY|-3479|-5492
Campos Sales||BR|-707|-4038
Xiaodu||CN|2996|10589
Peñaranda|Penaranda|PH|1535|12100
Denton||GB|5346|-212
Windsor||US|3855|-12282|California
Jilādiguda|Jiladiguda|IN|1733|7853
Sausar||IN|2166|7880
Maevatanana||MG|-1695|4683
Conceição da Barra|Conceicao da Barra|BR|-1859|-3973
Moothakunnam||IN|1019|7620
Tepeaca||MX|1897|-9790
Bakhchysaray||UA|4476|3386
West Chicago||US|4188|-8820
Sestao||ES|4331|-301
Pathirappally||IN|954|7632
Oued Zenati||DZ|3632|716
Jászberény|Jaszbereny|HU|4750|1992
Tarui||JP|3537|13653
Kuanchuan||CN|3417|10554
Hamminkeln||DE|5173|659
Hadgāon|Hadgaon|IN|1950|7766
Malekān|Malekan|IR|3714|4610
Malkara||TR|4089|2690
Chandrapura||IN|2375|8612
Allen Park||US|4226|-8321
Soroca||MD|4816|2828
Ilgın|Ilgin|TR|3828|3191
San Rafael Abajo||CR|983|-8429
Rājaldesar|Rajaldesar|IN|2803|7447
Madang||PG|-522|14579
Sol’-Iletsk|Sol'-Iletsk|RU|5116|5499
Roșiorii de Vede|Rosiorii de Vede|RO|4412|2498
Wilmette||US|4207|-8772
Jardim||BR|-758|-3928|Ceará
Manduria||IT|4040|1764
Imperial Beach||US|3258|-11711
Eibar||ES|4318|-247
Juquitiba||BR|-2393|-4707
Muhorro||UG|92|3075
Glen Cove||US|4086|-7363
Premià de Mar|Premia de Mar|ES|4149|237
Shalqar||KZ|4783|5962
Pachor||IN|2371|7673
Syracuse||US|4109|-11206|Utah
Cleckheaton||GB|5372|-171
Santa Rita de Cássia|Santa Rita de Cassia|BR|-1101|-4452
Santiago de Tolú|Santiago de Tolu|CO|952|-7558
Sādri|Sadri|IN|2519|7345
Mīrānpur|Miranpur|IN|2929|7795
Azhoor||IN|864|7680
Abasolo||MX|2045|-10153
Maryland Heights||US|3871|-9043
Aïn Attig|Ain Attig|MA|3389|-697
Orlová|Orlova|CZ|4985|1843
Emmendingen||DE|4812|785
Tamansourt||MA|3176|-811
Ashford||GB|5143|-46|England
Nā’īn|Na'in|IR|3286|5309
Caldas da Rainha||PT|3940|-914
Kullattūr|Kullattur|IN|1294|8019
Mazhan||CN|2521|9848
Khrestivka||UA|4815|3836
Bulakamba||ID|-687|10896
Saint-Josse-ten-Noode||BE|5085|437
Mason City||US|4315|-9320
Balussheri||IN|1145|7583
Pulupandan||PH|1052|12280
Cisterna di Latina||IT|4159|1283
Saint-Constant||CA|4537|-7357
Yamagata||JP|3548|13677|Gifu
Malargüe|Malarguee|AR|-3548|-6959
Kālānwāli|Kalanwali|IN|2984|7497
Akesalayi||CN|3717|7969
Carlow||IE|5284|-693
Crofton||US|3900|-7669
Acari||BR|-2282|-4334
Shakaskraal||ZA|-2945|3122
Krč|Krc|CZ|5004|1445
Huimanguillo||MX|1783|-9339
Brodnica||PL|5326|1940
Kadodara||IN|2116|7296
Anderson||US|3450|-8265|South Carolina
Paris 04 Hôtel-de-Ville|Paris 04 Hotel-de-Ville|FR|4886|235
Eagle Mountain||US|4031|-11201
Sŏnbong|Sonbong|KP|4235|13038
Unggi||KP|4234|13041
Jiasi||CN|2912|10645
Boane||MZ|-2604|3233
Gaur||NP|2676|8528
Chakapara||IN|2263|8835
Nanminda||IN|1142|7582
Mandirituba||BR|-2578|-4933
Grimsby||CA|4320|-7957
Parit Buntar||MY|513|10049
Payathonzu||MM|1532|9839
Puerto Boyacá|Puerto Boyaca|CO|598|-7459
Quesada||CR|1033|-8443
Dieppe||CA|4608|-6469
Nokha||IN|2510|8412|Bihar
Castillejos||PH|1493|12020
Svendborg||DK|5506|1061
K’ola Diba|K'ola Diba|ET|1242|3733
Amba Giorgis||ET|1277|3762
May Cadera||ET|1407|3657
Kyaka II Refugee Camp||UG|37|3111
Hendrina||ZA|-2616|2972
Ans||BE|5066|552
Santo Antônio do Monte|Santo Antonio do Monte|BR|-2009|-4529
Kayyerkan||RU|6938|8774
Kattumannarkoil||IN|1128|7956
Leandro N. Alem||AR|-2760|-5532
Kalamb||IN|1904|7396
Āndippatti|Andippatti|IN|1000|7762
Vallauris||FR|4358|705
Siburan||MY|137|11040
Algemesí|Algemesi|ES|3919|-44
Winchester||US|3919|-7816|Virginia
Nayoro||JP|4435|14246
Liangshui||CN|3343|10481
Corrente||BR|-1044|-4516
Lindenhurst||US|4069|-7337
Lapão|Lapao|BR|-1138|-4183
Mueda||MZ|-1166|3955
Santo Amaro da Imperatriz||BR|-2769|-4878
Teyateyaneng||LS|-2915|2775
Taverny||FR|4903|222
Icatu||BR|-278|-4407
Arumuganeri||IN|857|7809
Zakopane||PL|4930|1995
Elamanchili||IN|1755|8286
Ubatã|Ubata|BR|-1421|-3953
Illkirch-Graffenstaden||FR|4853|772
Bady Bassitt||BR|-2092|-4945
Krasnoural’sk|Krasnoural'sk|RU|5836|6004
Badr Ḩunayn|Badr Hunayn|SA|2378|3879
La Teste-de-Buch||FR|4463|-115
Demak||ID|-689|11064
Sebeş|Sebes|RO|4596|2357
Adichānallūr|Adichanallur|IN|888|7672
Hayang||KR|3591|12882
Grombalia||TN|3660|1050
Doboj||BA|4473|1809
Busselton||AU|-3365|11535
Spanaway||US|4710|-12243
Ouro Sogui||SN|1561|-1332
Laitumkhrah||IN|2557|9190
Belmont||US|3752|-12228|California
Gulābpura|Gulabpura|IN|2590|7466
Redenção|Redencao|BR|-423|-3873|Ceará
Longton||GB|5298|-213
Bourzanga||BF|1368|-155
Forquilhinha||BR|-2875|-4947
Pāthardi|Pathardi|IN|1917|7517
Blangwa||CM|1278|1455
Overath||DE|5093|728
Akouda||TN|3587|1057
Mocajuba||BR|-258|-4951
Kouandé|Kouande|BJ|640|207
Kundarkhi||IN|2868|7879
Holbrook||US|4081|-7308
Kubang Semang||MY|540|10046
Permatang Kuching||MY|546|10038
Ukhrul||IN|2512|9436
El Abadia||DZ|3627|169
Gadhinglaj||IN|1622|7435
New London||US|4136|-7210
Horten||NO|5942|1048
Kerkera||DZ|3693|659
Ipameri||BR|-1772|-4816
Bilgrām|Bilgram|IN|2718|8003
Boutilimitt||MR|1755|-1470
Ali||IN|2852|7731
Kupyansk||UA|4971|3762
Conception Bay South||CA|4750|-5300
Simen||CN|3462|10501
Jāfarābād|Jafarabad|IN|2087|7137
Bidhūna|Bidhuna|IN|2680|7951
Bhelai||IN|2231|8261
Paso Robles||US|3563|-12069
Ayakudi||IN|1045|7755
Xiaomian||CN|3012|10653
Tualatin||US|4538|-12276
Nikolayevsk-on-Amure||RU|5315|14072
Vicência|Vicencia|BR|-766|-3533
Zhongshan||CN|3494|10588|Gansu
Leimen||DE|4935|869
Vettanād|Vettanad|IN|861|7694
São Joaquim|Sao Joaquim|BR|-2829|-4993
Yong Peng||MY|201|10307
Buzhake||CN|3707|7980
Moyotzingo||MX|1925|-9840
Wamba||NG|894|860
Circasia||CO|462|-7564
Novelda||ES|3838|-77
Njombé|Njombe|CM|458|966
Viñales|Vinales|CU|2262|-8371
Quibala||AO|-1073|1498
Balneário Piçarras|Balneario Picarras|BR|-2676|-4867
Fleming Island||US|3009|-8172
Āsandh|Asandh|IN|2952|7661
Betioky||MG|-2372|4438
San Giovanni Rotondo||IT|4171|1573
Baynjiwayn||IQ|3562|4595
Rathenow||DE|5261|1234
Panglong||MM|2410|9831
Sikonge||TZ|-563|3277
Nové Město|Nove Mesto|CZ|5008|1442
Perumpāvūr|Perumpavur|IN|1012|7648
Jiangxi||CN|3400|10520
Palmar de Varela||CO|1074|-7475
La Tebaida||CO|445|-7579
Chanpatia||IN|2694|8454
Tanguiéta|Tanguieta|BJ|1062|127
Winona||US|4405|-9164
Alfornelos||PT|3876|-921
Petershagen||DE|5238|897
Agua Caliente||US|3832|-12249
Afzalpur||IN|1720|7636
Katsuyama||JP|3606|13650
Long Thành|Long Thanh|VN|1079|10695
Épernay|Epernay|FR|4904|396
Villagrán|Villagran|MX|2051|-10100
Zomin Shaharchasi||UZ|3996|6840
Paciran||ID|-688|11238
Shalkar||KZ|4803|4890
Ndélé|Ndele|CF|841|2065
Laï|Lai|TD|940|1630
Asino||RU|5700|8616
Santa Uxía de Ribeira|Santa Uxia de Ribeira|ES|4255|-899
Labytnangi||RU|6666|6642
Gobindpur||IN|2263|8607
Thomasville||US|3588|-8008|North Carolina
Capitán Bermúdez|Capitan Bermudez|AR|-3282|-6072
Kayonza||RW|-195|3052
Hıdırbey|Hidirbey|TR|3621|3613
Casselberry||US|2868|-8133
Tikkotti||IN|1148|7562
Zaliohouan||CI|680|-624
Puchuan||CN|2470|9857
Ondangwa||NA|-1791|1598
Manari||BR|-896|-3763
Jarash||JO|3228|3590
Wangen||DE|4769|983
Gingee||IN|1225|7942
La Peca||PE|-561|-7844
Haverhill||GB|5208|44
Malinyi||TZ|-893|3613
Rāver|Raver|IN|2125|7604
Aso||JP|3294|13108
Kekem||CM|516|1002
Yigai'erqi||CN|3834|7747
Babat||ID|-711|11216
Catarroja||ES|3940|-40
Märsta|Maersta|SE|5962|1785
Kobylisy||CZ|5012|1445
Brilon||DE|5139|857
Villiers-le-Bel||FR|4901|240
Zuitai||CN|3333|10560
Vichy||FR|4613|343
Alaca||TR|4017|3484
Landsberg am Lech||DE|4805|1088
Eureka||US|4080|-12416
Cầu Diễn|Cau Dien|VN|2104|10577
Bāgepalli|Bagepalli|IN|1378|7780
Kotdwāra|Kotdwara|IN|2975|7852
Alexânia|Alexania|BR|-1608|-4851
Chiriguaná|Chiriguana|CO|936|-7360
East Saint Louis||US|3862|-9015
Garden City||US|3797|-10087|Kansas
Ibotirama||BR|-1219|-4322
Alton||US|3889|-9018|Illinois
Milton||US|4225|-7107|Massachusetts
Payakaraopeta||IN|1737|8257
Dedovsk||RU|5587|3712
Huatugou||CN|3826|9087
Hala'ib||EG|2222|3665
Ibnat||ET|1213|3805
Bhawanipur||IN|2645|8703
‘Anah|'Anah|IQ|3437|4198
Vohipaho||MG|-2355|4750
Miandrarivo||MG|-1943|4675
Taupo||NZ|-3868|17608
Jaglot||PK|3569|7462
Bayt Ḩanīnā|Bayt Hanina|PS|3183|3523
Smederevska Palanka||RS|4437|2096
Dhamas||SO|315|4134
Zeya||RU|5374|12726
Nova Soure||BR|-1123|-3848
Maghull||GB|5352|-294
Elamkunnapuzha||IN|1003|7622
Cyato||RW|-239|2919
University Park||US|2575|-8037
Ettumanoor||IN|967|7657
Rapallo||IT|4435|923
Kérouané|Kerouane|GN|927|-902
Caririaçu|Caririacu|BR|-704|-3928
Biłgoraj|Bilgoraj|PL|5054|2272
Tara||RU|5690|7437
Mapalo||ZM|-1294|2867
Auburn||US|4293|-7657|New York
Tawakule||CN|3776|8022
Raseborg||FI|5998|2344
Água Preta|Agua Preta|BR|-871|-3553
Lātehār|Latehar|IN|2374|8450
Kotovo||RU|5032|4481
Chengam||IN|1231|7879
Williston||US|4815|-10362
Ar Rudayyif||TN|3438|816
Novo Cruzeiro||BR|-1747|-4188
São Sebastião da Boa Vista|Sao Sebastiao da Boa Vista|BR|-171|-4953
Paramus||US|4094|-7408
Back Mountain||US|4134|-7600
Bukuya||UG|68|3182
Mundo Novo||BR|-1186|-4047
Qinglian||CN|3119|10924
West Milford||US|4113|-7437
Borşa|Borsa|RO|4766|2466
Iguaí|Iguai|BR|-1476|-4009
Ternivka||UA|4853|3607
Chancay||PE|-1157|-7727
Thuwal||SA|2228|3911
Las Breñas|Las Brenas|AR|-2709|-6108
Az Zarqā|Az Zarqa|EG|3121|3164
Potrerillos||HN|1523|-8796
Pucón|Pucon|CL|-3928|-7195
Rājgarh|Rajgarh|IN|2724|7662|Rajasthan
Siavonga||ZM|-1654|2871
Shovot||UZ|4166|6029
Nūr|Nur|IR|3657|5202
Jeffersontown||US|3819|-8556
Şāmitah|Samitah|SA|1660|4294
São Bernardo|Sao Bernardo|BR|-336|-4242
Aţfīḩ|Atfih|EG|2941|3125
Kumārapuram|Kumarapuram|IN|927|7643
Semīrom|Semirom|IR|3142|5157
Albania||CO|1116|-7259
Sungai Besar||MY|367|10099
Iba||PH|1533|11998
Boysun||UZ|3821|6721
Şafāshahr|Safashahr|IR|3061|5320
Sinkassé|Sinkasse|TG|1110|1
Verden||DE|5292|924
Komló|Komlo|HU|4619|1826
Dubrovnik||HR|4264|1811
Garden City||US|4233|-8333|Michigan
Qā’emīyeh|Qa'emiyeh|IR|2985|5159
Horn Lake||US|3496|-9003
Stoughton||US|4213|-7110
Easton||US|4069|-7522|Pennsylvania
Margherita||IN|2728|9567
Baraúna|Barauna|BR|-508|-3762
Lerum||SE|5777|1227
Freeport||BS|2653|-7870
Traralgon||AU|-3820|14654
Kulasēkarapuram|Kulasekarapuram|IN|909|7653
Chawinda||PK|3234|7471
Genda||BD|2383|9026
Parral||CL|-3614|-7183
Sankt Wendel||DE|4947|717
Kara-Kul’|Kara-Kul'|KG|4163|7267
Deder||ET|931|4144
Weidian||CN|3510|10557
Aldridge||GB|5261|-192
Prairieville||US|3030|-9097
Sāmba|Samba|IN|3256|7512
Niscemi||IT|3715|1439
Al-Quṭaynah|Al-Qutaynah|SD|1473|3227
Dix Hills||US|4080|-7334
San Giuseppe Vesuviano||IT|4084|1450
Buzen||JP|3361|13113
Zambezi||ZM|-1354|2310
Douglas||IE|5187|-844
Pirthīpur|Pirthipur|IN|2521|7875
Takada||JP|3530|13657
Vepagunta||IN|1778|8322
Dushi||CN|2915|10653
Hiragi||JP|3427|13413
Atotonilco el Alto||MX|2055|-10251
Sannois||FR|4897|225
Rösrath|Roesrath|DE|5090|718
Stabat||ID|373|9845
Piešťany|Piestany|SK|4859|1783
Boscoreale||IT|4077|1448
Gladstone||US|3920|-9455
La Joya||MX|3244|-11700
Feidh el Botma||DZ|3450|377
Nocchād|Nocchad|IN|1153|7575
Paete||PH|1436|12148
Taungup||MM|1886|9424
MacPherson||SG|133|10388
Muñiz|Muniz|AR|-3456|-5871
Canindé de São Francisco|Caninde de Sao Francisco|BR|-966|-3779
Okahandja||NA|-2198|1690
Cutler Ridge||US|2558|-8035
Stalybridge||GB|5348|-206
Vadipatti||IN|1008|7796
Shuikou||CN|2591|10931|Guizhou
Driyorejo||ID|-737|11262
Misantla||MX|1993|-9685
Bulqizë|Bulqize|AL|4149|2022
Culemborg||NL|5196|523
Reserva||BR|-2465|-5085
Imbé|Imbe|BR|-2998|-5013
Shenkottai||IN|898|7725
Bafoulabé|Bafoulabe|ML|1381|-1083
Baro||NG|862|642
‘Āmūdā|'Amuda|SY|3710|4093
Mūţ|Mut|EG|2549|2898
Edacchēri|Edaccheri|IN|1168|7562
Independence||US|3894|-8454|Kentucky
Nkambe||CM|663|1067
Lübbecke|Luebbecke|DE|5231|861
Chinguar||AO|-1256|1634
Triggiano||IT|4107|1693
La Unión|La Union|SV|1334|-8784
Banmankhi||IN|2589|8719
La Iguala||HN|1462|-8847
Catanauan||PH|1359|12232
Uchkuduk||UZ|4105|6278
Bolton||CA|4388|-7974
Srīnivāspur|Srinivaspur|IN|1334|7821
Sayula||MX|1988|-10360
Ilha Solteira||BR|-2043|-5134
Mühlacker|Muehlacker|DE|4895|884
Rocha||UY|-3448|-5433
Bor||SS|621|3156
Watertown||US|4397|-7591|New York
Salou||ES|4108|114
Naqādah|Naqadah|EG|2590|3272
Görogly|Goerogly|TM|4165|5992
Santa Helena||BR|-2486|-5433|Paraná
Qarah Ẕīā’ od Dīn|Qarah Zia' od Din|IR|3889|4503
Samokov||BG|4234|2356
Pedro Betancourt||CU|2273|-8129
Gonesse||FR|4899|245
Chāndur|Chandur|IN|1973|7917|Maharashtra
Arida||JP|3408|13512
Urachiche||VE|1016|-6901
Mahina||ML|1390|-1010
Indāpur|Indapur|IN|1830|7325|Maharashtra
Varappuzha||IN|1008|7627
Wooster||US|4081|-8194
Camaiore||IT|4394|1030
Tha Muang||TH|1396|9964
Fontana||AR|-2742|-5904
Goianinha||BR|-627|-3521
San Jose||PH|1018|12557|Caraga
Achern||DE|4863|808
Quảng Phú|Quang Phu|VN|1282|10808
Katha||MM|2418|9634
Hartbeespoort||ZA|-2573|2787
Bessemer||US|3340|-8695
Kemrī|Kemri|IN|2881|7920
Merrimack||US|4287|-7149
Mtinko||TZ|-455|3485
Babaeski||TR|4143|2710
Alattūr|Alattur|IN|1065|7653
Gamboma||CG|-188|1586
Ash Shaykh Zuwayd||EG|3122|3411
Mananjary||MG|-2123|4834
Vera Cruz||BR|-2972|-5250|Rio Grande do Sul
Muntok||ID|-207|10516
Lemon Grove||US|3274|-11703
Bela||IN|2556|8443|Bihar
Monfalcone||IT|4580|1353
Krishnāpuram|Krishnapuram|IN|915|7652
Goseong||KR|3498|12832
Brasiléia|Brasileia|BR|-1102|-6875
Kyrenia||CY|3534|3332
Kartārpur|Kartarpur|IN|3144|7550
Kalat||PK|2903|6659
Marabella||TT|1031|-6145
Gwanda||ZW|-2094|2901
La Mesa||CO|527|-7392
Māmidālapādu|Mamidalapadu|IN|1585|7801
Karhal||IN|2700|7894
Coração de Maria|Coracao de Maria|BR|-1223|-3875
Vigneux-sur-Seine||FR|4870|241
Cavaillon||FR|4383|504
Kpozoun||BJ|723|221
Lar||IN|2620|8397
Pitangui||BR|-1968|-4489
Albano Laziale||IT|4173|1266
Grodzisk Mazowiecki||PL|5210|2063
Ath||BE|5063|378
Kūdligi|Kudligi|IN|1490|7639
Kankakee||US|4112|-8786
Praktiseer||ZA|-2458|3032
Rambouillet||FR|4864|183
Ružomberok|Ruzomberok|SK|4907|1931
Sacramento||BR|-1987|-4744
Birine||DZ|3564|322
Montebelluna||IT|4578|1205
Wethersfield||US|4171|-7265
Bristol||US|3660|-8219|Tennessee
Highbury||GB|5155|-10
Pineda de Mar||ES|4163|269
Hualmay||PE|-1110|-7761
McHenry||US|4233|-8827
Benicarló|Benicarlo|ES|4042|43
Cherbourg||FR|4964|-162
Holubivka||UA|4864|3864
Alīganj|Aliganj|IN|2749|7917
Strausberg||DE|5258|1389
Armentières|Armentieres|FR|5069|288
Villarrobledo||ES|3927|-260
Apan||MX|1971|-9845
Stantsiya Novyy Afon||GE|4308|4084
Fukuechō|Fukuecho|JP|3270|12885
Al Wajh||SA|2623|3646
Guabo||EC|-324|-7983
Sibi||ML|1238|-834
Baloda Bāzār|Baloda Bazar|IN|2166|8216
Francisco I. Madero||MX|2577|-10327
Manihāri|Manihari|IN|2534|8762
Saugus||US|4246|-7101
Sé|Se|BJ|651|183
Kottur||IN|1054|7698
Ron Phibun||TH|818|9985
Propriá|Propria|BR|-1021|-3684
Makubetsu||JP|4537|14182
Kara Suu||KG|4070|7287
Dar Chioukh||DZ|3490|349
Magdalena de Kino||MX|3063|-11096
Gubakha||RU|5884|5755
Stevens Point||US|4452|-8957
Faizpur||IN|2117|7586
Cartago||CR|986|-8392
West Linn||US|4537|-12261
Okuta||NG|922|320
Lunel||FR|4368|414
Cobija||BO|-1103|-6877
Nova Esperança|Nova Esperanca|BR|-2318|-5220
Weiterstadt||DE|4990|859
Shuanglu||CN|2949|10576
Cayambe||EC|4|-7815
Superior||US|4672|-9210
Cuilo||AO|-824|1953
Dalfsen||NL|5251|626
Mukai-awagasaki||JP|3663|13664
Chiavari||IT|4432|932
Akyurt||TR|4014|3309
Supía|Supia|CO|545|-7565
Kulp||TR|3850|4101
Birnin Kudu||NG|1145|948
Pavlovsk||RU|5045|4012|Voronezh Oblast
Ceeldheer||SO|385|4718
Trípoli|Tripoli|GR|3751|2238
Okha||RU|5359|14295
Diourou||ML|1369|-583
Sidi Akkacha||DZ|3646|130
Manāsa|Manasa|IN|2448|7514
Agía Varvára|Agia Varvara|GR|3799|2366
Remseck am Neckar||DE|4887|927
Teapa||MX|1756|-9295
Gibraltar||GI|3614|-535
Cachan||FR|4880|234
Fujikawaguchiko||JP|3549|13869
Barogo||BF|1255|-97
Echemmaia Est||MA|3208|-862
Sankarapatti||IN|1005|7875
Mevasseret Tsiyyon||IL|3180|3515
Veranópolis|Veranopolis|BR|-2894|-5155
Mutukula||TZ|-100|3142
Maramba||TZ|-505|3862
Cueto||CU|2065|-7593
Shofirkon Shahri||UZ|4012|6450
Gravina di Catania||IT|3756|1506
Nacimiento||CL|-3750|-7267
East Grinstead||GB|5112|-1
Le Grand-Quevilly||FR|4940|105
Gose||JP|3445|13573
Oulad Barhil||MA|3064|-847
Bongao||PH|503|11977
Níjar|Nijar|ES|3697|-221
Hennaya||DZ|3495|-137
Azazga||DZ|3674|437
Songadh||IN|2117|7356
Greenville||US|3314|-9611|Texas
Pauri||IN|3015|7878
Tosayamadachō-nakano|Tosayamadacho-nakano|JP|3360|13368
Shāhganj|Shahganj|IN|2605|8268
Magna||US|4071|-11210
Ocho Rios||JM|1841|-7710
Sooretama||BR|-1920|-4010
Jaguarão|Jaguarao|BR|-3257|-5338
Waka||ET|707|3717
Gurbetē|Gurbete|ET|1136|3695
Filakit||ET|1167|3880
Río de Teapa|Rio de Teapa|MX|1777|-9290
Las Pintitas||MX|2056|-10330
Wyszków|Wyszkow|PL|5259|2146
Mesagne||IT|4056|1781
Dhrol||IN|2257|7042
Batavia||US|4185|-8831|Illinois
Salor||UZ|4138|6935
Bielsk Podlaski||PL|5277|2319
Danvers||US|4258|-7093
Pallippatti||IN|1194|7840
Buy||RU|5848|4154
Boisbriand||CA|4562|-7383
São Martinho|Sao Martinho|PT|3264|-1694
Shoreview||US|4508|-9315
Paradise||US|3976|-12162|California
Fremont||US|4143|-9650|Nebraska
Smithtown||US|4086|-7320
Changsu||KR|3565|12752
Pearl||US|3227|-9013
Abbeville||FR|5011|184
Dafengdong||CN|2671|10781
Bandiagara||ML|1435|-361
El Monte||CL|-3368|-7098
Barwāh|Barwah|IN|2225|7604
Santa Catalina||PH|933|12286
Câmpia Turzii|Campia Turzii|RO|4655|2388
Rumoi||JP|4393|14164
Gao||BF|1165|-218
Avondale||NZ|-3688|17470
Nantuo||CN|2986|10753
Tsaratanana||MG|-1680|4765
Ventersdorp||ZA|-2631|2682
Estcourt||ZA|-2901|2987
Flint||GB|5324|-313
Ségbana|Segbana|BJ|1093|369
Mansfield City||US|4177|-7223
Al Wakrah||QA|2517|5160
Lebrija||ES|3692|-608
Neckarsulm||DE|4919|923
Luboń|Lubon|PL|5235|1689
Canidelo||PT|4112|-865
Rēzekne|Rezekne|LV|5651|2734
Planalto||BR|-1467|-4047
Jonava||LT|5508|2428
Mauganj||IN|2467|8187
Mercerville-Hamilton Square||US|4023|-7467
Caravaca||ES|3811|-186
Newton Aycliffe||GB|5462|-157
Tayu||ID|-654|11105
Bablāi|Bablai|IN|3036|7688
Terdāl|Terdal|IN|1649|7505
Nādbai|Nadbai|IN|2722|7720
Kapellen||BE|5131|444
North Creek||US|4782|-12218
El Amria||DZ|3552|-102
Lauf an der Pegnitz||DE|4951|1128
Sant Andreu de la Barca||ES|4145|197
Sprockhövel|Sprockhoevel|DE|5135|724
Marneuli||GE|4149|4480
Esquina||AR|-3001|-5953
Cinco Saltos||AR|-3882|-6806
Dougabougou||ML|1382|-612
Carbondale||US|3773|-8922
Kallidaikurichi||IN|869|7747
Dibba Al-Hisn||AE|2562|5627
Daud Khel||PK|3288|7157
Westport||US|4114|-7336
Yong’an|Yong'an|CN|3035|10751|Chongqing
Mitha Tiwana||PK|3225|7211
La Garenne-Colombes||FR|4890|225
Dellys||DZ|3692|391
Namapa-erati||MZ|-1371|3983
Badagry||NG|642|288
Zaltbommel||NL|5181|524
Izegem||BE|5091|321
Ashton in Makerfield||GB|5348|-265
Kakunyu||TZ|-101|3094
Espelkamp||DE|5238|862
Kahone||SN|1416|-1604
Lundu||MY|167|10985
Liwá|Liwa|OM|2453|5656
Universidade Rural||BR|-2277|-4369
Kaisarianí|Kaisariani|GR|3796|2377
Bombo||UG|57|3252
Montigny-lès-Metz|Montigny-les-Metz|FR|4910|615
San Miniato Basso||IT|4369|1084
Parabiago||IT|4556|895
Iwŏn-ŭp|Iwon-up|KP|4032|12866
Taloda||IN|2156|7421
Ad Dujayl||IQ|3385|4423
Metallostroy||RU|5980|3055
Papeete||PF|-1753|-14957
Portishead||GB|5148|-277
Bir Jdid||MA|3337|-799
Chacarita||CR|998|-8478
Yuanyang||CN|3479|10478|Gansu
Poldokhtar||IR|3315|4771
Matoury||GF|485|-5232
Lei Tung||HK|2224|11416
Murugampālaiyam|Murugampalaiyam|IN|1108|7732
Tougan||BF|1307|-307
Kuoyiqi||CN|3735|7972
Sapouy||BF|1155|-177
Bāgh-e Malek|Bagh-e Malek|IR|3152|4989
Báigōng Jiēdào|Baigong Jiedao|CN|3029|10803
Yalgo||BF|1293|-85
Aplahoué|Aplahoue|BJ|693|168
Bingen am Rhein||DE|4997|790
Medina||US|4114|-8186
Bay Shore||US|4073|-7325
Kahului||US|2089|-15647
Elói Mendes|Eloi Mendes|BR|-2161|-4557
Rawson||AR|-4330|-6511|Chubut
Zhuyang||CN|2906|10594
Balakliya||UA|4946|3684
Bi’r al ‘Abd|Bi'r al 'Abd|EG|3102|3301
Alingsås|Alingsas|SE|5793|1253
Mon||IN|2674|9506
Kheri||IN|2790|8080
Canarana||BR|-1168|-4177|Bahia
Leisure City||US|2550|-8043
Onyar||CN|4385|8178
Bilsi||IN|2813|7891
Erzin||TR|3695|3620
Vernon Hills||US|4222|-8798
Yihe||CN|3116|10808|Chongqing
Moutsamoudou||KM|-1217|4440
Al Mālikīyah|Al Malikiyah|SY|3718|4214
Kebili||TN|3370|897
Hazro City||PK|3391|7249
Durleşti|Durlesti|MD|4702|2876
Oktyabr’sk|Oktyabr'sk|RU|5317|4870
Dar el Haj Taïeb|Dar el Haj Taieb|TN|3478|1074
Batalha||BR|-403|-4208|Piauí
Xialu||CN|2994|10808
Bambesi||ET|975|3473
Āt’aye|At'aye|ET|1035|3994
La Unión|La Union|CL|-4029|-7308
Comiso||IT|3695|1461
Miyawaka||JP|3372|13064
Ngunut||ID|-811|11202
Fray Bentos||UY|-3312|-5831
Zionsville||US|3995|-8626
Basi||IN|3059|7684|Punjab
Āyanchēri|Ayancheri|IN|1163|7567
Sanchez-Mira||PH|1856|12123
Wiehl||DE|5095|755
Guaiúba|Guaiuba|BR|-404|-3864
Ayorou||NE|1473|92
Kottūru|Kotturu|IN|1482|7622
Anjad||IN|2204|7506
Norco||US|3393|-11755
Isla||MX|1803|-9553
Chinnalapatti||IN|1028|7792
Narasannapeta||IN|1841|8404
Wasco||US|3559|-11934|California
Al ‘Awwāmīyah|Al 'Awwamiyah|SA|2659|4998
Wah Fu||HK|2225|11414
Saikai||JP|3298|12968
Colomadu||ID|-753|11075
Ongallur-II||IN|1079|7622
Kokopo||PG|-434|15227
Pereiaslav||UA|5007|3145
Mount Pleasant||US|4270|-8786|Wisconsin
Nagarote||NI|1227|-8656
Piri||AO|-853|1444
Quinze-Vingts||FR|4885|237
Fortuna Foothills||US|3266|-11441
Rheinbach||DE|5063|695
Laranjal Paulista||BR|-2305|-4784
Tirmitine||DZ|3665|398
Westhoughton||GB|5355|-252
Rāmpur|Rampur|IN|2981|7745|Uttar Pradesh
Reforma||MX|1786|-9315
Semiluki||RU|5168|3903
Haqqulobod||UZ|4092|7212
Gediz||TR|3899|2939
Mendi||PG|-615|14366
Telerghma||DZ|3612|635
San Antonio||PH|1531|12086|Central Luzon
Ariguaní|Ariguani|CO|1025|-7400
Lago Sul||BR|-1585|-4788
Tierralta||CO|817|-7606
Wanaraja||ID|-717|10798
Aklera||IN|2441|7657
Mirganj||IN|2637|8433|Bihar
Kūdlu|Kudlu|IN|1253|7498
Barberton||US|4101|-8161
Kināna|Kinana|SD|1404|3317
Fleetwood||GB|5393|-301
Kunisaki||JP|3355|13173
Puerto Colombia||CO|1099|-7495
Tamboril||BR|-483|-4032
Kingsville||US|2752|-9786
Tekkalakote||IN|1553|7688
Sangzhe||CN|2928|10840
Statesville||US|3578|-8089
Douglas||IM|5415|-448
Plainview||US|4078|-7347|New York
Laurel||US|3910|-7685|Maryland
Igarapava||BR|-2004|-4775
Astorga||BR|-2323|-5167
Diawala||CI|1011|-547
Água Boa|Agua Boa|BR|-1405|-5216
Frome||GB|5123|-232
Berber||SD|1802|3398
Carrollton||US|3358|-8508|Georgia
Rizal||PH|1571|12111
Çan|Can|TR|4003|2705
Felana||ET|946|4218
Iradan||KG|4027|7210
Susaki||JP|3339|13329
Sintra||PT|3848|-939
Mungaoli||IN|2441|7810
Ōno-hara|Ono-hara|JP|3428|13227
Ixtaczoquitlán|Ixtaczoquitlan|MX|1885|-9706
Eboli||IT|4062|1506
Arlon||BE|4968|582
Congleton||GB|5316|-221
Fedj M’Zala|Fedj M'Zala|DZ|3641|594
Budhlāda|Budhlada|IN|2993|7556
Weinstadt-Endersbach||DE|4881|936
Diaoubé|Diaoube|SN|1292|-1417
Welahan||ID|-680|11072
Romano Banco||IT|4542|911
Matsubase||JP|3265|13067
Marolambo||MG|-2005|4812
Anuppānadi|Anuppanadi|IN|990|7814
Rugeley||GB|5276|-194
Encrucijada||CU|2262|-7986
Altınşehir|Altinsehir|TR|3774|3823
Fukagawa||JP|4371|14204
South Pasadena||US|3412|-11815
Devonport||AU|-4118|14635
Shituo||CN|2972|10714
Bou Tlelis||DZ|3557|-90
Bank Colony||BD|2384|9025
Kaouara||CI|1009|-519
Maâtkas|Maatkas|DZ|3660|398
Innoshima||JP|3428|13318
Reengus||IN|2736|7557
Ogwashi-Uku||NG|618|652
Schmallenberg||DE|5115|829
Sutrāpāra|Sutrapara|IN|2084|7048
Magugu||TZ|-402|3577
Bandar Sri Sendayan||MY|267|10187
Hennigsdorf||DE|5264|1320
Camden Town||GB|5154|-14
Santiago Papasquiaro||MX|2504|-10542
Apaseo el Grande||MX|2055|-10069
Encontrados||VE|906|-7223
Maravilha||BR|-2676|-5317
Four Corners||US|2833|-8165|Florida
Craíbas|Craibas|BR|-962|-3677
Aksu||KZ|4242|6983|Turkistan
Itapuranga||BR|-1556|-4995
Ban Talat Bueng||TH|1307|10100
South Laurel||US|3907|-7685
Garrafão do Norte|Garrafao do Norte|BR|-193|-4705
Guépaouo|Guepaouo|CI|647|-571
Tōno|Tono|JP|3932|14153
Malazgirt||TR|3915|4254
Kodoli||IN|1767|7403|Maharashtra
Campos Gerais||BR|-2124|-4576
Lubalo||AO|-915|1928
Asheboro||US|3571|-7981
Dimbaza||ZA|-3283|2722
Baden||AT|4801|1623
Camanducaia||BR|-2276|-4614
Bokoro||TD|1238|1706
Al ‘Idwah|Al 'Idwah|EG|2870|3077
Phulera||IN|2687|7524
São José da Lapa|Sao Jose da Lapa|BR|-1970|-4396
Rosario de Lerma||AR|-2499|-6558
Tralee||IE|5227|-970
Ḑamad|Damad|SA|1710|4278
Buenaventura Lakes||US|2834|-8135
Chellalat el Adhaouara||DZ|3594|342
Mahates||CO|1023|-7519
Matundasi||TZ|-845|3328
Vanves||FR|4882|229
Colón|Colon|AR|-3390|-6110|Buenos Aires
Ciudad de Allende||MX|2528|-10002
Clinton||US|4184|-9019|Iowa
Zevenaar||NL|5193|607
Tianwei||TW|2389|12052
Alagoa Grande||BR|-704|-3563
El Hadjar||DZ|3680|774
Mount Pleasant||US|4360|-8477|Michigan
Dardoq||UZ|4082|7283
Temse||BE|5113|421
El Kseur||DZ|3668|486
Bishop Auckland||GB|5466|-168
San Juan||CR|996|-8408
Novo Aripuanã|Novo Aripuana|BR|-512|-6038
Mashiko||JP|3647|14010
Sungai Udang||MY|227|10214
Szczytno||PL|5356|2099
Costa Rica||BR|-1854|-5313
Yabayo||CI|594|-660
Vernon||FR|4909|146
Conde||BR|-1181|-3761|Bahia
Renigunta||IN|1365|7951
Piracaia||BR|-2305|-4636
Basi||IN|2683|7605|Rajasthan
Twentynine Palms||US|3414|-11605
Old Harbour||JM|1794|-7711
Garmisch-Partenkirchen||DE|4749|1110
Al Fūlah|Al Fulah|SD|1173|2836
El Zulia||CO|793|-7260
Zouma||CN|3057|10844
Khoni||IN|1932|7306
Vileyka||BY|5449|2691
Ocoyoacac||MX|1927|-9946
Areraj||IN|2655|8468
Muttanampālaiyam|Muttanampalaiyam|IN|1108|7740
Oulad Ayad||MA|3220|-680
Guadalupe||CR|995|-8406
Huntley||US|4217|-8843
Lawas||MY|486|11541
Arenillas||EC|-355|-8007
Northolt||GB|5155|-37
Saaxo||SO|677|4680
Ishqoshim||TJ|3672|7161
Didim||TR|3738|2726
Poytug‘|Poytug'|UZ|4090|7224
Junnar||IN|1921|7388
São João dos Patos|Sao Joao dos Patos|BR|-650|-4370
Mehsi||IN|2636|8509
Edavai||IN|876|7669
Zawyat an Nwaçer|Zawyat an Nwacer|MA|3338|-762
Mangaldai||IN|2644|9203
Taman OUG||MY|307|10168
Montreux||CH|4643|691
Carmen de Patagones||AR|-4080|-6298
Melgar||CO|420|-7464
Oisterwijk||NL|5158|519
Naduvannūr|Naduvannur|IN|1149|7578
Harelbeke||BE|5085|331
Kluczbork||PL|5097|1822
Xenia||US|3968|-8393
Garbagnate Milanese||IT|4557|908
Paço de Arcos|Paco de Arcos|PT|3870|-929
Maracanã|Maracana|BR|-77|-4745
Kamo||JP|3766|13904
Wałcz|Walcz|PL|5328|1647
Marín|Marin|ES|4239|-870
Reisterstown||US|3947|-7683
Leiderdorp||NL|5216|453
Villa Nueva||AR|-3243|-6325
Ankazoabo||MG|-2228|4452
Encruzilhada do Sul||BR|-3054|-5252
Hmaw Bi||MM|1664|9762
Kokologo||BF|1219|-188
Novi Ligure||IT|4476|879
Falconara Marittima||IT|4363|1340
Gressier||HT|1854|-7253
Krishnarājpet|Krishnarajpet|IN|1267|7649
Tirāwari|Tirawari|IN|2980|7693
Kubinka||RU|5558|3670
Si Satchanalai||TH|1752|9976
Santo António|Santo Antonio|PT|3266|-1693
São Mamede de Infesta|Sao Mamede de Infesta|PT|4119|-861
Hayashino||JP|3500|13415
Telabastagan||PH|1512|12061
Murici||BR|-931|-3594
Mannachanallur||IN|1091|7870
Periyanayakkanpalaiyam||IN|1115|7695
Kālol|Kalol|IN|2261|7346|Gujarat
Kuttikkāttūr|Kuttikkattur|IN|1126|7588
Savigny-le-Temple||FR|4857|258
Longchi||CN|3695|11933|Shandong
Dano||BF|1115|-306
Or Akiva||IL|3251|3492
Jaynagar Majilpur||IN|2218|8842
Sagara||JP|3469|13820
Kailāras|Kailaras|IN|2630|7762
Shaykh Miskīn|Shaykh Miskin|SY|3283|3616
Wuma||CN|3085|10938
Giussano||IT|4570|921
Alice Springs||AU|-2370|13388
Herentals||BE|5118|483
Hammam Bou Hadjar||DZ|3538|-97
Vrbas||RS|4557|1964
Kaltan||RU|5353|8728
Siyazan||AZ|4108|4912
Milagres||BR|-731|-3895
La Virginia||CO|490|-7588
Ozëry|Ozery|RU|5486|3855
Nev’yansk|Nev'yansk|RU|5749|6021
Central 14th Street / Spring Road||US|3894|-7703
Chīpurupalle|Chipurupalle|IN|1831|8357
Green||US|4095|-8148
Brawley||US|3298|-11553
Scandiano||IT|4460|1070
Delitzsch||DE|5153|1234
Miguel Calmon||BR|-1143|-4060
Iringal||IN|1156|7562
Sham Tseng||HK|2237|11405
Dunga Bunga||PK|2975|7324
Jamjodhpur||IN|2190|7004
Yukon||US|3551|-9776
Treinta y Tres||UY|-3323|-5439
Nordenham||DE|5350|849
Lepe||ES|3725|-720
Chumukedima||IN|2582|9378
La Oliva||ES|2861|-1393
Thodiyoor||IN|908|7658
Sofiivska Borschahivka||UA|5041|3036
Ellendale||US|3523|-8983
Ginan||JP|3539|13678
Linxi||CN|4352|11803|Inner Mongolia
Dole||FR|4709|549
Nalhāti|Nalhati|IN|2430|8783
Jāmul|Jamul|IN|2125|8140
Aserrí|Aserri|CR|986|-8409
Rhyl||GB|5332|-349
Kāladi|Kaladi|IN|1082|7601
Shimo-furano||JP|4335|14238
Luotang||CN|3307|10526
Tōyō|Toyo|JP|3567|13981
Villeneuve-sur-Lot||FR|4441|70
Catandica||MZ|-1806|3317
Allerød|Allerod|DK|5587|1236
Forest Hills||US|4296|-8549
Santa Isabel do Rio Negro||BR|-41|-6502
Mégrine|Megrine|TN|3677|1024
Muhamma||IN|961|7636
Qo‘rg‘ontepa|Qo'rg'ontepa|UZ|4073|7276
Cumanacoa||VE|1025|-6392
Formosa do Rio Preto||BR|-1105|-4519
Semboku||JP|3971|14075
Ponmundam||IN|1095|7595
Mulamthuruthy||IN|990|7639
Gokarna||IN|1455|7432
Canarana||BR|-1355|-5227|Mato Grosso
Ureshinomachi-shimojuku||JP|3311|13000
Hertford||GB|5180|-8
Ganguwa||IN|2911|7570
Raisio||FI|6049|2217
Koregaon||IN|1865|7406|Maharashtra
Kāndla|Kandla|IN|2303|7022
Świecie|Swiecie|PL|5341|1845
Lafayette||US|3789|-12212|California
Krasnoarmeysk||RU|5102|4570|Saratov Oblast
Artvin||TR|4118|4182
Maao||PH|1049|12299
Almassora||ES|3995|-6
Ramsey||US|4526|-9345|Minnesota
Fokino||RU|4297|13241
Güroymak|Gueroymak|TR|3858|4202
Amizour||DZ|3664|490
Suitland||US|3885|-7692
Neapoli||GR|4065|2294
Sokoni||TZ|-643|3955
Suşehri|Susehri|TR|4016|3808
Huolu||CN|2939|10787
Erannoli||IN|1177|7552
Terlizzi||IT|4113|1655
Acatzingo||MX|1898|-9778
Tha Kham||TH|911|9923
Shahrak-e Ţāleqānī|Shahrak-e Taleqani|IR|3084|5020
Maksenyit||ET|1238|3755
Kārkala|Karkala|IN|1321|7499
Severobaykal’sk|Severobaykal'sk|RU|5564|10933
New Lenox||US|4151|-8797
Marco||BR|-312|-4015
Madison||US|3246|-9012|Mississippi
Neenah||US|4419|-8846
Dārwha|Darwha|IN|2031|7777
Alvin||US|2942|-9524
Vaudreuil-Dorion||CA|4540|-7403
Břeclav|Breclav|CZ|4876|1688
Chhota Udepur||IN|2230|7402
Les Ulis||FR|4868|217
Tōin|Toin|JP|3509|13660
Teluk Dalam||ID|57|9780
Marseille 02||FR|4330|537
Bečej|Becej|RS|4562|2003
Pāveh|Paveh|IR|3504|4636
Gueznaia||MA|3570|-589
Novo Progresso||BR|-715|-5538
Sarubetsu||JP|4287|14334
Santa Quitéria do Maranhão|Santa Quiteria do Maranhao|BR|-350|-4256
Didouche Mourad||DZ|3645|664
Omigawa||JP|3585|14062
Wexford||US|4063|-8006
Avanigadda||IN|1602|8092
Villanueva de la Serena||ES|3898|-580
Key West||US|2456|-8178
Río Guayabal de Yateras|Rio Guayabal de Yateras|CU|2037|-7502
Mussoorie||IN|3045|7807
Koper||SI|4555|1373
Lopez||PH|1388|12226
Almonte||ES|3726|-652
Tecax||MX|2021|-8929
Český Těšín|Cesky Tesin|CZ|4975|1863
Kuttippuram||IN|1084|7603
Punaauia||PF|-1763|-14960
Cangas do Morrazo||ES|4226|-878
Jaleshwar||IN|2180|8722
Retreat||ZA|-3406|1848
Kushikino||JP|3172|13027
Felipe Carrillo Puerto||MX|1958|-8805
Machachi||EC|-51|-7857
Cruzeiro||BR|-1579|-4794|Federal District
Linjiang||CN|2925|10596|Chongqing
Idstein||DE|5022|827
Haysyn||UA|4881|2938
Zirndorf||DE|4944|1095
Néa Filadélfeia|Nea Filadelfeia|GR|3803|2374
Geldermalsen||NL|5188|529
Randolph||US|4085|-7458|New Jersey
Tosa||JP|3350|13344
Żagań|Zagan|PL|5162|1531
Temple Terrace||US|2804|-8239
Bandar-e Deylam||IR|3005|5016
Luján de Cuyo|Lujan de Cuyo|AR|-3304|-6888
Jais||IN|2626|8155
Wilmslow||GB|5333|-223
Owatonna||US|4408|-9323
Staveley||GB|5327|-135
Kłodzko|Klodzko|PL|5043|1666
Anaime||CO|440|-7544
Yanzibu||CN|3451|11770
Kallam||IN|1858|7602
Bresso||IT|4554|919
Raojān|Raojan|BD|2254|9192
Pawāyan|Pawayan|IN|2807|8010
Homewood||US|3347|-8680|Alabama
Monsefú|Monsefu|PE|-687|-7987
Sahuarita||US|3196|-11096
Thetford-Mines||CA|4609|-7131
Los Palacios||CU|2259|-8325
Aş Şanamayn|As Sanamayn|SY|3307|3618
Melouza||DZ|3598|419
Valente Diaz||MX|1916|-9622
Mogtédo|Mogtedo|BF|1228|-84
Oyonnax||FR|4626|566
Narutō|Naruto|JP|3560|14042
Imsil||KR|3561|12728
Irugūr|Irugur|IN|1102|7706
Diébougou|Diebougou|BF|1096|-325
Krasnoarmeysk||RU|5610|3813|Moscow Oblast
Nabua||PH|1341|12337
Olpe||DE|5103|785
Jevargi||IN|1701|7677
Maple Valley||US|4739|-12205
Jumilla||ES|3848|-132
Az Zahrā’|Az Zahra'|LY|3268|1287
Huejotzingo||MX|1916|-9841
Zavodoukovsk||RU|5650|6655
Guaraí|Guarai|BR|-883|-4851
Coleraine||GB|5513|-667
Farnworth||GB|5355|-240
Arnstadt||DE|5084|1095
Mechcheri||IN|1183|7794
Silao||IN|2508|8543
Tchamba||TG|903|142
Mufumbwe||ZM|-1314|2501
Tacámbaro de Codallos|Tacambaro de Codallos|MX|1924|-10146
Khajuraho Group of Monuments||IN|2485|7993
Silapathar||IN|2759|9472
Al-'Alam||IQ|3471|4370
Noborito||JP|3562|13956
Hazelwood||US|3877|-9037
Troy||US|4004|-8420|Ohio
Dākor|Dakor|IN|2275|7315
Tall Rif‘at|Tall Rif'at|SY|3647|3709
Sepuka||TZ|-475|3453
Yoshii||JP|3625|13898
Horb am Neckar||DE|4844|869
Wadgaon||IN|1684|7431
Ḩaql|Haql|SA|2929|3495
Shanghuang||CN|3132|10948
Wągrowiec|Wagrowiec|PL|5281|1720
Aschersleben||DE|5176|1146
Kirimbi||RW|-226|2920
Lemoore||US|3630|-11978
Marcavelica||PE|-488|-8071
Hjørring|Hjorring|DK|5746|998
Rustāq|Rustaq|AF|3713|6983
Kelīshād va Sūdarjān|Kelishad va Sudarjan|IR|3255|5153
Karor||PK|3122|7095
Núi Sập|Nui Sap|VN|1026|10527
Deori Khās|Deori Khas|IN|2339|7902
Jandiāla|Jandiala|IN|3116|7562
Tejupilco de Hidalgo||MX|1891|-10015
Baima||CN|2940|10754
Concepcion Ibaba||PH|1392|12146
Balakrishnapuram||IN|1036|7800
Mint Hill||US|3518|-8065
Ridgewood||US|4098|-7412
Clydebank||GB|5590|-441
Bang Pakong||TH|1354|10099
Herdecke||DE|5140|744
Cangkat Jong||MY|399|10112
Piraí do Sul|Pirai do Sul|BR|-2453|-4995
Kot Diji||PK|2734|6871
Igaci||BR|-954|-3663
Frauenfeld||CH|4756|890
Panayāttur Vadakkumbhāgam|Panayattur Vadakkumbhagam|IN|895|7662
White River||ZA|-2533|3101
Quinta Do Conde||PT|3857|-904
Qilian||CN|3818|10024
Rinteln||DE|5219|908
Khān Neshīn|Khan Neshin|AF|3055|6379
Metemma||ET|1295|3616
Yehud Monosson||IL|3203|3489
Malinau||ID|359|11662
‘Aţārūt|'Atarut|PS|3187|3522
Urucurituba||BR|-313|-5816
Oullins||FR|4571|481
Mount Gambier||AU|-3783|14078
Mochibaru||JP|3176|13113
Le Creusot||FR|4681|442
Bacoli||IT|4080|1407
Riyāḑ al Khabrā’|Riyad al Khabra'|SA|2607|4355
Cabot||US|3497|-9202
Amandelbult||ZA|-2482|2730
Xituo||CN|3041|10822
Jarocin||PL|5197|1750
Pāsighāt|Pasighat|IN|2807|9533
Kheda||IN|2275|7269
Qacha’s Nek|Qacha's Nek|LS|-3012|2869
Nagar||IN|2742|7710
Eket||NG|464|792
Reedley||US|3660|-11945
Kamba||NG|1185|365
Ad-Dindar||SD|1333|3409
Soure||BR|-72|-4852
São João Nepomuceno|Sao Joao Nepomuceno|BR|-2154|-4301
Bafut||CM|608|1010
Heemstede||NL|5235|462
Edgewood||US|3942|-7629
Shek Kip Mei Estate||HK|2233|11417
Batabo||SY|3613|3674
Meadow Woods||US|2839|-8137
Beuningen||NL|5186|577
South Portland||US|4364|-7024
Viswanatham||IN|943|7780
Valle de Bravo||MX|1919|-10013
Aracoiaba||BR|-437|-3881|Ceará
Kamalāpuram|Kamalapuram|IN|1530|7648
Ekazhevo||RU|4321|4482
Zhongxing New Village||TW|2396|12069
New Milton||GB|5076|-167
Nubl||SY|3638|3699
Poranki||IN|1648|8071
Castelfranco Veneto||IT|4567|1193
Übach-Palenberg|UEbach-Palenberg|DE|5092|612
Shāhedshahr|Shahedshahr|IR|3557|5108
Oltiariq||UZ|4039|7147
Pangkalan Brandan||ID|402|9828
Val-d'Or||CA|4810|-7780
Parangipettai||IN|1149|7976
Anjozorobe||MG|-1840|4787
West Whittier-Los Nietos||US|3398|-11807
Andipalayam||IN|1109|7731
Ganghwa-gun||KR|3775|12649
Lebanon||US|4034|-7641|Pennsylvania
Tougué|Tougue|GN|1145|-1166
Adampur||IN|2928|7547|Haryana
Kakkanad||IN|1002|7634
Coulsdon||GB|5132|-14
Jacutinga||BR|-2229|-4661
Crowthorne||GB|5137|-79
Ōwa|Owa|JP|3620|13949
Mar de Ajó|Mar de Ajo|AR|-3673|-5668
Arame||BR|-489|-4600
San Vicente de Cañete|San Vicente de Canete|PE|-1308|-7639
Meckenheim||DE|5062|703
Helmstedt||DE|5223|1101
Indāpur|Indapur|IN|1812|7503|Maharashtra
Subaykhān|Subaykhan|SY|3485|4060
Hawarden||GB|5318|-303
Ninohe||JP|4029|14131
Kireyevsk||RU|5393|3792
Taquaritinga do Norte||BR|-790|-3604
Nakatsukuma||JP|3332|13044
Rottweil||DE|4817|863
Mixquiahuala de Juárez|Mixquiahuala de Juarez|MX|2023|-9921
Talikkulam||IN|1044|7609
Luzilândia|Luzilandia|BR|-346|-4237
Colonelganj||IN|2713|8170
The Palm Jumeirah||AE|2512|5514
Sendafa||ET|915|3902
Yoshida-kasugachō|Yoshida-kasugacho|JP|3768|13888
SS2||MY|312|10162
Quart de Poblet||ES|3948|-44
Zanesville||US|3994|-8201
Prince Edward||CA|4400|-7725
Mehndāwal|Mehndawal|IN|2698|8311
Soko||ID|-748|11243
Koelwār|Koelwar|IN|2558|8480
Xiasi||CN|2652|10778|Guizhou
Ganei Tikva||IL|3206|3487
Colleyville||US|3288|-9716
Bungku||ID|-255|12197
Salaga||GH|855|-52
Tupaciguara||BR|-1859|-4870
Navrongo||GH|1089|-109
Harūr|Harur|IN|1205|7848
Duiven||NL|5195|601
Canton||US|3424|-8449|Georgia
Repelón|Repelon|CO|1050|-7512
Thatcham||GB|5140|-126
Dongen||NL|5163|494
Luénoufla|Luenoufla|CI|707|-624
Mmopone||BW|-2457|2587
Assendelft||NL|5247|474
Senador Pompeu||BR|-559|-3937
Bannūr|Bannur|IN|1233|7686
Mūl|Mul|IN|2007|7968
Heppenheim an der Bergstrasse||DE|4964|863
Saddleworth||GB|5355|-200
Moskháton|Moskhaton|GR|3795|2368
Ossining||US|4116|-7386
Hŭkkyo-ri|Hukkyo-ri|KP|3880|12579
Motatán|Motatan|VE|939|-7059
Três Passos|Tres Passos|BR|-2746|-5393
Kuttampuzha||IN|1015|7674
Queimadas||BR|-1098|-3963|Bahia
Karuva||IN|895|7660
Salem||US|3729|-8005|Virginia
Malemba-Nkulu||CD|-804|2680
Aţ Ţafīlah|At Tafilah|JO|3084|3560
Ayutuxtepeque||SV|1374|-8920
Mwinilunga||ZM|-1174|2443
Dorāha|Doraha|IN|3080|7602
Koothanallur||IN|1072|7952
Zelino||MK|4198|2106
Limonar||CU|2295|-8141
Pfungstadt||DE|4981|860
Rickmansworth||GB|5164|-48
Khātegaon|Khategaon|IN|2260|7691
Neietsu||KR|3718|12847
San Rafael||CR|993|-8414
Burlington||US|4081|-9111|Iowa
Capão do Leão|Capao do Leao|BR|-3176|-5248
Saratoga Springs||US|4035|-11190|Utah
Nīlēshwar|Nileshwar|IN|1226|7514
Kamimaruko||JP|3632|13827
Tocopilla||CL|-2209|-7020
Idaga Hamus||ET|1419|3956
Chinahsen||ET|951|4261
Worabe||ET|785|3819
Majuro||MH|709|17138
Utena||LT|5550|2560
Querecotillo||PE|-484|-8065
Elmadağ|Elmadag|TR|3992|3323
Pudsey||GB|5380|-166
Kamaqhekeza||ZA|-2567|3186
Pérama|Perama|GR|3797|2357
Mpongwe||ZM|-1351|2816
Bom Jesus||BR|-907|-4436
Lamu||KE|-227|4090
Showţ|Showt|IR|3922|4477
Ixtepec||MX|1656|-9510
Ibatiba||BR|-2023|-4151
Melrose Park||US|4190|-8786
Edaicode||IN|838|7720
Coração de Jesus|Coracao de Jesus|BR|-1669|-4436
Ouled Mimoun||DZ|3490|-103
Guadalupe||PE|-725|-7948
Hénin-Beaumont|Henin-Beaumont|FR|5041|296
Salamína|Salamina|GR|3796|2350
Diego Martin||TT|1072|-6157
Starkville||US|3345|-8882
Omutninsk||RU|5867|5219
Rhosllannerchrugog||GB|5301|-306
Kadakkavoor||IN|868|7677
Dolynska||UA|4812|3278
Haludbani||IN|2275|8621
Shardara||KZ|4126|6797
King Khalid Military City||SA|2791|4555
Ituporanga||BR|-2741|-4960
Pita||GN|1106|-1239
Witham||GB|5180|64
Wassenaar||NL|5215|440
Veghel||NL|5162|555
Nerekhta||RU|5746|4057
Coloncito||VE|833|-7209
Nelidovo||RU|5623|3277
Pirapozinho||BR|-2228|-5150
Bad Honnef||DE|5064|723
Wierden||NL|5236|659
Chāndor|Chandor|IN|2033|7424
Orvault||FR|4727|-162
Sundarnagar||IN|3154|7690
Waddinxveen||NL|5204|465
Karungappalli||IN|910|7654
Amarpur||IN|2504|8690
Lochearn||US|3934|-7672
Gadkhol||IN|2164|7301
Jiwani||PK|2505|6175
Chanhassen||US|4486|-9353
Markkleeberg||DE|5128|1237
Profesor Salvador Mazza||AR|-2205|-6369
Banganapalle||IN|1532|7823
Yushkovo||RU|5556|3697
Anajatuba||BR|-326|-4462
Arizona||HN|1563|-8732
Khánh Hòa|Khanh Hoa|VN|1068|10517
Pangil||PH|1440|12147
Vynohradiv||UA|4814|2304
Obertshausen||DE|5007|885
Aïn Arnat|Ain Arnat|DZ|3619|531
Hercules||US|3802|-12229
Guamal||CO|914|-7422
Vohibinany||MG|-1735|4903
Emiliano Zapata||MX|1934|-9897|México
Panjim||CN|4401|8142
Anūpshahr|Anupshahr|IN|2836|7827
Cabagan||PH|1743|12177
Galt||US|3825|-12130
Jalālābad|Jalalabad|IN|2962|7744|Uttar Pradesh
Thamaga||BW|-2467|2554
Abala||ET|1423|3700
Requena||PE|-506|-7385
Quillabamba||PE|-1286|-7269
Chitaguppa||IN|1770|7722
Nantou||CN|2254|11392|Guangdong
Dimtu||ET|693|3813
Nanchital de Lázaro Cárdenas del Río|Nanchital de Lazaro Cardenas del Rio|MX|1807|-9441
Daura||NG|1303|832|Katsina State
Pszczyna||PL|4998|1895
Griesheim||DE|4986|857
Zittau||DE|5090|1481
Douar Dahmani||TN|3710|981
Prior Lake||US|4471|-9342
Bābra|Babra|IN|2185|7131
Aimorés|Aimores|BR|-1950|-4106
Guaporé|Guapore|BR|-2885|-5189
Phú Quý|Phu Quy|VN|1052|10893
Shamsābād|Shamsabad|IN|2754|7944|Uttar Pradesh
Tanabi||BR|-2063|-4965
Ibrā’|Ibra'|OM|2269|5853
Kithor||IN|2887|7794
Reinbek||DE|5352|1025
Kallūr Vadakummuri|Kallur Vadakummuri|IN|1025|7633
La Guaira||VE|1060|-6693
Guanajay||CU|2293|-8269
Itogawa||JP|3403|13525
Assemini||IT|3929|900
Grandview||US|3889|-9453
Clinton||US|3234|-9032|Mississippi
Wolfen||DE|5166|1227
Cândido Sales|Candido Sales|BR|-1550|-4124
Machhlīshahr|Machhlishahr|IN|2569|8241
Kinzan||KR|3610|12749
Yarmouth||US|4171|-7023
Surif City||PS|3165|3506
Choi Wan Estate (I & II)||HK|2233|11421
Goldasht||IR|3263|5144
Petrila||RO|4545|2342
Tebedu||MY|103|11036
Sainte-Thérèse|Sainte-Therese|CA|4564|-7383
Sapanca||TR|4069|3027
Donghol-Sigon||GN|1180|-1222
Ijūin|Ijuin|JP|3162|13040
Rumphi||MW|-1102|3386
Yuriria||MX|2021|-10113
Varel||DE|5340|814
Sandusky||US|4145|-8271
Zou||CI|698|-780
Reguiba||DZ|3356|670
Gros Islet||LC|1407|-6095
Balch Springs||US|3273|-9662
Mata Grande||BR|-912|-3773
Bagha Purana||IN|3069|7510
White Bear Lake||US|4508|-9301
Bhānder|Bhander|IN|2574|7875
Vilyuchinsk||RU|5293|15841
Maaseik||BE|5110|578
Brodowski||BR|-2099|-4766
Coudekerque-Branche||FR|5102|239
Chaska||US|4479|-9360
Taquari||BR|-2980|-5186
Limoeiro de Anadia||BR|-974|-3650
Chai Badan||TH|1520|10113
Azhikkōd|Azhikkod|IN|1192|7534
Pico Truncado||AR|-4680|-6796
Uttiramerūr|Uttiramerur|IN|1261|7976
Harvey||US|4161|-8765|Illinois
Dasūya|Dasuya|IN|3182|7565
Gursarāi|Gursarai|IN|2562|7918
Lučenec|Lucenec|SK|4833|1967
Middle River||US|3933|-7644
Woodstock||US|4231|-8845|Illinois
Mostovskoy||RU|4441|4079
Murree||PK|3391|7339
Piranhas||BR|-962|-3776
Pāonta Sāhib|Paonta Sahib|IN|3044|7762
Erlun||TW|2377|12041
Tirorā|Tirora|IN|2140|7993
Itaí|Itai|BR|-2342|-4909
Gelibolu||TR|4041|2667
Ardmore||US|3417|-9714
Lockport||US|4159|-8806|Illinois
Woodburn||US|4514|-12286
Malyn||UA|5077|2924
Nacka||SE|5931|1816
Phumĭ Véal Tônsay|Phumi Veal Tonsay|KH|1170|10458
Ciudad Altamirano||MX|1836|-10067
Fuhuan||CN|2883|10676
Netphen||DE|5092|810
Ambohidratrimo||MG|-1882|4743
Berchem-Sainte-Agathe||BE|5087|430
Coihueco||CL|-3663|-7183
Álamo|Alamo|MX|2091|-9768
Watermael-Boitsfort||BE|5080|441
Butzbach||DE|5043|867
Wyandotte||US|4221|-8315
Vezirköprü|Vezirkoeprue|TR|4114|3545
Oga||JP|3987|13985
Herblay-sur-Seine||FR|4899|217
Bardsīr|Bardsir|IR|2992|5657
Wendou Borou||GN|1143|-1388
Tatarsk||RU|5522|7598
Zhoubai||CN|2953|10882
Teluk Nibung||ID|300|9982
Rājgurunagar|Rajgurunagar|IN|1887|7390
Santa Ana||PE|-1287|-7272
Luchingu||TZ|-1090|3933
Flémalle-Haute|Flemalle-Haute|BE|5060|544
Gan Yavne||IL|3179|3471
Enzan||JP|3570|13873
Bologoye||RU|5789|3405
Victoria||AR|-3262|-6015
Saryaghash||KZ|4146|6917
Makó|Mako|HU|4622|2048
Ban Xénô|Ban Xeno|LA|1668|10499
Mauldin||US|3478|-8231
Pottaneri Nallakavundanpatti||IN|1180|7786
Belvidere||US|4226|-8884
Sidi Mérouane|Sidi Merouane|DZ|3652|626
Kamaruddinnagar||IN|2868|7705
Gauripur||IN|2608|8996
Rānia|Rania|IN|2952|7484
Phước An|Phuoc An|VN|1271|10830
Awati||CN|3861|7740
Tanjungtiram||ID|406|9837
Mugalivakkam||IN|1302|8017
Blackheath||GB|5146|1
Thazhecode||IN|1132|7598
Nohsar||PK|3024|6689
Yamazakichō-nakabirose|Yamazakicho-nakabirose|JP|3500|13455
Saiha||IN|2249|9298
Mosbach||DE|4935|915
Chinna Salem||IN|1163|7887
Āshkhāneh|Ashkhaneh|IR|3756|5692
Cuautlancingo||MX|1909|-9827
Canhotinho||BR|-888|-3619
Fuzuli||AZ|3960|4715
El Fahs||TN|3637|991
Xuân Mai|Xuan Mai|VN|2090|10558
Changxin||CN|3867|10633
Vayalār|Vayalar|IN|971|7634
Valls||ES|4129|125
Sanchaba||GM|1342|-1671
Raqo||ET|642|4585
Budaörs|Budaors|HU|4746|1896
Akune||JP|3202|13020
Sandomierz||PL|5068|2175
Pinheiral||BR|-2251|-4400
Roth||DE|4925|1109
Ris-Orangis||FR|4865|241
Hachimantai||JP|3990|14113
Las Flores||AR|-3601|-5910
Ahraura||IN|2502|8303
Lushan||CN|2665|10778
Rampachodavaram||IN|1744|8178
Villaricca||IT|4092|1419
Hannoversch Münden|Hannoversch Muenden|DE|5142|965
Māngrol|Mangrol|IN|2533|7651|Rajasthan
Springfield||US|3993|-7534|Pennsylvania
Campechuela||CU|2023|-7728
Akyazı|Akyazi|TR|4068|3062
Pirenópolis|Pirenopolis|BR|-1585|-4896
Belluno||IT|4614|1222
Ishii||JP|3407|13444
Shrīrangapattana|Shrirangapattana|IN|1242|7668
Moscow||US|4673|-11700
Rioja||PE|-606|-7717
Longcheng||CN|3500|10597
Milford||US|4214|-7152|Massachusetts
Ambam||CM|238|1128
West Memphis||US|3515|-9018
Kharkhauda||IN|2888|7691
Kantai||IN|2621|8530
Santa Perpètua de Mogoda|Santa Perpetua de Mogoda|ES|4153|218
Santa Cruz de los Taques||VE|1182|-7026
Ust’-Katav|Ust'-Katav|RU|5494|5818
Kanigiri||IN|1541|7951
Athens||US|3933|-8210|Ohio
Chengannūr|Chengannur|IN|932|7662
Vught||NL|5165|529
Mercer Island||US|4757|-12222
Lady Frere||ZA|-3170|2723
Elgin||GB|5765|-332
Sohāgpur|Sohagpur|IN|2270|7820
Lempäälä|Lempaeaelae|FI|6132|2375
Hattersheim||DE|5007|849
Chandauli||IN|2526|8327
Sīwah|Siwah|EG|2920|2552
Rumāḩ|Rumah|SA|2556|4716
Bridgeton||US|3943|-7523
Batu Berendam||MY|225|10225
Boussé|Bousse|BF|1266|-190
Kanbalu||MM|2320|9552
Yahyalı|Yahyali|TR|3810|3536
Christiana||ZA|-2791|2516
Nepomuceno||BR|-2123|-4523
Yŏnmu|Yonmu|KR|3613|12710
Sucy-en-Brie||FR|4877|253
Pak Phanang||TH|835|10020
Velur||IN|1111|7800
Paramathi Velur||IN|1119|7796
Mogaung||MM|2531|9694
Härnösand|Haernoesand|SE|6263|1794
Naubatpur||IN|2550|8496
Lainate||IT|4557|903
Conde||BR|-726|-3491|Paraíba
Kriens||CH|4703|829
Encarnación de Díaz|Encarnacion de Diaz|MX|2153|-10224
Rāmshīr|Ramshir|IR|3089|4941
Isleworth||GB|5148|-34
Sāndi|Sandi|IN|2729|7995
Maplewood||US|4073|-7427|New Jersey
Nyūzen|Nyuzen|JP|3694|13750
Xianglong||CN|3026|10658
Soledad||US|3642|-12133
Ellwangen||DE|4896|1013
Hindley||GB|5353|-258
Ar Ruways||AE|2411|5273
Dombe Grande||AO|-1295|1310
Chitembo||AO|-1355|1663
Satuba||BR|-956|-3582
Brooklin||CA|4396|-7896
Fallingbrook||CA|4548|-7548
Bojia||CN|2647|11197
Funyan Bīra|Funyan Bira|ET|940|4232
Pitsea||GB|5156|51
Seririt||ID|-819|11494
Qiryat HaYovel||IL|3177|3517
Daliyat al Karmel||IL|3269|3505
Padam||IN|3347|7688
Marayur||IN|1028|7716
Kolasib||IN|2422|9268
Shiraguppi||IN|1662|7471
Qeshm||IR|2695|5627
Marina di Carrara||IT|4404|1004
Stung Treng||KH|1353|10597
Muang Xay||LA|2069|10198
Vang Vieng||LA|1892|10245
Ampahana||MG|-1475|5022
Bandar Puncak Alam||MY|324|10143
Taman Desa||MY|311|10169
Nijverdal||NL|5236|647
Hoensbroek||NL|5092|593
Mian Sahib||PK|2815|6864
Knjazevac||RS|4357|2226
Volokolamsk||RU|5603|3597
Shali||RU|4315|4590
Dyat’kovo|Dyat'kovo|RU|5360|3434
Gur’yevsk|Gur'yevsk|RU|5428|8595
Sirari||TZ|-125|3448
Manyoni||TZ|-575|3483
Liwale||TZ|-977|3793
Igurusi||TZ|-885|3385
Mhalamba||TZ|-258|3201
Farmington||US|4172|-7283|Connecticut
Sho‘rchi|Sho'rchi|UZ|3800|6779
Quang Minh||VN|2119|10577
Ecopark||VN|2096|10593
Midstream||ZA|-2592|2820
Ingelheim am Rhein||DE|4997|806
Citong||TW|2376|12050
Jarābulus|Jarabulus|SY|3682|3801
Nossa Senhora das Dores||BR|-1049|-3719
Brownsburg||US|3984|-8640
Santa Maria do Pará|Santa Maria do Para|BR|-135|-4758
Souza Gare||CM|423|962
Petit-Bourg||GP|1619|-6159
Saginaw Township North||US|4346|-8401
San Andrés Itzapa|San Andres Itzapa|GT|1462|-9084
Edwardsville||US|3881|-8995
Kinoshita||JP|3590|13799
San Felipe||CR|990|-8411
Radovis||MK|4164|2246
Ābu|Abu|IN|2459|7272
Sadulshahar||IN|2991|7418
Zverevo||RU|4803|4012
Chalk Farm||GB|5154|-15
Borāwar|Borawar|IN|2702|7468
Vsetín|Vsetin|CZ|4934|1800
Riverside||US|3978|-8412|Ohio
Talisay||PH|1409|12102|Calabarzon
Baggabag B||PH|1651|12119
Athens||US|3480|-8697|Alabama
Piritiba||BR|-1173|-4056
Marutharōd|Marutharod|IN|1078|7670
Kutkai||MM|2346|9794
Gajwel||IN|1785|7868
Darreh Shahr||IR|3314|4738
Burg bei Magdeburg||DE|5227|1185
Devarshola||IN|1154|7644
Itsukaichi||JP|3573|13922
Lagoa Grande||BR|-900|-4027
Sanger||US|3671|-11956
Kunda||IN|2572|8151
Ishige||JP|3612|13997
Zee Kone||MM|1695|9610
Westmont||US|4180|-8798|Illinois
Grigny||FR|4865|239
Bedburg||DE|5099|657
Treviglio||IT|4552|959
Boeng Kak Pir||KH|1157|10489
La Banda||PE|-649|-7634
Wakefield||US|4251|-7107
Sakleshpur||IN|1294|7578
Brackel||DE|5153|754
Perundurai||IN|1128|7759
Yoqne‘am ‘Illit|Yoqne'am 'Illit|IL|3265|3509
Hakha||MM|2264|9361
Zărnești|Zarnesti|RO|4556|2532
Rockledge||US|2835|-8073
Hastings||US|4059|-9839|Nebraska
Alba||IT|4470|803
Santeramo in Colle||IT|4079|1676
Cave Spring||US|3723|-8001
Mundargi||IN|1521|7588
Orhei||MD|4739|2883
North Tustin||US|3376|-11779
Três de Maio|Tres de Maio|BR|-2777|-5424
Māchhīwāra|Machhiwara|IN|3092|7620
Shahe||CN|3083|10835|Chongqing
Nainpur||IN|2243|8011
East Amherst||US|4302|-7870
Guandu||CN|3008|10643|Chongqing
Gar||CN|3250|8010
Elefsína|Elefsina|GR|3804|2354
En Nâqoûra|En Naqoura|LB|3312|3514
Hunucmá|Hunucma|MX|2102|-8988
Tarāna|Tarana|IN|2333|7604
Cruces||CU|2234|-8027
Jardín América|Jardin America|AR|-2704|-5523
‘Ara-‘Ar‘ara|'Ara-'Ar'ara|IL|3250|3509
Renhe||CN|2642|10102
Sagurē|Sagure|ET|775|3915
Mehal Mēda|Mehal Meda|ET|1031|3966
Keirao Bitra||IN|2471|9397
Yaypan||UZ|4038|7082
Yangiobod||UZ|4112|7009
Tacaratu||BR|-911|-3815
Daphne||US|3060|-8790
Whitehall Township||US|4067|-7550
Jucás|Jucas|BR|-653|-3953
Ahmadpur Sial||PK|3068|7174
Apiaí|Apiai|BR|-2451|-4884
Newport||GB|5070|-129|England
Piracanjuba||BR|-1730|-4902
Kānth|Kanth|IN|2906|7863
Martinópolis|Martinopolis|BR|-2215|-5117
Puyo||EC|-149|-7800
Charkhāri|Charkhari|IN|2540|7975
Cobly||BJ|1049|100
Kushtagi||IN|1576|7619
Skegness||GB|5314|34
Churi||IN|2365|8501
Herne Bay||GB|5137|113
Nasukarasuyama||JP|3665|14016
Szigetszentmiklós|Szigetszentmiklos|HU|4734|1904
Costa Rica||MX|2459|-10739
Vellalūr|Vellalur|IN|1098|7703
Nurar||PK|3290|7053
Soignies||BE|5058|407
Wertheim||DE|4976|951
Srīperumbūdūr|Sriperumbudur|IN|1297|7994
Paducah||US|3708|-8860
Dalandzadgad||MN|4357|10442
Muthutala||IN|1084|7616
Ganshoren||BE|5087|432
Luoping||CN|3121|11009
Selby||GB|5378|-107
Gitesi||RW|-211|2940
Jenjarum||MY|287|10149
Cliffside Park||US|4082|-7399
Gagarin Shahri||UZ|4066|6817
João Dourado|Joao Dourado|BR|-1134|-4166
Uherské Hradiště|Uherske Hradiste|CZ|4907|1746
Rudolstadt||DE|5072|1134
Onda||ES|3996|-26
Mahwa||IN|2705|7693
Kandahār|Kandahar|IN|1887|7719
Elmwood Park||US|4192|-8781|Illinois
Fālna|Falna|IN|2527|7324
Avilala||IN|1361|7942
Gonaté|Gonate|CI|690|-624
Ghoti Budrukh||IN|1972|7363
Ar Rām wa Ḑāḩiyat al Barīd|Ar Ram wa Dahiyat al Barid|PS|3185|3523
Vineyard||US|3846|-12135
Lodi||US|4088|-7408|New Jersey
Santa Rita do Passa Quatro||BR|-2171|-4748
Thetford||GB|5242|75
Nørresundby|Norresundby|DK|5706|992
Ebebiyin||GQ|215|1133
Guastatoya||GT|1485|-9007
Itaporanga||BR|-730|-3815
Hazleton||US|4096|-7597
Makokou||GA|57|1286
Kosan||KP|3886|12742
Takum||NG|727|998
Shelui||TZ|-437|3420
Chimala||TZ|-886|3402
Perevalsk||UA|4844|3883
Susurluk||TR|3991|2816
Longchi||CN|2861|10905|Chongqing
Hehua||CN|2497|9839
Manikchari||BD|2284|9184
Coronado||US|3269|-11718
Fresnes||FR|4876|232
Safīpur|Safipur|IN|2674|8034
Gimja Bēt Maryam|Gimja Bet Maryam|ET|1085|3688
Ginja Bet||ET|1085|3689
Brāhmana Periya Agrahāram|Brahmana Periya Agraharam|IN|1137|7771
La Calera||AR|-3135|-6434
Buzovna||AZ|4052|5011
Apolda||DE|5103|1152
Eagle River||US|6132|-14957
Hatonuevo||CO|1107|-7277
Gohyakkoku||JP|3666|13732
São Lourenço do Oeste|Sao Lourenco do Oeste|BR|-2636|-5285
Thirunavaya||IN|1087|7599
Anklesvar INA||IN|2162|7303
Vittorio Veneto||IT|4598|1230
South Salt Lake||US|4072|-11189
Calahorra||ES|4231|-197
Kalamnūri|Kalamnuri|IN|1967|7731
Solenzo||BF|1218|-408
Tel Sheva‘|Tel Sheva'|IL|3125|3486
Paris||US|3366|-9556
Zafar||UZ|4098|6890
Niellé|Nielle|CI|1020|-562
Market Harborough||GB|5248|-92
Attendorn||DE|5113|790
Romainville||FR|4889|243
Northport||US|3323|-8758
Payshamba Shahri||UZ|4001|6623
Lanaken||BE|5089|565
Kabrāi|Kabrai|IN|2540|8000
Rahad al Bardi||SD|1130|2388
Pepa||CD|-770|2978
Anping||CN|3096|10935
Norden||DE|5360|721
Ilaiyankudi||IN|963|7862
Kampung Jelutong Tengah||MY|147|10357
Wetzikon||CH|4733|880
Sarandi||BR|-2794|-5292|Rio Grande do Sul
Yengitam||CN|4375|8166
Uniondale||US|4070|-7359
Ponca City||US|3671|-9709
Santana||BR|-1298|-4405|Bahia
Muskego||US|4291|-8814
Collinsville||US|3867|-8998
Nowa Ruda||PL|5058|1650
Talwāra|Talwara|IN|3194|7589
Gouré|Goure|NE|1398|1027
Fīrozpur Jhirka|Firozpur Jhirka|IN|2779|7694
Orta di Atella||IT|4096|1427
Ubiratã|Ubirata|BR|-2455|-5299
Tres Isletas||AR|-2634|-6043
Tijāra|Tijara|IN|2793|7686
Reading||US|4253|-7110|Massachusetts
Chenjiaba||CN|3081|10841
Bintuni||ID|-211|13352
Bamusso||CM|446|890
San Francisco de Yojoa||HN|1501|-8797
Pūnāhāna|Punahana|IN|2786|7720
Cugir||RO|4584|2337
Short Pump||US|3765|-7761
Belmont||US|4240|-7118|Massachusetts
Dedham||US|4224|-7117
Las Heras||AR|-4654|-6893
Sandviken||SE|6062|1677
De Pere||US|4445|-8806
Zumpango del Río|Zumpango del Rio|MX|1765|-9953
Brasil Novo||BR|-331|-5254
Bacchus Marsh||AU|-3767|14444
La Paz||AR|-3074|-5965
Castro Alves||BR|-1277|-3943
Chilaw||LK|758|7980
João Lisboa|Joao Lisboa|BR|-545|-4740
Tattānkuttai|Tattankuttai|IN|1144|7772
Chentuan||CN|3550|11927
São Geraldo do Araguaia|Sao Geraldo do Araguaia|BR|-640|-4856
Lustenau||AT|4743|966
Adiaké|Adiake|CI|529|-330
Kanowit||MY|210|11215
G’allaorol Shahri|G'allaorol Shahri|UZ|4003|6759
Minning||CN|3825|10597
Kut Chap||TH|1743|10257
New Yekepa||LR|758|-854
Koro||ML|1406|-308
Laredo||PE|-809|-7896
Ivoti||BR|-2959|-5116
Koregaon||IN|1770|7416|Maharashtra
Igbeti||NG|875|413
Saltpond||GH|521|-106
Phillaur||IN|3102|7579
Kakonko||TZ|-328|3096
Tuwaite||CN|3734|7977
Muktāgācha|Muktagacha|BD|2476|9026
Caledonia||US|4281|-8792
Mola di Bari||IT|4106|1709
Yanjing||CN|2994|10635
Fontenay-aux-Roses||FR|4879|229
Pākāla|Pakala|IN|1345|7911
Mont-Dore||NC|-2226|16657
San Luis Jilotepeque||GT|1465|-8972
Kajiado||KE|-185|3678
Kirovsk||RU|5988|3100|Leningradskaya Oblast'
Waldkraiburg||DE|4821|1240
Décines-Charpieu|Decines-Charpieu|FR|4577|496
Inkster||US|4229|-8331
Monte Caseros||AR|-3025|-5764
Hinjilicut||IN|1948|8474
Nan||TH|1878|10078
Vincentown||US|3993|-7475
Damua||IN|2219|7847
Aci Catena||IT|3761|1514
Kabarnet||KE|49|3574
Arauco||CL|-3725|-7332
Ezhudesam||IN|827|7714
Siraha||NP|2665|8621
Bixby||US|3594|-9588
Bystrc||CZ|4923|1653
Martos||ES|3772|-397
Al Quşayr|Al Qusayr|EG|2611|3428
Uvinza||TZ|-510|3039
Emporia||US|3840|-9618
Fort Dodge||US|4250|-9417
Nyalikungu||TZ|-318|3378
Walker||US|4300|-8577
Marcovia||HN|1329|-8731
Andol||IN|1781|7808
Newton-le-Willows||GB|5345|-260
Vale of Leven||GB|5597|-458
Lami||FJ|-1811|17841
Oleshky||UA|4663|3272
Shāmgarh|Shamgarh|IN|2419|7564
Zaraysk||RU|5476|3888
Boquim||BR|-1115|-3762
Ratanpur||IN|2229|8217
Phomolong||ZA|-2801|2708
Kodarma||IN|2447|8559
Wuling||CN|3051|10826
Zheleznovodsk||RU|4414|4300
Al Qubbah||LY|3276|2224
Saint-Dié-des-Vosges|Saint-Die-des-Vosges|FR|4828|695
Keshorai Pātan|Keshorai Patan|IN|2529|7594
Ottumwa||US|4102|-9241
Junction City||US|3903|-9683
Seal Beach||US|3374|-11810
Manibaug Pasig||PH|1510|12056
Agrestina||BR|-846|-3594
Navalgund||IN|1556|7535
San Borja||BO|-1485|-6675
Wajima||JP|3740|13690
Iaçu|Iacu|BR|-1277|-4021
San Luis||HN|1513|-8844
Bholav||IN|2172|7301
Tarpon Springs||US|2815|-8276
Bedēsa|Bedesa|ET|683|3808|South Ethiopia Regional State
Franklin||US|3948|-8605|Indiana
Williamnagar||IN|2550|9062
Biny Selo||AZ|4045|5009
Etajima||JP|3424|13248
Sankt Pölten|Sankt Poelten|AT|4821|1564
Isnos||CO|194|-7624
Tandai||SB|-945|15995
Casigua El Cubo||VE|875|-7252
Bijbehara||IN|3379|7511
Fontaine||FR|4519|569
Poxoréu|Poxoreu|BR|-1584|-5439
Gorantla||IN|1398|7777
Baarn||NL|5221|529
Sevlievo||BG|4302|2510
Rio Tinto||BR|-680|-3508
Imatra||FI|6117|2875
Shwegyin||MM|1792|9688
Pianjiao||CN|2602|10058
Duiwelskloof||ZA|-2369|3014
Guama||VE|1027|-6882
Herndon||US|3897|-7739
Goulburn||AU|-3475|14972
Taluker Char Doani||BD|2214|8994
Líšeň|Lisen|CZ|4921|1669
Ōyanomachi-noboritate|Oyanomachi-noboritate|JP|3260|13043
Austin||US|4367|-9297|Minnesota
Dātāganj|Dataganj|IN|2803|7941
Tamazunchale||MX|2126|-9879
Salzkotten||DE|5167|860
Ranong||TH|997|9863
Nagcarlan||PH|1414|12142
Teck Whye||SG|138|10375
Devrek||TR|4122|3196
La Isla||MX|1860|-9615
Tapejara||BR|-2807|-5201|Rio Grande do Sul
Tsim Sha Tsui||HK|2230|11417
Çayeli|Cayeli|TR|4109|4072
Guidiguis||CM|1013|1471
Tiruppuvanam||IN|983|7826
Sachse||US|3298|-9660
Pasinler||TR|3998|4167
Pathum Thani||TH|1401|10053
Beohāri|Beohari|IN|2402|8138
Qarāwul|Qarawul|AF|3722|6878
Guabiruba||BR|-2709|-4897
Rocinha||BR|-2299|-4325
Ilha de Itamaracá|Ilha de Itamaraca|BR|-775|-3483
Casablanca||CL|-3332|-7140
Almansa||ES|3887|-110
Pantheeramkavu||IN|1123|7585
Chharra||IN|2792|7840
Sun City West||US|3366|-11234
Hakui||JP|3688|13678
Ravānsar|Ravansar|IR|3472|4665
Longxing||CN|3025|10591|Chongqing
Mortsel||BE|5117|445
Watauga||US|3286|-9725
Jiahanbage||CN|3720|7971
Felixstowe||GB|5196|135
Porto Calvo||BR|-904|-3540
Lindau||DE|4755|968
Kingstown||VC|1316|-6123
Hobaramachi||JP|3782|14055
Cordeirópolis|Cordeiropolis|BR|-2248|-4746
Angatuba||BR|-2349|-4841
Jumet||BE|5044|444
Dois Córregos|Dois Corregos|BR|-2237|-4838
Gürsu|Guersu|TR|4022|2919
Gądów-Popowice Południowe|Gadow-Popowice Poludniowe|PL|5113|1697
Mediouna||MA|3345|-752
Zdolbuniv||UA|5052|2625
Espargos||CV|1676|-2294
Harbu||ET|1092|3979
Ābderafī|Abderafi|ET|1373|3645
Ostrov||RU|5734|2835
Bereket||TM|3924|5552
Kasozi||UG|2|3050
G‘uzor|G'uzor|UZ|3862|6625
Hudkeshwar Buzurg||IN|2108|7913
Burlington||US|4250|-7120|Massachusetts
San Benito||US|2613|-9763
Sastamala||FI|6135|2291
Auch||FR|4365|59
Ocara||BR|-449|-3860
Maga||CM|1084|1494
Matéri|Materi|BJ|1070|106
Litoměřice|Litomerice|CZ|5053|1413
Kim Liên|Kim Lien|VN|1888|10532
Coronel Brandsen||AR|-3517|-5824
Pindwāra|Pindwara|IN|2480|7306
Lahewa||ID|139|9717
Nyamira||KE|-56|3494
Korbach||DE|5128|887
Kulachi||PK|3193|7046
Vị Thanh|Vi Thanh|VN|978|10547
Freeport||US|4230|-8962|Illinois
Mimoso do Sul||BR|-2106|-4137
Wenceslau Guimarães|Wenceslau Guimaraes|BR|-1369|-3948
Bruay-la-Buissière|Bruay-la-Buissiere|FR|5048|255
Lisieux||FR|4915|23
Slavutych||UA|5152|3072
Singāpur|Singapur|IN|1747|7813
Forest Grove||US|4552|-12311
Victoria||PH|1423|12133|Calabarzon
Hucheng||CN|3081|10754
Isa||JP|3207|13061
Xiyu||CN|3405|10530
Sahaspur||IN|2912|7862
Inđija|Ingija|RS|4505|2008
Walsrode||DE|5286|959
Arriaga||MX|1624|-9390
Zungeru||NG|981|615
Sarreguemines||FR|4911|707
San Felipe||GT|1462|-9160
Tbilisskaya||RU|4536|4020
Novo Mesto||SI|4580|1517
Šumperk|Sumperk|CZ|4997|1697
Torres Vedras||PT|3909|-926
Pezinok||SK|4829|1727
Armyansk||UA|4611|3369
Delanggu||ID|-762|11068
Ugrākheri|Ugrakheri|IN|2938|7701
Palmetto Bay||US|2562|-8032
Qiryat Shmona||IL|3321|3557
Pérez|Perez|AR|-3300|-6077
Friedrichsdorf||DE|5025|864
Zottegem||BE|5087|381
Abong Mbang||CM|398|1318
Gaz-e Borkhar||IR|3280|5162
Laitan||CN|3018|10649
Hūn|Hun|LY|2913|1595
Belize||AO|-465|1277
Kānt|Kant|IN|2781|7979
Lixi||CN|2853|10861
São Sebastião do Caí|Sao Sebastiao do Cai|BR|-2959|-5138
Aldan||RU|5861|12540
Viçosa|Vicosa|BR|-937|-3624|Alagoas
Jalostotitlán|Jalostotitlan|MX|2117|-10246
Três Coroas|Tres Coroas|BR|-2952|-5078
Yedashe||MM|1916|9635
Otara||NZ|-3695|17487
Quarteira||PT|3707|-810
Itabaiana||BR|-733|-3533|Paraíba
Bhokardan||IN|2026|7577
Staunton||US|3815|-7907
Selma||US|3657|-11961|California
São Jerônimo|Sao Jeronimo|BR|-2996|-5172
Tiébissou|Tiebissou|CI|716|-522
South Windsor||US|4182|-7262
Maheshwar||IN|2218|7559
Pedra Azul||BR|-1601|-4130
North Potomac||US|3910|-7724
Novopavlovsk||RU|4396|4363
Jiagao||CN|3089|10918
La Castellana||PH|1032|12302
Oliveira do Douro||PT|4112|-858
Minas Novas||BR|-1722|-4259
Thiruthuraipoondi||IN|1053|7963
Smaliavičy|Smaliavicy|BY|5402|2809
Kertih||MY|451|10345
Bridlewood||CA|4529|-7586
Waterdown||CA|4333|-7988
Abim||UG|270|3368
Yanfolila||ML|1118|-815
San Antonio Tecómitl|San Antonio Tecomitl|MX|1922|-9899
Homer Glen||US|4160|-8794
Taiping||CN|3026|10729|Chongqing
Bjelovar||HR|4590|1685
Saint-Bruno-de-Montarville||CA|4553|-7335
Torcy||FR|4885|265
Gradignan||FR|4477|-61
Tombel||CM|475|967
Junqueiro||BR|-993|-3648
Tbeng Meanchey||KH|1381|10498
Carahue||CL|-3871|-7316
Coral Terrace||US|2575|-8030
Kamojimachō-jōgejima|Kamojimacho-jogejima|JP|3407|13435
Adra||ES|3675|-302
Thị Trấn Na Dương|Thi Tran Na Duong|VN|2170|10696
Białogard|Bialogard|PL|5401|1599
Przymorze Wielkie||PL|5441|1860
Norfolk||US|4203|-9742|Nebraska
Al Qaşşāşīn|Al Qassasin|EG|3056|3193
Noordwijk-Binnen||NL|5223|444
Triolet||MU|-2006|5755
Diemen||NL|5234|496
St Austell||GB|5034|-477
Bélabo|Belabo|CM|493|1330
Skopin||RU|5382|3955
Birkirkara||MT|3590|1446
Barrancas||VE|877|-7011|Barinas
Midland||CA|4475|-7988
Lanester||FR|4776|-334
Pão de Açúcar|Pao de Acucar|BR|-975|-3744
Ridgeland||US|3243|-9013
Taquarituba||BR|-2353|-4924
Pio||PH|1505|12052
Zuru||NG|1144|523
Meenambakkam||IN|1298|8017
Hualqui||CL|-3697|-7294
Scaggsville||US|3915|-7690
Sotouboua||TG|856|98
Matriz de Camaragibe||BR|-915|-3553
Osiedle Powstańców Śląskich|Osiedle Powstancow Slaskich|PL|5109|1702
Tayga||RU|5607|8562
Velenje||SI|4636|1511
Bad Oldesloe||DE|5381|1037
Pedro do Rosário|Pedro do Rosario|BR|-297|-4535
Candelaria||ES|2835|-1637
Warburg||DE|5149|915
Brétigny-sur-Orge|Bretigny-sur-Orge|FR|4861|231
Shuangshi||CN|2940|10584
Muret||FR|4346|133
Bouna||CI|927|-300
Massinga||MZ|-2333|3538
Cudahy||US|3396|-11819|California
Aranđelovac|Arangelovac|RS|4431|2056
Santa Luzia do Paruá|Santa Luzia do Parua|BR|-254|-4578
Irauçuba|Iraucuba|BR|-375|-3978
Ōguchi|Oguchi|JP|3534|13691
Cupira||BR|-862|-3595
Siribala Coro||ML|1404|-611
Tarch’a Sodo|Tarch'a Sodo|ET|715|3717
Bois-Colombes||FR|4892|227
Semënov|Semenov|RU|5679|4450
Nikol’sk|Nikol'sk|RU|5372|4607
Washington||US|3713|-11351|Utah
New Smyrna Beach||US|2903|-8093
Ébano|Ebano|MX|2222|-9838
Ajim||TN|3373|1076
La Unión|La Union|AR|-3488|-5854
Sainte-Suzanne||RE|-2091|5561
Chiknāyakanhalli|Chiknayakanhalli|IN|1342|7662
South Plainfield||US|4058|-7441
Saint-Laurent-du-Maroni||GF|550|-5403
Pasadena||US|3912|-7657|Maryland
Gampola||LK|716|8057
Mahārājgani|Maharajgani|IN|2611|8450
Al Jahrā’|Al Jahra'|KW|2934|4766
Columbine||US|3959|-10507
Wangwu||CN|1966|10929
Syke||DE|5291|882
Hitokawame||JP|4064|14144
Greenbelt||US|3900|-7688
Renfrew||GB|5587|-439
Ayanavelikulangara Vadakku||IN|904|7652
Calafell||ES|4120|157
General Emilio Aguinaldo||PH|1418|12080
Blagnac||FR|4364|139
Santa Terezinha de Itaipu||BR|-2544|-5440
Erandio||ES|4330|-297
Sabana de Parra||VE|1012|-6904
Kaithoon||IN|2512|7597
Loreto||MX|2227|-10199
Tai’an|Tai'an|CN|3007|10581|Chongqing
Hérouville-Saint-Clair|Herouville-Saint-Clair|FR|4921|-31
Glan||PH|582|12520
South Riding||US|3892|-7750
Ar Riyāḑ|Ar Riyad|EG|3124|3095
Haitang||CN|3017|10723
Denkanikota||IN|1253|7779
Citrus Park||US|2808|-8257
Moulay Ali Cherif||MA|3128|-427
Chekkiād|Chekkiad|IN|1172|7564
Boca Del Mar||US|2635|-8015
Valparaíso|Valparaiso|BR|-2123|-5087
El Salto||MX|2378|-10536|Durango
Libourne||FR|4491|-24
Mayāng Imphāl|Mayang Imphal|IN|2461|9389
Carutapera||BR|-121|-4602
Haliyal||IN|1533|7476
Ob’|Ob'|RU|5499|8271
Herzogenaurach||DE|4957|1089
Shandan||CN|3475|10483
Vilankurichi||IN|1107|7702
Madaya||MM|2221|9610
Jiquilpan de Juárez|Jiquilpan de Juarez|MX|1999|-10272
Le Bouscat||FR|4486|-60
Rajākheri|Rajakheri|IN|2386|7879
Newport||US|4149|-7131|Rhode Island
Finnkolo||ML|1127|-551
Mahmutlar||TR|3649|3209
Marcos Juárez|Marcos Juarez|AR|-3270|-6211
Sitārganj|Sitarganj|IN|2893|7970
Alboraya||ES|3950|-35
Spinaceto||IT|4178|1244
Gotvand||IR|3225|4881
Carthage||TN|3686|1033
Královo Pole|Kralovo Pole|CZ|4923|1659
Nueva Loja||EC|9|-7690
Wofo||CN|2991|10579
Gáldar|Galdar|ES|2815|-1565
Nāndgaon|Nandgaon|IN|2031|7466
Debaltseve||UA|4834|3840
Norton Shores||US|4317|-8626
Harsewinkel||DE|5196|823
Calliaqua||VC|1313|-6119
Ronse||BE|5075|360
Siuliban||IN|2375|8678
Barstow Heights||US|3487|-11706
Songgang||CN|2278|11385
Wallenhorst||DE|5235|802
Zikhron Ya‘aqov|Zikhron Ya'aqov|IL|3257|3495
Sakai||JP|3610|13980|Ibaraki
Rockville Centre||US|4066|-7364
Boulsa||BF|1267|-57
Estrela||BR|-2806|-5094|Rio Grande do Sul
Hīrna|Hirna|ET|922|4110
Kuala Penyu||MY|557|11560
Colonia Caroya||AR|-3102|-6406
Searcy||US|3525|-9174
North Platte||US|4112|-10077
Noord||AW|1257|-7003
Rolling Meadows||US|4208|-8801
Licenciado Benito Juárez|Licenciado Benito Juarez|MX|2466|-10754
Canelones||UY|-3452|-5628
Gioia del Colle||IT|4080|1692
Reitz||ZA|-2780|2843
Dharampur||IN|2054|7317
Sikandarpur||IN|2604|8405
Forquilha||BR|-380|-4026
Miramas||FR|4359|500
Carteret||US|4058|-7423
Carolina||BR|-734|-4746
Ligang||CN|3865|10643
Ludwigsfelde||DE|5230|1325
Prigen||ID|-768|11262
Beaune||FR|4702|484
Ostuni||IT|4073|1758
Immokalee||US|2642|-8142
An Nimas||SA|1915|4212
Samphanthawong||TH|1374|10051
Nivelles||BE|5060|433
Ditzingen||DE|4883|907
Tak||TH|1687|9913
Greiz||DE|5066|1220
Muhammadābād|Muhammadabad|IN|2603|8338|Uttar Pradesh
Poukham Un|PoukhamUn|SN|1436|-1641
Thị Trấn Vân Du|Thi Tran Van Du|VN|2015|10573
Colorado||BR|-2284|-5197
Heiloo||NL|5260|469
Srīsailain|Srisailain|IN|1607|7887
Medford||US|4082|-7300|New York
Amélia Rodrigues|Amelia Rodrigues|BR|-1240|-3876
Giarre||IT|3772|1518
Itaporã|Itapora|BR|-2208|-5479
Haaksbergen||NL|5216|674
Barki Saria||IN|2418|8589
Adjarra||BJ|653|267
Salvaterra||BR|-75|-4852
Korostyshiv||UA|5032|2906
Loha||IN|1894|7712
Riverbank||US|3774|-12094
Cullera||ES|3917|-25
Mhaswad||IN|1763|7479
Ventimiglia||IT|4379|761
San Juan Ixtayopan||MX|1923|-9900
Ometepec||MX|1669|-9840
Batangafo||CF|730|1828
Samborondón|Samborondon|EC|-196|-7973
Zion||US|4245|-8783
Alot||IN|2376|7556
Krolevets||UA|5155|3338
Anastácio|Anastacio|BR|-2048|-5581
Chambas||CU|2219|-7891
Schleswig||DE|5452|957
Uauá|Uaua|BR|-984|-3948
Ibi||ES|3863|-57
Suryaraopeta||IN|1700|8222
Okoa||CM|398|1160
Takelsa||TN|3678|1063
Aluva||IN|1011|7635
Paraopeba||BR|-1927|-4440
Yanacancha||PE|-1067|-7626|Pasco
Plymstock||GB|5036|-409
Espera Feliz||BR|-2065|-4191
Lentini||IT|3729|1500
Nola||IT|4093|1453
Kungälv|Kungaelv|SE|5787|1198
Radevormwald||DE|5120|736
Mambuk||ET|1128|3622
Medjez el Bab||TN|3665|961
Grootfontein||NA|-1957|1810
Falkenberg||SE|5691|1249
As Sulayyil||SA|2046|4558
Eaubonne||FR|4900|228
Brunoy||FR|4869|249
Ryde||GB|5073|-116
Kościan|Koscian|PL|5209|1665
Trotwood||US|3980|-8431
Pereira Barreto||BR|-2064|-5111
Lüdinghausen|Luedinghausen|DE|5177|744
Areia Branca||BR|-496|-3714|Rio Grande do Norte
Hastināpur|Hastinapur|IN|2916|7801
North Haven||US|4139|-7286
Porto Franco||BR|-634|-4740
Monte Sião|Monte Siao|BR|-2243|-4657
Topoľčany|Topolcany|SK|4856|1817
Blangpidie||ID|374|9684
Moribabougou||ML|1269|-786
Summerlin South||US|3612|-11533
Bandar-e Deyr||IR|2784|5194
Gusinoozyorsk||RU|5128|10650
Pundong||ID|-795|11035
Chettipālaiyam|Chettipalaiyam|IN|1091|7704|Tamil Nadu
Mossuril||MZ|-1497|4066
Morrumbala||MZ|-1733|3558
Perico||CU|2277|-8102
Ormskirk||GB|5357|-288
Bra||IT|4470|785
Mórfou|Morfou|CY|3520|3299
Matai||TZ|-830|3152
Zaragoza||CO|749|-7487
Molins de Rei||ES|4142|202
Nechí|Nechi|CO|809|-7478
Sōmēshvara|Someshvara|IN|1280|7486
Cachoeira do Arari||BR|-101|-4896
Mahwah||US|4109|-7414
Nanling||CN|2271|10000
Kalachinsk||RU|5505|7458
Andenne||BE|5049|510
Chak One Hundred Twenty Nine Left||PK|3043|7305
Pacode||IN|834|7721
Alto Alegre do Maranhão|Alto Alegre do Maranhao|BR|-421|-4445
Xingdaohu||CN|2171|10913
Abay||KZ|4135|6895|Turkistan
Pando||UY|-3472|-5596
Jakobsberg||SE|5942|1784
Loma Linda||US|3405|-11726
Peekskill||US|4129|-7392
Jacareacanga||BR|-622|-5775
Keystone||US|2816|-8262
Tegina||NG|1007|619
Jalapa||NI|1392|-8612
Castellar del Vallès|Castellar del Valles|ES|4162|208
Tucaní|Tucani|VE|897|-7127
Baldwin||US|4066|-7361|New York
Laje||BR|-1318|-3942
Buritis||BR|-1562|-4642|Minas Gerais
Kourou||GF|516|-5264
Yanggu||KR|3811|12799
Independência|Independencia|BR|-540|-4031
Icod de los Vinos||ES|2837|-1671
Pāppākurichchi|Pappakurichchi|IN|1081|7875
Abou el Hassan||DZ|3642|120
Zaragoza||GT|1465|-9089
Morinda||IN|3079|7650
Golborne||GB|5348|-260
Grimstad||NO|5834|859
Nakashibetsu||JP|4355|14497
Kristiansund||NO|6311|773
Tosya||TR|4102|3404
Fairfax||US|3885|-7731
Ongwediva||NA|-1777|1577
Maywood||US|4188|-8784|Illinois
Qifţ|Qift|EG|2600|3282
Gōtsuchō|Gotsucho|JP|3501|13223
Ban Khlong Bang Bon||TH|1364|10038
Jequitinhonha||BR|-1643|-4100
Sebastian||US|2782|-8047
Verl||DE|5188|852
La Gomera||GT|1408|-9105
Gantang||CN|2672|10977|Hunan
Waal||ET|689|4622
Gedeb||ET|957|4318
Zhuojiacun||MO|2216|11356
Badou||TG|758|60
Itigi||TZ|-570|3448
Ruaha||TZ|-766|3698
Butaleja||UG|91|3395
Anaka||UG|260|3195
Jalolquduq||UZ|4069|7261
Chinobod||UZ|4088|7197
Caazapá|Caazapa|PY|-2620|-5637
Kogota-ekimae||JP|3853|14107
Pawgan||MM|1691|9610
East Gwillimbury||CA|4410|-7944
Diu||IN|2071|7098
Cumaribo||CO|445|-6980
Candelaria||CO|341|-7635|Valle del Cauca Department
Alotenango||GT|1449|-9080
Setakamachi-takayanagi||JP|3315|13047
Nabīnagar|Nabinagar|IN|2461|8413
Patarrá|Patarra|CR|988|-8404
San Miguel el Alto||MX|2103|-10240
Gornji Milanovac||RS|4403|2046
Jardim||BR|-2148|-5614|Mato Grosso do Sul
Moineşti|Moinesti|RO|4648|2649
Olching||DE|4820|1133
Hisor||TJ|3853|6855
Mỹ Lại|My Lai|VN|1519|10889
Mỹ Khê|My Khe|VN|1515|10890
Dīnānagar|Dinanagar|IN|3214|7547
Ōtsuki|Otsuki|JP|3562|13897
Laranjeiras||BR|-1081|-3717
Capivari de Baixo||BR|-2844|-4896
Ekondo Titi||CM|460|904
Gosforth||GB|5500|-162
Holt||US|4264|-8452
Muscatine||US|4142|-9104
Ishiki||JP|3480|13702
Kyonpyaw||MM|1730|9520
Ibiapina||BR|-392|-4089
Yūsuf aṣ-Ṣiddīq|Yusuf as-Siddiq|EG|2938|3056
Elk River||US|4530|-9357
Rock Springs||US|4159|-10920
Embarcación|Embarcacion|AR|-2321|-6410
Morombe||MG|-2174|4336
Golden Gate||US|2619|-8170
São Gonçalo do Sapucaí|Sao Goncalo do Sapucai|BR|-2189|-4560
Bom Jesus de Goiás|Bom Jesus de Goias|BR|-1822|-4973
Arhribs||DZ|3679|431
Nasu||JP|3704|14009
Svay Rieng||KH|1109|10580
Ntcheu||MW|-1482|3464
Wil||CH|4746|905
Chios||GR|3837|2614
Elubo||GH|529|-277
Davlekanovo||RU|5422|5503
Corsicana||US|3210|-9647
Khashuri||GE|4200|4360
Scottburgh||ZA|-3029|3075
Chaves||BR|-16|-4999
Ābdānān|Abdanan|IR|3299|4742
Sabanagrande||HN|1381|-8726
Yên Phụ|Yen Phu|VN|2103|10583
Changdao||CN|3420|10534
Starnberg||DE|4800|1134
Miahuatlán de Porfirio Díaz|Miahuatlan de Porfirio Diaz|MX|1633|-9660
Ruvo di Puglia||IT|4112|1648
Nha Bích|Nha Bich|VN|1149|10669
Huntingdon||GB|5233|-19
Villeparisis||FR|4894|261
São João da Ponte|Sao Joao da Ponte|BR|-1593|-4401
Belo Oriente||BR|-1922|-4248
Haenam||KR|3457|12660
Hialeah Gardens||US|2587|-8032
Waverly||US|4274|-8462
Xingfeng||CN|3486|10584
Umbaúba|Umbauba|BR|-1138|-3766
Yufengshan||CN|2972|10672
Fânzeres|Fanzeres|PT|4117|-853
Pinheiros||BR|-1837|-4021
Hunt Valley||US|3950|-7664
Itsoseng||ZA|-2608|2588
Sudbury||GB|5204|73
Māyābandar|Mayabandar|IN|1291|9290
Quatro Barras||BR|-2537|-4908
São João do Paraíso|Sao Joao do Paraiso|BR|-1531|-4201
Buritizeiro||BR|-1735|-4496
Kaikalapettai||IN|1302|8012
Sonneberg||DE|5036|1117
Fuquay-Varina||US|3558|-7880
Boriziny||MG|-1555|4767
Pompei||IT|4075|1450
Shendi||ET|1064|3695
Bāzpur|Bazpur|IN|2915|7911
Belo sur Tsiribihina||MG|-1970|4455
Kamwenge||UG|19|3045
Fountain Hills||US|3361|-11172
Brotas||BR|-2228|-4813
Guanba||CN|2880|10681
Kalianget||ID|-705|11394
Miano||IT|4089|1425
Champlin||US|4519|-9340
South Portland Gardens||US|4364|-7032
Mamburao||PH|1322|12060
Lebedyn||UA|5058|3448
Isebania||KE|-123|3446
Kahramankazan||TR|4023|3268
Puerto San José|Puerto San Jose|GT|1392|-9082
Brockville||CA|4459|-7569
Centerville||US|3963|-8416|Ohio
Casa Santa||IT|3803|1255
Macaparana||BR|-755|-3545
Iraquara||BR|-1225|-4162
Borne||NL|5230|675
Strathroy||CA|4296|-8162
Kelkit||TR|4013|3943
Agats||ID|-555|13814
Linfeng||CN|2989|10722
Freudenstadt||DE|4847|841
Karumāndi Chellipālaiyam|Karumandi Chellipalaiyam|IN|1130|7759
Poço Verde|Poco Verde|BR|-1071|-3818
Yauri||PE|-1479|-7141
Jawor||PL|5105|1619
Miranda do Norte||BR|-357|-4458
Dalsingh Sarai||IN|2567|8584
Makronia||IN|2385|7880
Mosopa||BW|-2477|2542
Zhanhe||CN|2686|10091
Sliedrecht||NL|5182|478
Luhe||CN|3401|10534
Batang||CN|2984|10629
Sāvantvādi|Savantvadi|IN|1590|7382
Longowal||IN|3020|7568
Bloomington||US|3407|-11740|California
Pazarcık|Pazarcik|TR|3749|3730
Oadby||GB|5261|-108
Kyangwali Refugee Camp||UG|119|3078
Yurécuaro|Yurecuaro|MX|2034|-10228
Vīrakeralam|Virakeralam|IN|1101|7691
Bainbridge Island||US|4763|-12252
San Giovanni a Teduccio||IT|4084|1431
São João|Sao Joao|BR|-888|-3637
Kitahama||JP|3517|13592
Nizhniy Lomov||RU|5353|4368
Oupoyo||CI|556|-659
Droitwich||GB|5227|-215
Lesnoy||RU|5864|5979|Sverdlovsk Oblast
Cruzeiro do Oeste||BR|-2378|-5307
Cajuru||BR|-2128|-4730
Montfermeil||FR|4890|258
Carambeí|Carambei|BR|-2495|-5012
Rossano Stazione||IT|3960|1663
Ciudad Serdán|Ciudad Serdan|MX|1899|-9745
Dok Kham Tai||TH|1916|9999
Rădăuți|Radauti|RO|4785|2592
Morrisville||US|3582|-7883
Marshall||US|3254|-9437
Squamish||CA|4970|-12316
Döbeln|Doebeln|DE|5112|1311
Reoti||IN|2585|8438
Pādiyanallūr|Padiyanallur|IN|1320|8018
Nāsriganj|Nasriganj|IN|2505|8433
Watertown||US|4319|-8873|Wisconsin
Veinticinco de Mayo||AR|-3543|-6017
Le Robert||MQ|1468|-6094
Carandaí|Carandai|BR|-2095|-4381
Emet||TR|3934|2926
Kernersville||US|3612|-8007
Fatehganj West||IN|2847|7931
Weingarten||DE|4781|964
New Lynn||NZ|-3691|17469
Şarkışla|Sarkisla|TR|3935|3641
Nansang||MM|2089|9772
Sadalgi||IN|1656|7453
Castricum||NL|5255|467
Nasrullāhganj|Nasrullahganj|IN|2268|7727
Sarjamda||IN|2275|8623
Makongolosi||TZ|-840|3315
Ituango||CO|717|-7576
Lubliniec||PL|5067|1868
Al Ḩirāk|Al Hirak|SY|3275|3631
Djidja||BJ|734|193
Hajdúszoboszló|Hajduszoboszlo|HU|4745|2140
Altea||ES|3860|-5
Monteros||AR|-2717|-6550
Providenciales||TC|2178|-7225
Dickinson||US|4688|-10279|North Dakota
Sbeitla||TN|3523|912
Klouékanmè|Klouekanme|BJ|698|184
Narakal||IN|1004|7622
Sora||IT|4172|1361
Motozintla de Mendoza||MX|1536|-9225
Old Bridge||US|4041|-7437
Qualiano||IT|4092|1415
Ngemplak||ID|-755|11072
Old Shinyanga||TZ|-355|3340
Troitskaya||RU|4331|4498
Raychikhinsk||RU|4980|12940
Xilembene||MZ|-2469|3326
Palayan City||PH|1554|12108
Gherla||RO|4703|2392
Calw||DE|4871|874
Lalgudi||IN|1087|7882
Ferizli||TR|4094|3049
San Pedro del Pinatar||ES|3784|-79
Río Cauto|Rio Cauto|CU|2056|-7692
San Pedro||AR|-2662|-5411|Misiones
Al-Barka||PH|649|12218
Bezenchuk||RU|5298|4943
Ulundurpet||IN|1169|7929
Gonubie||ZA|-3294|2801
Comăneşti|Comanesti|RO|4642|2644
Lālganj|Lalganj|IN|2593|8170|Uttar Pradesh
Pout||SN|1477|-1706
Malakpur Kohi Rangpur||IN|2854|7712
Teocaltiche||MX|2143|-10257
Sèvres|Sevres|FR|4882|222
Nivāri|Nivari|IN|2535|7880
Wipperfürth|Wipperfuerth|DE|5112|740
M’Batto|M'Batto|CI|647|-436
Fougères|Fougeres|FR|4835|-120
Mkoani||TZ|-537|3965
Guidan Roumdji||NE|1366|670
Mgandu||TZ|-595|3413
Vypīn|Vypin|IN|997|7625
Gaigeturi||KR|3346|12632
Fort Washington||US|3871|-7702
Khromtau||KZ|5025|5844
Aurora||BR|-694|-3897
Tía Juana|Tia Juana|VE|1026|-7136
Purépero de Echáiz|Purepero de Echaiz|MX|1991|-10201
Lumezzane||IT|4565|1026
Lanyang||CN|1946|10966
Spinea-Orgnano||IT|4549|1216
Ammanford||GB|5179|-399
Muluppilagadu||IN|1180|7545
Ouerdanine||TN|3569|1068
San Fernando||PH|1016|12371|Central Visayas
Yate||GB|5154|-242
Alwaye||IN|1011|7635
Tisaiyanvilai||IN|834|7787
Dinuba||US|3654|-11939
‘Alem T’ēna|'Alem T'ena|ET|830|3895
Estoril||PT|3871|-940
Dokolo||UG|190|3318
Chinoz||UZ|4094|6876
Carnaxide||PT|3873|-925
Marcinelle||BE|5039|444
Boshkengash||TJ|3847|6881
Lensk||RU|6072|11493
Tānsen|Tansen|NP|2787|8355
Araya||VE|1058|-6426
Barstow||US|3490|-11702
Droylsden||GB|5348|-215
Macas||EC|-231|-7812
Sovetskiy||RU|6136|6358
Comonfort||MX|2072|-10076
Buôn Trấp|Buon Trap|VN|1248|10803
Srīkandamangalam|Srikandamangalam|IN|966|7636
Yershov||RU|5136|4827
Fairland||US|3908|-7696
Jiuhe||CN|2676|9999
Bishopbriggs||GB|5591|-422
Limbach-Oberfrohna||DE|5086|1276
White Rock||CA|4902|-12280
Olenegorsk||RU|6814|3325
Dalyoni Bolo||TJ|3975|6900
Nanfeng||CN|1941|10955|Hainan
Kutiatodu||IN|980|7633
Orleans||BR|-2836|-4929
Pipri||IN|2079|7859|Maharashtra
Putignano||IT|4085|1712
Fujia||CN|3382|10595
Natham||IN|1023|7823
Bonito||BR|-2112|-5648|Mato Grosso do Sul
Brookings||US|4431|-9680
Unnamalaikadai||IN|830|7724
Penugonda||IN|1665|8175
Poggioreale||IT|4087|1429
Blue Island||US|4166|-8768
Faribault||US|4429|-9327
Castaños|Castanos|MX|2679|-10143
Chestnut Hill||US|4233|-7117
Balod||IN|2073|8121
Porto de Mós|Porto de Mos|PT|3709|-868
Skawina||PL|4998|1983
Itaocara||BR|-2167|-4208
Baileys Crossroads||US|3885|-7713
Groß-Gerau|Gross-Gerau|DE|4992|848
Arbroath||GB|5656|-259
Mariāni|Mariani|IN|2666|9432
Banko||GN|1072|-1072
Semi||BJ|637|262
Saint-Pol-sur-Mer||FR|5103|234
Qadian||IN|3182|7538
Painkulam||IN|826|7717
Nova Zagora||BG|4248|2602
Caicara||VE|982|-6361
Ying’awati|Ying'awati|CN|3730|7983
Bogotol||RU|5620|8953
Musselburgh||GB|5594|-305
Allende||MX|1815|-9439|Veracruz
Dudinka||RU|6941|8618
Tadotsu||JP|3428|13375
Ōkawara|Okawara|JP|3805|14073
Pruszcz Gdański|Pruszcz Gdanski|PL|5426|1864
Songwa||TZ|-352|3352
Eagle||US|4370|-11635
Santa Gertrudes||BR|-2246|-4753
Maintirano||MG|-1806|4403
Gaoqiao||CN|3137|10824
Aguada de Pasajeros||CU|2239|-8085
Szentendre||HU|4767|1908
Sidi Ifni||MA|2938|-1017
Ikedachō|Ikedacho|JP|3403|13381
Norland||US|2595|-8021
Bathgate||GB|5590|-364
Ivrea||IT|4547|788
Nara||ML|1517|-729
Prāntij|Prantij|IN|2344|7284
Belleville||CI|618|-691|Bas-Sassandra District
Belleville||CI|687|-685|Sassandra-Marahoue
Oupeye||BE|5071|565
Tash-Kumyr||KG|4135|7222
Shoham||IL|3200|3495
Namsa||KR|3593|12705
Kayar||SN|1492|-1712
Trucuk||ID|-772|11066
Kulgam||IN|3364|7502
Scotch Plains||US|4066|-7439
Alamaiti||CN|3858|7748
Semikarakorsk||RU|4752|4081
Steenbergen||NL|5158|432
Kyeintali||MM|1801|9449
Garopaba||BR|-2802|-4861
Chinnūr|Chinnur|IN|1886|7980
San Jacinto||CO|983|-7512
Jaleshwar||NP|2665|8580
La Madeleine||FR|5065|308
Katheru||IN|1704|8178
Lyskovo||RU|5603|4504
San Ignacio de Velasco||BO|-1638|-6096
Oud-Beijerland||NL|5182|441
Raahe||FI|6468|2448
Daruba||ID|205|12829
Matsuura||JP|3334|12970
Mairwa||IN|2623|8416
Hanworth||GB|5143|-38
Chrudim||CZ|4995|1580
Tacoronte||ES|2848|-1641
Bogo||PH|1105|12401
Tamandaré|Tamandare|BR|-876|-3510
Todaraisingh||IN|2602|7548
Balik Pulau||MY|535|10024
Glenville||US|4153|-8162|Ohio
Nazca||PE|-1483|-7494
Pokaran||IN|2692|7192
Selouane||MA|3507|-294
Juan José Ríos|Juan Jose Rios|MX|2576|-10882
Malema||MZ|-1495|3742
Seriate||IT|4569|972
Karatina||KE|-48|3713
Lazarevac||RS|4439|2026
Al Bayāḑīyah|Al Bayadiyah|EG|2566|3264
Princesa Isabel||BR|-774|-3799
Teloloapan||MX|1837|-9987
El Cerrito||US|3792|-12231
Santa Cruz de El Seibo||DO|1876|-6904
Wondelgem||BE|5109|371
Bambuí|Bambui|BR|-2001|-4598
Asia||PH|955|12252
Whitefield||GB|5355|-230
Aguié|Aguie|NE|1351|778
Damongo||GH|908|-182
Kax||CN|4364|8187
Sidi Abdelli||DZ|3507|-114
Gif-sur-Yvette||FR|4868|213
Kūmher|Kumher|IN|2732|7737
Tabay||VE|863|-7108
São Miguel|Sao Miguel|BR|-621|-3850
Dioïla|Dioila|ML|1249|-680
Mojoagung||ID|-757|11235
Xinlin||CN|5167|12440
Corinto||BR|-1838|-4446
San Carlos||CO|880|-7570
Brandon||US|3227|-8999|Mississippi
Ağdaş|Agdas|AZ|4065|4747
Sreekaryam||IN|855|7692
Pānchla|Panchla|IN|2254|8814
Al Kiswah||SY|3336|3624
Tallkayf||IQ|3649|4312
Funehikimachi-funehiki||JP|3745|14058
San Martín de los Andes|San Martin de los Andes|AR|-4016|-7135
Paiporta||ES|3943|-42
Kiomboi||TZ|-427|3437
Nagykőrös|Nagykoroes|HU|4703|1978
Mudkhed||IN|1916|7750
Ogōri-shimogō|Ogori-shimogo|JP|3410|13140
Shivpur Charcha||IN|2333|8253
Los Barrios||ES|3618|-549
Wu Kai Sha||HK|2243|11424
Pinhal Novo||PT|3863|-891
Ban Bueng||TH|1331|10111
Pisochyn||UA|4995|3610
Derby||US|3755|-9727
Lobeda||DE|5090|1160
Rouyn-Noranda||CA|4824|-7902
Bègles|Begles|FR|4481|-55
Oltu||TR|4054|4199
Kaniv||UA|4975|3147
Mojuí dos Campos|Mojui dos Campos|BR|-268|-5464
San Martín Cuautlalpan|San Martin Cuautlalpan|MX|1927|-9883
‘Alem Ketema|'Alem Ketema|ET|1008|3903
Muang Sing||LA|2119|10115
Harappa||PK|3063|7287
L’govskiy|L'govskiy|RU|5163|3528
Jhīnjhak|Jhinjhak|IN|2656|7973
Manjakandriana||MG|-1892|4780
Pethāpur|Pethapur|IN|2326|7267
Malpe||IN|1335|7470
Portlaoise||IE|5303|-730
Birūr|Birur|IN|1360|7597
Koło|Kolo|PL|5220|1864
Graham||US|4705|-12229
Copertino||IT|4027|1805
Overijse||BE|5077|453
Maghār|Maghar|IL|3289|3541
Mosta||MT|3591|1443
Bartoszyce||PL|5425|2081
Gobō|Gobo|JP|3388|13517
La Paz Centro||NI|1234|-8668
Mikuni||JP|3621|13615
Hadyach||UA|5037|3400
Carmo do Cajuru||BR|-2018|-4477
Assaré|Assare|BR|-687|-3988
Māndal|Mandal|IN|2544|7457
Francisco Sá|Francisco Sa|BR|-1648|-4349
Ilchester||US|3923|-7679
Ząbki|Zabki|PL|5229|2111
Shīshgarh|Shishgarh|IN|2873|7931
San José Iturbide|San Jose Iturbide|MX|2100|-10039
Kuchera||IN|2699|7397
Bayonet Point||US|2833|-8268
Bontoc||PH|1709|12098
Podunajské Biskupice|Podunajske Biskupice|SK|4813|1721
Pattiyūrgrāmam|Pattiyurgramam|IN|918|7650
Easton||US|4202|-7113|Massachusetts
Lofthouse||GB|5373|-150
Sakran||PK|2506|6696
Mégara|Megara|GR|3799|2334
Loves Park||US|4232|-8906
Jiaoshi||CN|2972|10760
Sevilimedu||IN|1281|7969
Avon Lake||US|4151|-8203
Nocera Superiore||IT|4074|1467
Sanzhi||TW|2526|12150
San Lorenzo||US|3767|-12213
Pawni||IN|2079|7964
Al Ghurayfah||LY|2652|1301
Báishí Zhèn|Baishi Zhen|CN|3032|10788
Mānesar|Manesar|IN|2835|7694
Morton Grove||US|4204|-8778
Bulle||CH|4662|706
Gjirokastër|Gjirokaster|AL|4008|2014
Penarth||GB|5144|-317
Kingston||US|4193|-7400
Nikaho||JP|3927|13994
Laukkai||MM|2370|9876
Yugawara||JP|3515|13907
Kilindoni||TZ|-791|3966
Chhātāpur|Chhatapur|IN|2622|8700
Raul Soares||BR|-2010|-4245
Itapaci||BR|-1495|-4955
Tūnēri|Tuneri|IN|1170|7563
Pissila||BF|1316|-82
Bangolo Tahouake||CI|704|-717
Ponedera||CO|1064|-7475
Urmar||IN|3168|7564
Belper||GB|5302|-148
McDonough||US|3345|-8415
Romulus||US|4222|-8340
Ronnenberg||DE|5232|966
Douako||GN|973|-1018
Lonar||IN|1999|7652
Wangpu||CN|3506|10544
Kabanovo||RU|5575|3894
Rosemount||US|4474|-9313
Santa Rosa de Viterbo||BR|-2147|-4736
Hailsham||GB|5086|26
Manglai||CN|3728|7968
Pugalūr|Pugalur|IN|1107|7802
Ibirapitanga||BR|-1416|-3937
Rāmtek|Ramtek|IN|2140|7933
Metahāra|Metahara|ET|890|3992
Ḩalfāyā|Halfaya|SY|3526|3661
Visby||SE|5764|1830
María la Baja|Maria la Baja|CO|998|-7530
Dejvice||CZ|5010|1439
Luninyets||BY|5225|2680
Ottaviano||IT|4085|1448
Xiaying||CN|3704|11948
Gālīkesh|Galikesh|IR|3727|5543
Kamalasai||TH|1634|10358
Pindoretama||BR|-403|-3830
Marikana||ZA|-2570|2747
Northwest One||US|3890|-7701
Ban Talat Nua||TH|788|9839
Maldon||GB|5173|67
Mansfield||US|4203|-7122|Massachusetts
Weilheim||DE|4784|1115
Monte Estoril||PT|3871|-941
Fedorovskiy||RU|6161|7371
Laḩij|Lahij|YE|1306|4488
Pedro Carbo||EC|-182|-8023
Sobue||JP|3525|13672
Guibéroua|Guiberoua|CI|624|-617
Lermontov||RU|4411|4298
Havlíčkův Brod|Havlickuv Brod|CZ|4961|1558
Cesano Boscone||IT|4544|909
Caniço|Canico|PT|3265|-1684
Takahata||JP|3800|14019
Eloise||US|2799|-8174
Laguna Beach||US|3354|-11778
Geretsried||DE|4786|1148
Springfield||US|3993|-7532|Pennsylvania
Monoharpur||IN|2211|8808
Ciudad Bolívar|Ciudad Bolivar|CO|585|-7603
El Palmar||ES|3794|-116
Koster||ZA|-2586|2690
Ikeno||JP|3543|13658
Baza||ES|3749|-277
Zwevegem||BE|5081|334
La Prairie||CA|4542|-7350
thị xã Quảng Trị|thi xa Quang Tri|VN|1675|10718
Bellview||US|3046|-8731
Hopin||MM|2499|9653
Forécariah|Forecariah|GN|943|-1309
Pinillos||CO|892|-7447
Iharan̈a|Iharana|MG|-1335|5000
Sangerhausen||DE|5147|1130
San Marcos||NI|1191|-8620
Injambakkam||IN|1292|8025
Hodonín|Hodonin|CZ|4885|1713
Prudnik||PL|5032|1757
Manoa||US|2132|-15780
Avellaneda||AR|-2912|-5966|Santa Fe
El Masnou||ES|4148|232
Salah Bey||DZ|3585|529
Panelas||BR|-866|-3601
Chok Chai||TH|1473|10217
Deneysville||ZA|-2689|2810
Mandāwa|Mandawa|IN|2806|7515
Bagnoli||IT|4081|1417
Srimangal||BD|2431|9173
Cahors||FR|4445|144
Formby||GB|5356|-307
Yesagyo||MM|2163|9525
Mahārājpur|Maharajpur|IN|2502|7973
Kościerzyna|Koscierzyna|PL|5412|1798
Calp||ES|3864|4
Burnham-on-Sea||GB|5124|-300
Shirahama||JP|3368|13535
Teotihuacán de Arista|Teotihuacan de Arista|MX|1969|-9886
Berehove||UA|4821|2264
Collipulli||CL|-3795|-7243
Soygaon||IN|2060|7562
Guelendeng||TD|1092|1555
Alhaurín el Grande|Alhaurin el Grande|ES|3664|-469
Kalānaur|Kalanaur|IN|2883|7640
Terrytown||US|2991|-9003
Abū Zabad|Abu Zabad|SD|1235|2925
Chitrakoot Dham||IN|2521|8092
Capinzal||BR|-2734|-5161
Librazhd||AL|4118|2032
Ron||IN|1570|7573
Mangere||NZ|-3697|17480
Ḩājjīābād|Hajjiabad|IR|2831|5590|Hormozgan
Millau||FR|4410|308
Hazebrouck||FR|5072|254
Ladang Seri Kundang||MY|329|10152
Tamboril||DO|1949|-7061
Shurugwi||ZW|-1967|3001
Ixtlán del Río|Ixtlan del Rio|MX|2104|-10437
Graneros||CL|-3407|-7073
Olesa de Montserrat||ES|4154|189
Nebaj||GT|1541|-9115
Ekeren||BE|5128|442
Nova Petrópolis|Nova Petropolis|BR|-2938|-5111
Gēdo|Gedo|ET|902|3745
Tonota||BW|-2144|2746
Bāgluṅ|Baglun|NP|2827|8360
Damnoen Saduak||TH|1352|9995
Mwadui||TZ|-355|3360
Vengattūr|Vengattur|IN|1310|7993
Pekan Nenas||MY|151|10351
Osa||RU|5728|5546
Piastów|Piastow|PL|5218|2084
Peringat||MY|603|10228
Allada||BJ|667|215
Aldeias Altas||BR|-463|-4347
Selargius||IT|3926|916
Nāyanakulam|Nayanakulam|IN|996|7814
Broadstairs||GB|5136|144
Katrineholm||SE|5900|1621
An Nūbārīyah|An Nubariyah|EG|3067|3007
Bewar||IN|2722|7930
Heverlee||BE|5086|470
Tam Giang||VN|880|10518
Marampilly||IN|1011|7644
Pishukan||PK|2512|6207
Crestview||US|3076|-8657
Keene||US|4293|-7228
Ndali||BJ|986|272
Lihe||CN|3082|10826
Sete Rios||PT|3874|-916
Niamtougou||TG|977|111
Estácio|Estacio|BR|-2292|-4320
Greenwood||US|3420|-8216|South Carolina
Villa Gesell||AR|-3726|-5697
Schoemansdal||ZA|-2571|3151
Calimete||CU|2253|-8091
Kroya||ID|-763|10925
Dubăsari|Dubasari|MD|4727|2917
Al Mash‘ilīyah|Al Mash'iliyah|SA|1776|4447
Od||IN|2262|7312
Pontinha||PT|3877|-920
Divichibazar||AZ|4120|4899
Tapa||IN|3030|7537
Bilthoven||NL|5213|520
Mine||JP|3419|13122
Bandar Tun Razak||MY|290|10289
São João de Pirabas|Sao Joao de Pirabas|BR|-77|-4718
Santo Antônio de Posse|Santo Antonio de Posse|BR|-2261|-4692
Pallandri||PK|3372|7368
Loanda||BR|-2292|-5314
Kozyatyn||UA|4972|2884
Motul||MX|2110|-8928
Ängelholm|AEngelholm|SE|5624|1286
Gallup||US|3553|-10874
Coreaú|Coreau|BR|-355|-4066
Schijndel||NL|5162|543
Senador Guiomard||BR|-1015|-6774
Turabah||SA|2121|4163
Vaikam||IN|975|7640
Sobradinho||BR|-947|-4080|Bahia
South Old Bridge||US|4041|-7435
Biankouma||CI|774|-761
Káto Polemídia|Kato Polemidia|CY|3470|3299
Cambre||ES|4329|-835
Duncan||US|3450|-9796
Fabriano||IT|4334|1290
Tecumseh||CA|4232|-8288
Kērkandi|Kerkandi|IN|1137|7675
Beersel||BE|5077|430
San Sebastiano||IT|4565|1026
Macomia||MZ|-1225|4012
Świebodzice|Swiebodzice|PL|5086|1632
Colachel||IN|818|7726
Bissāu|Bissau|IN|2825|7508
Sāhibganj|Sahibganj|IN|2631|8493|Bihar
Nuenen||NL|5147|555
Tatsuno-kita||JP|3460|13569
Chiffa||DZ|3646|274
Sisophon||KH|1359|10297
Tata||HU|4765|1832
Santa Fe de Antioquia||CO|656|-7583
Mabéhiri|Mabehiri|CI|567|-642
Ah Lel||MM|1692|9606
Grande-Synthe||FR|5102|230
Culion||PH|1189|12002
Cambará|Cambara|BR|-2305|-5007
Cessnock||AU|-3283|15136
Griffin||US|3325|-8426
Sucre||CO|881|-7472
Sibaté|Sibate|CO|449|-7426
Loandjili||CG|-476|1186
Gobēsa|Gobesa|ET|762|3950
Wegeda||ET|1122|3836
Opit||UG|261|3248
Karmāla|Karmala|IN|1841|7519
Dolton||US|4164|-8761
Muggiò|Muggio|IT|4559|923
Pfaffenhofen an der Ilm||DE|4853|1150
Feira Grande||BR|-990|-3668
Tharangambadi||IN|1103|7985
Al Mishkhāb|Al Mishkhab|IQ|3180|4449
Biancavilla||IT|3764|1487
Tcholliré|Tchollire|CM|840|1417
Zeribet el Oued||DZ|3468|651
Judibana||VE|1176|-7018
Staßfurt|Stassfurt|DE|5185|1159
Shirahamachō-usazakiminami|Shirahamacho-usazakiminami|JP|3478|13472
Kiên Hải|Kien Hai|VN|997|10485
‘Ālī Shahr|'Ali Shahr|IR|2893|5107
Marki||PL|5232|2110
Nadodrze||PL|5113|1703
Webster Groves||US|3859|-9036
Awgu||NG|607|748
Yanacancha||PE|-1024|-7665|Huánuco Department
Ponteareas||ES|4217|-850
Putten||NL|5226|561
Columbus||US|3350|-8843|Mississippi
Conceição do Mato Dentro|Conceicao do Mato Dentro|BR|-1904|-4342
Hinakallu||IN|1233|7660
Mudanya||TR|4038|2888
Thiruvankulam||IN|995|7637
Uenohara||JP|3562|13912
Mu’er|Mu'er|CN|2981|10664
Tiruverumbūr|Tiruverumbur|IN|1079|7877
Kudachi||IN|1663|7485
Redhill||ZA|-2626|3083
Ribas do Rio Pardo||BR|-2044|-5376
Jesús del Monte|Jesus del Monte|MX|1938|-9929
Denison||US|3376|-9654
Taesal-li||KR|3697|12645
Riedstadt||DE|4983|850
Waw||MM|1748|9668
Seondha||IN|2615|7878
Quedlinburg||DE|5179|1115
Greytown||ZA|-2906|3059
Masis||AM|4007|4444
Kerrville||US|3005|-9914
La Valette-du-Var||FR|4314|598
Brody||UA|5009|2515
Pooler||US|3212|-8125
Mequon||US|4322|-8803
Kurduvādi|Kurduvadi|IN|1809|7542
Vicksburg||US|3235|-9088
Mattigiri||IN|1270|7781
Governador Nunes Freire||BR|-213|-4589
Glostrup||DK|5567|1240
Alvarado||MX|1877|-9576
Wright||US|3046|-8664
Quissamã|Quissama|BR|-2211|-4147
Vel’sk|Vel'sk|RU|6107|4210
Zacualtipán|Zacualtipan|MX|2065|-9865
Lalganj||IN|2580|8300|Uttar Pradesh
Heanor||GB|5301|-135
Palm City||US|2717|-8027
Polasara||IN|1969|8481
Cooper's Camp||IN|2317|8859
Vänersborg|Vaenersborg|SE|5838|1232
Middleborough||US|4189|-7091
Iroopara||IN|861|7691
Larvik||NO|5905|1004
Trångsund|Trangsund|SE|5923|1813
San Jorge Pueblo Nuevo||MX|1925|-9963
Igaraçu do Tietê|Igaracu do Tiete|BR|-2251|-4856
Arnold||US|3903|-7650|Maryland
Bad Soden am Taunus||DE|5014|850
Hacıqabul|Haciqabul|AZ|4004|4894
Gongmen||CN|3494|10630
Guanlong||CN|2259|11394
Massawa||ER|1561|3947
Kele||ET|608|3803
La Mornaghia||TN|3676|1002
Tearce||MK|4208|2105
Oxkutzkab||MX|2031|-8942
Isla Vista||US|3441|-11986
Moulins||FR|4656|333
Dampit||ID|-821|11275
Annaberg-Buchholz||DE|5058|1301
Vero Beach South||US|2762|-8041
Björlanda|Bjoerlanda|SE|5777|1183
Ringsted||DK|5544|1179
Nakūr|Nakur|IN|2992|7730
Narasingapuram||IN|1160|7858
Van Buren||US|3544|-9435
East Peoria||US|4067|-8958
Palmira||CU|2224|-8039
Mont-Saint-Aignan||FR|4946|109
Zafarwal||PK|3234|7490
Landover||US|3893|-7690
Stadthagen||DE|5232|920
Kampung Tanjung Minyak||MY|227|10220
Palwal Rural||IN|2815|7735
Windham||US|4170|-7216
Al Finţās|Al Fintas|KW|2917|4812
Pinamungahan||PH|1027|12358
Pallikonda||IN|1291|7894
Piteå|Pitea|SE|6532|2148
Wudil||NG|1181|884
Lütgendortmund|Luetgendortmund|DE|5150|735
Jurm||AF|3686|7083
Jacksonville Beach||US|3029|-8139
Yakınca|Yakinca|TR|3831|3824
Sehnde||DE|5231|997
Asifābād|Asifabad|IN|1936|7928
Bungo-Takada-shi||JP|3356|13145
Chapeltown||GB|5347|-147
Dom Pedro||BR|-504|-4444
Voinjama||LR|842|-975
Keetmanshoop||NA|-2658|1813
Akdağmadeni|Akdagmadeni|TR|3966|3588
Pīpri|Pipri|IN|1979|7554|Maharashtra
Belovodskoye||KG|4283|7411
Indargarh||IN|2591|7856
Tochio-honchō|Tochio-honcho|JP|3748|13900
Mansalay||PH|1252|12144
Solon||US|4139|-8144
maalot Tarshīhā|maalot Tarshiha|IL|3302|3527
Truro||GB|5027|-505
Sivagiri||IN|934|7743|Tamil Nadu
Chantilly||US|3889|-7743
Lintan Chengguanzhen||CN|3469|10335
H̱ura|Hura|IL|3130|3494
Vadakkanandal||IN|1178|7884
Cabricán|Cabrican|GT|1507|-9165
Monte Alegre||BR|-607|-3533|Rio Grande do Norte
Bataguassu||BR|-2171|-5242
Montilla||ES|3759|-464
Ancharakandy||IN|1188|7549
Siófok|Siofok|HU|4690|1806
Nangomba||TZ|-1090|3850
Candler-McAfee||US|3373|-8427
Faversham||GB|5131|89
Boumahra Ahmed||DZ|3646|751
Beloha||MG|-2517|4505
Sechura||PE|-556|-8082
Huimin||CN|2946|10670|Chongqing
Chivasso||IT|4519|789
Quipungo||AO|-1482|1454
Étampes|Etampes|FR|4844|216
Carmagnola||IT|4485|772
Simunjan||MY|138|11075
Mons-en-Barœul|Mons-en-Baroeul|FR|5063|312
Agde||FR|4331|348
Sanza Pombo||AO|-731|1600
Opladen||DE|5107|700
El Bahay||ET|635|4548
Arerti||ET|1395|4067
Ara Ali||ET|597|4103
Rawtenstall||GB|5370|-228
‘Aqrah|'Aqrah|IQ|3676|4389
Scheveningen||NL|5210|428
Loon op Zand||NL|5163|508
Sremčica|Sremcica|RS|4468|2039
Urunda||TZ|-865|3430
Enna||IT|3757|1427
Kajiki||JP|3173|13067
Cizhu||CN|2999|10674
Botolan||PH|1529|12002
Roselle||US|4198|-8808|Illinois
Copiague||US|4068|-7340
Trikarpūr South|Trikarpur South|IN|1212|7519
Kouri||ML|1218|-480
Mojtame‘-e Maskūnī-ye Nāmjū|Mojtame'-e Maskuni-ye Namju|IR|3547|5172
Hukeri||IN|1623|7460
Lidköping|Lidkoeping|SE|5851|1316
Azla||MA|3555|-524
Otradnaya||RU|4439|4152
Kakuma||KE|371|3486
Munster||US|4156|-8751
Mombetsu||JP|4435|14335
Eravur Town||LK|778|8160
Bavly||RU|5440|5325
Ladera Ranch||US|3357|-11764
Saint-Ouen-l'Aumône|Saint-Ouen-l'Aumone|FR|4904|212
Todabhim||IN|2692|7682
Kovancılar|Kovancilar|TR|3872|3986
Dillenburg||DE|5074|829
Krychaw||BY|5372|3171
Llíria|Lliria|ES|3963|-60
Motomachi||JP|4383|14410
Litherland||GB|5347|-300
Labuleng||CN|3520|10252
Lebedyan’|Lebedyan'|RU|5302|3914
Il’skiy|Il'skiy|RU|4484|3857
Papalotla||MX|1917|-9820
Mendeleyevsk||RU|5590|5231
Pehlādpur Bāngar|Pehladpur Bangar|IN|2875|7708
Dooru Verinag||IN|3356|7523
Hwacheon||KR|3811|12771
Lisle||US|4180|-8807
Tiruchanur||IN|1361|7945
Helao Nafidi||NA|-1739|1589
Encantado||BR|-2924|-5187
Anak Bukit||SG|134|10377
İdil|Idil|TR|3733|4189
Paradise||CA|4753|-5288
Termini Imerese||IT|3798|1370
Rodolfo Sánchez Taboada|Rodolfo Sanchez Taboada|MX|3172|-11657
Bad Harzburg||DE|5188|1056
Kot Samaba||PK|2855|7047
Picnic Point-North Lynnwood||US|4786|-12229
East Naples||US|2614|-8177
Tuban||ID|-874|11517|Bali
Whitehaven||GB|5455|-358
Kanhān|Kanhan|IN|2123|7924
Ṟuwandiz|Ruwandiz|IQ|3661|4452
Crystal||US|4503|-9336
Dixiana||US|3374|-8665
Gopavaram||IN|1478|7857
Highland||US|4155|-8745|Indiana
Aradíppou|Aradippou|CY|3495|3359
Swinton||GB|5350|-235
Guihulñgan|Guihulngan|PH|1012|12327
Wetteren||BE|5101|388
Şafwān|Safwan|IQ|3012|4772
Vattalkundu||IN|1016|7776
Ardahan||TR|4111|4270
Machesney Park||US|4235|-8904
Klatovy||CZ|4940|1330
Vertou||FR|4717|-147
Dhamanagar||IN|2092|8645
Nafada||NG|1110|1133
Hanwella Ihala||LK|690|8009
Kilkís|Kilkis|GR|4099|2287
Dhafní|Dhafni|GR|3795|2373
Dankov||RU|5325|3914
Nagold||DE|4855|872
Narian-Mar||RU|6767|5310
Volla||IT|4087|1434
Chrang Chamreh Muoy||KH|1163|10489
Comrat||MD|4629|2866
Duderstadt||DE|5151|1026
San Antonio de Areco||AR|-3425|-5947
Santa Luzia||BR|-764|-4722|Maranhão
Neusäß|Neusaess|DE|4839|1083
Saidpur||IN|2554|8322
Sibbo||FI|6038|2527
Khā̃dbāri̇̄|Khadbari|NP|2738|8721
Shahriston||TJ|3977|6881
Zhuxi||CN|3112|10829|Chongqing
Sheno||ET|933|3929
Kachīsī|Kachisi|ET|960|3783
Gīmbīcho|Gimbicho|ET|745|3763
Bukit Tambun||MY|527|10046
Dar||KH|1179|10609
Trinidad||UY|-3352|-5690
Nesher||IL|3277|3504
El ’Ayoûn|El 'Ayoun|MR|1556|-1118
Tittagudi||IN|1141|7912
Hamme||BE|5110|414
Quattromiglia||IT|3934|1624
Phulpur||IN|2555|8209
Pelham||US|3329|-8681
San Antonio de Cortés|San Antonio de Cortes|HN|1512|-8804
Lafey||KE|315|4119
Kunnatnād|Kunnatnad|IN|1004|7642
Dalmine||IT|4565|961
Victoria||SC|-462|5546
Jharoda Mazra Burāri|Jharoda Mazra Burari|IN|2873|7721
Rivera||CO|278|-7526
Edineţ|Edinet|MD|4817|2730
Ngoro||ID|-768|11226
Auburn||US|4410|-7023|Maine
Athlone||IE|5342|-794
Karhula||FI|6052|2693
Capela do Alto||BR|-2347|-4773
Karanjiā|Karanjia|IN|2176|8597
Paranatinga||BR|-1443|-5405
Sinngu||MM|1691|9610
Sainte-Anne||GP|1623|-6138
Waltham Abbey||GB|5169|0
Zambrów|Zambrow|PL|5299|2224
Posillipo||IT|4081|1420
Lincolnia||US|3882|-7714
Vícar|Vicar|ES|3683|-264
Sāngaria|Sangaria|IN|2619|7303|Rajasthan
Trebišov|Trebisov|SK|4863|2172
Severskaya||RU|4485|3868
Royton||GB|5357|-212
Balarāmpur|Balarampur|IN|2310|8622
Arcos de Valdevez||PT|4185|-842
Hennenman||ZA|-2798|2702
Aramboli||IN|825|7752
Tocantinópolis|Tocantinopolis|BR|-633|-4742
Ubaidullāhganj|Ubaidullahganj|IN|2300|7759
Tsumeb||NA|-1925|1771
El Calafate||AR|-5034|-7228
Forst||DE|5174|1464
Hollola||FI|6100|2550
Montgeron||FR|4871|245
Lubartów|Lubartow|PL|5146|2261
Kingori||TZ|-328|3698
Chitarpur||IN|2357|8565
Dokuchayevsk||UA|4775|3768
Walton-on-Thames||GB|5139|-41
Kumano||JP|3433|13257|Hiroshima
Zapotiltic||MX|1963|-10342
Naraingarh||IN|3048|7713
Río Chico|Rio Chico|VE|1032|-6598
Sāmbhar|Sambhar|IN|2691|7519
Tixtla de Guerrero||MX|1757|-9940
Danghara||TJ|3810|6934
Valinda||US|3405|-11794
Shima||CN|2963|10583|Chongqing
Oued el Abtal||DZ|3546|69
Marysville||US|4024|-8337|Ohio
Illapel||CL|-3163|-7117
Wellington||GB|5270|-252
Vellūr|Vellur|IN|863|7683
Fatehnagar||IN|2481|7410
Valmiera||LV|5754|2543
Campo de la Cruz||CO|1038|-7488
Igugunu||TZ|-457|3463
Willebroek||BE|5106|436
Santa Teresa||BR|-1994|-4060|Espírito Santo
Para||CI|552|-733
Kanmaki||JP|3456|13571
Haines City||US|2811|-8162
Campo Verde||BR|-2042|-5407|Mato Grosso do Sul
Kyabé|Kyabe|TD|945|1894
Woodford Green||GB|5161|2
Grajewo||PL|5365|2246
Raghunathpur||IN|2354|8667
Artashat||AM|3995|4455
Wenago||ET|632|3827
Rubanda||UG|-119|2985
São José do Vale do Rio Preto|Sao Jose do Vale do Rio Preto|BR|-2215|-4292
Columbus||US|4143|-9737|Nebraska
Pedra||BR|-850|-3694
Frontera||MX|1853|-9265|Tabasco
Bristol||US|4168|-7127|Rhode Island
Millbrae||US|3760|-12239
Alcalá la Real|Alcala la Real|ES|3746|-392
Newberg||US|4530|-12297
Tashtagol||RU|5277|8789
Atlacomulco de Fabela||MX|1980|-9987
El Gara||MA|3328|-723
Tomares||ES|3737|-605
Maisons-Laffitte||FR|4895|215
Törökszentmiklós|Torokszentmiklos|HU|4718|2042
Ogre||LV|5682|2461
Pariyāpuram|Pariyapuram|IN|1102|7587
Öhringen|Ohringen|DE|4920|951
Acajutla||SV|1359|-8983
Baravāt|Baravat|IR|2907|5840
Barro||BR|-718|-3878
The Crossings||US|2567|-8040
Ibi||NG|818|974
‘Izrā|'Izra|JO|3116|3569
Valley Station||US|3811|-8587
Itambé|Itambe|BR|-1524|-4062|Bahia
Morrinhos||BR|-323|-4012|Ceará
Imi-n-Tanout||MA|3117|-885
Lennox||US|3394|-11835
East Lake-Orient Park||US|2798|-8238
Kafr Kannā|Kafr Kanna|IL|3275|3534
Kasrāwad|Kasrawad|IN|2213|7561
Lāthi|Lathi|IN|2172|7139
Takabō|Takabo|JP|3413|13453
Nefta||TN|3387|788
Manuel Ojinaga||MX|2956|-10442
Tortona||IT|4490|886
Droichead Nua||IE|5318|-680
Gunjur||GM|1320|-1673
Melíssia|Melissia|GR|3805|2383
Sühbaatar|Suehbaatar|MN|5023|10621
Undurkhaan||MN|4732|11066
Nový Jičín|Novy Jicin|CZ|4959|1801
Dugda||IN|2375|8617
Tennō|Tenno|JP|3990|13997
Khirkiya||IN|2217|7686
Seveso||IT|4565|914
Ghubaysh||SD|1215|2735
Mudgal||IN|1601|7644
Farmington||US|4464|-9314|Minnesota
Curchorem||IN|1526|7411
Dunajská Streda|Dunajska Streda|SK|4799|1761
Wilsonville||US|4530|-12277
Vimercate||IT|4562|937
Garmdarreh||IR|3575|5107
Banqiao||CN|2951|10595
Tràm Chim|Tram Chim|VN|1067|10556
Hutto||US|3054|-9755
Chorwād|Chorwad|IN|2103|7023
Pulü|Pulue|CN|2982|10616
Le Puy-en-Velay||FR|4504|389
Laguna City||HK|2231|11423
Dabeiba||CO|700|-7627
Medeiros Neto||BR|-1737|-4022
Madhira||IN|1692|8036
Aripuanã|Aripuana|BR|-1018|-5945
Kādiganpalli|Kadiganpalli|IN|1252|7821
Lerma de Villada||MX|1929|-9951
Akaltara||IN|2202|8243
Bondo||KE|-10|3427
Kapellen||DE|5157|637
Bloomingdale||US|2789|-8225|Florida
West Odessa||US|3184|-10250
Inglewood-Finn Hill||US|4772|-12223
Ceadîr-Lunga|Ceadir-Lunga|MD|4606|2883
Koz’modem’yansk|Koz'modem'yansk|RU|5633|4656
Tog Wajaale||SO|960|4334
Lengerich||DE|5219|786
Etmadpur||IN|2724|7820
Bang Kho Laem||TH|1369|10050
Takinomiya||JP|3425|13392
Onega||RU|6391|3810
Oak Harbor||US|4829|-12264
Inhapim||BR|-1955|-4212
Le Moule||GP|1633|-6135
Le Petit-Quevilly||FR|4941|106
Kampot||KH|1061|10418
Katghora||IN|2250|8254
‘Ewa Gentry|'Ewa Gentry|US|2134|-15803
Godalming||GB|5119|-61
Mingda||CN|3073|10766
Kirovgrad||RU|5743|6006
Oak Ridge||US|2847|-8142|Florida
Tongyangdao||CN|4177|10997
Rosemont||US|3855|-12136
Yafran||LY|3206|1253
Patos Fshat||AL|4064|1965
Erdek||TR|4040|2779
Kėdainiai|Kedainiai|LT|5529|2397
Tequixquiac||MX|1991|-9914
Abaeté|Abaete|BR|-1916|-4545
Frederikshavn||DK|5744|1054
Auburn Hills||US|4269|-8323
Bartley Green||GB|5244|-200
Beihai||CN|2508|9858|Yunnan
An Muileann gCearr||IE|5352|-734
Kone Ta La Paung||MM|1701|9615
Meda||IT|4566|915
Desenzano del Garda||IT|4547|1054
Yŏnan-ŭp|Yonan-up|KP|3791|12616
Ponda||IN|1540|7402
Lohāra|Lohara|IN|2039|7809
Pottstown||US|4025|-7565
Horgen||CH|4726|860
Conversano||IT|4097|1711
Llaillay||CL|-3284|-7096
Iglesias||IT|3931|854
San Mateo Otzacatipan||MX|1933|-9960
Kadima Zoran||IL|3228|3492
Čadca|Cadca|SK|4944|1879
Palma di Montechiaro||IT|3719|1377
Cumbum||IN|1558|7911|Andhra Pradesh
Ostrów Mazowiecka|Ostrow Mazowiecka|PL|5280|2190
Lāma|Lama|BD|2177|9222
Namacurra||MZ|-1749|3703
Goirle||NL|5152|507
Nāḩiyat ash Shināfīyah|Nahiyat ash Shinafiyah|IQ|3158|4465
Mariano Comense||IT|4570|918
Mātābhānga|Matabhanga|IN|2634|8922
Potters Bar||GB|5169|-18
Gobabis||NA|-2245|1897
Lormont||FR|4488|-52
West Puente Valley||US|3405|-11797
Santo Tomé|Santo Tome|AR|-2855|-5604|Corrientes
Areia||BR|-696|-3569
Maple Heights||US|4142|-8157
Willoughby||US|4164|-8141
Novotitarovskaya||RU|4524|3898
Benbrook||US|3267|-9746
Zarautz||ES|4328|-217
Cranford||US|4066|-7430
Carbonara di Bari||IT|4107|1687
Olteniţa|Oltenita|RO|4408|2663
Bushenge||RW|-244|2898
Chala||TZ|-758|3127
Chiềng Cơi|Chieng Coi|VN|2130|10390
Shibao||CN|3411|10532
Jaitāran|Jaitaran|IN|2620|7394
Gabiadji||CI|502|-656
San Miguel Coatlinchán|San Miguel Coatlinchan|MX|1945|-9887
Kant||KG|4289|7485
Sarandë|Sarande|AL|3988|2000
Garden City||US|4073|-7363|New York
Chambly||CA|4545|-7328
Zolochiv||UA|4981|2490
Quaraí|Quarai|BR|-3039|-5645
Olivet||FR|4786|190
Lajas||CU|2241|-8029
Isernhagen Farster Bauerschaft||DE|5247|984
Nizhnyaya Tura||RU|5862|5985
Namutumba||UG|84|3369
Tāoru|Taoru|IN|2821|7695
Schwetzingen||DE|4938|858
Fasano||IT|4084|1736
Opoczno||PL|5138|2028
Sliema||MT|3591|1450
Lehragaga||IN|2994|7580
Jāmai|Jamai|IN|2220|7859
Saint-Nicolas||BE|5063|553
Priego de Córdoba|Priego de Cordoba|ES|3744|-420
Seaford||GB|5077|10
Qīr Moāv|Qir Moav|JO|3118|3570
Moche||PE|-817|-7901
Westerlo||BE|5109|492
Camacan||BR|-1542|-3950
Batu Arang||MY|332|10147
Sholavandan||IN|1002|7796
Pedro Meoqui||MX|2827|-10548
Barreira||BR|-429|-3864
Campoalegre||CO|268|-7532
Valašské Meziříčí|Valasske Mezirici|CZ|4947|1797
Nāgod|Nagod|IN|2457|8059
Magenta||IT|4546|888
Apas||PH|1034|12390
Farmington||US|4098|-11189|Utah
Khairāgarh|Khairagarh|IN|2142|8098|Chhattisgarh
Jüchen|Juchen|DE|5110|650
Kurikuppi||IN|1522|7665
Wasco||US|4194|-8840|Illinois
Ariyallur||IN|1108|7585
Zekeriya||TR|4120|2903
Riley Park||CA|4924|-12309
Pukhrāyān|Pukhrayan|IN|2622|7984
Valdagno||IT|4564|1130
Medvedevo||RU|5663|4780
Hastings||US|4474|-9285|Minnesota
Rāman|Raman|IN|2995|7498
Enköping|Enkoeping|SE|5964|1708
Somerset East||ZA|-3272|2559
Barbate||ES|3619|-592
Kahuta||PK|3359|7339
Lalago||TZ|-345|3395
Alfreton||GB|5310|-138
El Salto||MX|2033|-10450|Jalisco
Letterkenny||IE|5495|-773
Sirsi||IN|2864|7864|Uttar Pradesh
Haren||DE|5279|724
Rees||DE|5176|640
Avon||US|4145|-8204|Ohio
Munsha‘at Abū ‘Umar|Munsha'at Abu 'Umar|EG|3091|3202
Bafilo||TG|935|127
Waisai||ID|-24|13051
San José del Valle|San Jose del Valle|MX|2076|-10523
Meng’a|Meng'a|CN|2220|10042
Furukawa||JP|3623|13718|Gifu
Hida||JP|3624|13717
Kampung Sedenak||MY|171|10353
San Francisco Zapotitlán|San Francisco Zapotitlan|GT|1459|-9152
Reichenbach/Vogtland||DE|5062|1230
Ozoir-la-Ferrière|Ozoir-la-Ferriere|FR|4877|267
Bankāpur|Bankapur|IN|1492|7526
Gambiran Satu||ID|-839|11415
Sidi Rahal||MA|3348|-794
North Augusta||US|3350|-8197
Godoli||IN|1767|7401
Diest||BE|5099|505
Murayama||JP|3847|14041
Kamal||ID|-717|11272
Baswa||IN|2715|7658
Rājmahal|Rajmahal|IN|2505|8783
Itinga do Maranhão|Itinga do Maranhao|BR|-445|-4753
Nambol||IN|2470|9382
Mutxamel||ES|3842|-45
Le Plessis-Robinson||FR|4879|227
Namasuba||UG|69|3242
Eisleben Lutherstadt||DE|5153|1155
Goleniów|Goleniow|PL|5356|1483
Nadvirna||UA|4864|2457
Belaga||MY|270|11378
Saint-Ghislain||BE|5045|382
Vikhorevka||RU|5612|10118
Vilcún|Vilcun|CL|-3867|-7223
Sirakoro Méguétana|Sirakoro Meguetana|ML|1256|-792
Guilford||US|4129|-7268
Città di Castello|Citta di Castello|IT|4347|1224
Kaminoma||JP|3481|13686
Gumaca||PH|1392|12210
Cottage Lake||US|4774|-12208
Genç|Genc|TR|3875|4055
Alcobaça|Alcobaca|BR|-1752|-3920
Mejorada del Campo||ES|4039|-348
Moscavide e Portela||PT|3878|-910
Karakul’|Karakul'|UZ|3953|6383
Tulsīpur|Tulsipur|IN|2753|8242
Bikram||IN|2545|8486
Trizidela do Vale||BR|-457|-4462
Dawan||CN|3002|10682
Belūr|Belur|IN|1317|7587
Sānehwāl|Sanehwal|IN|3084|7599
Diamantino||BR|-1441|-5645
Sisauli||IN|3014|7726|Haryana
Mount Pearl||CA|4752|-5278
Corcoran||US|3610|-11956
General Villegas||AR|-3503|-6301
Yuli||CN|4134|8626
Bad Mergentheim||DE|4949|977
East Patchogue||US|4077|-7300
Gongdanglegi Kulon||ID|-818|11264
Voorschoten||NL|5213|445
Černý Most|Cerny Most|CZ|5010|1458
Shuen Wan||HK|2247|11421
Hornsby||AU|-3370|15110
Caculé|Cacule|BR|-1450|-4222
Řepy|Repy|CZ|5007|1430
Lunsar||SL|868|-1253
West Springfield||US|3877|-7722|Virginia
Ladyzhyn||UA|4868|2924
Buriti Bravo||BR|-584|-4383
Natagaima||CO|362|-7509
Cosoleacaque||MX|1800|-9464
Kanniyākumāri|Kanniyakumari|IN|809|7754
Porto Grande||BR|71|-5141
Vereshchagino||RU|5808|5466
Otamanivka||UA|4835|3965
Itezhi-Tezhi||ZM|-1574|2604
Wahiawā-Whitmore|Wahiawa-Whitmore|US|2151|-15803
Senapparetti||IN|1096|7811
Dambai||GH|807|18
Saikū|Saiku|JP|3453|13663
Tha Mai||TH|1262|10200
Burj al ‘Arab|Burj al 'Arab|EG|3090|2955
Znamyanka||UA|4872|3266
South Ockendon||GB|5151|28
Hudson||US|4124|-8144
Shizunai-furukawachō|Shizunai-furukawacho|JP|4233|14237
Kafr Takhārīm|Kafr Takharim|SY|3612|3652
An Nāşirīyah|An Nasiriyah|EG|2721|3120
Massarosa||IT|4387|1034
Yongle||CN|3101|10950
Tejar||CR|974|-8423
Naraura||IN|2820|7839
Pirajuí|Pirajui|BR|-2200|-4946
Losser||NL|5226|700
Conil de la Frontera||ES|3628|-609
Ōkuchi-shinohara|Okuchi-shinohara|JP|3207|13062
Gympie||AU|-2619|15266
Dianópolis|Dianopolis|BR|-1163|-4682
Port Hueneme||US|3415|-11920
Bédiala|Bediala|CI|716|-631
Kenilworth||GB|5235|-158
Orobó|Orobo|BR|-774|-3560
Vreden||DE|5204|683
Ngawi||ID|-740|11145
Ishikawa||JP|2642|12782|Okinawa
Büdingen|Buedingen|DE|5029|911
Molde||NO|6274|716
Quba||AZ|4136|4851
Kailāshahar|Kailashahar|IN|2433|9200
Waldshut-Tiengen||DE|4762|822
Tizi-n-Tleta||DZ|3655|406
Eschborn||DE|5014|857
Holiday||US|2819|-8274
Triparappu||IN|839|7727
Bignay Uno||PH|1386|12149
Sifra||ET|1160|4002
Shakhun’ya|Shakhun'ya|RU|5768|4661
Nuku‘alofa|Nuku'alofa|TO|-2114|-17520
Kiboga||UG|92|3177
Pýrgos|Pyrgos|GR|3768|2144
Vignola||IT|4448|1101
Cenon||FR|4486|-53
Freire||CL|-3895|-7263
Deogarh||IN|2154|8473
Muritiba||BR|-1292|-3925|Bahia
Chuka||KE|-33|3765
Radcliff||US|3784|-8595
Boukoumbé|Boukoumbe|BJ|1018|111
Werder||DE|5238|1293
Parque das Nações|Parque das Nacoes|PT|3877|-910
Goiás|Goias|BR|-1593|-5014
Sofo-Birnin-Gwari||NG|1102|678
Middelburg||ZA|-3149|2501|Eastern Cape
Rātu|Ratu|IN|2342|8521
Puthencruz||IN|998|7641
Hopewell||US|3730|-7729
Yongjia||CN|2957|10600
Tsirang||BT|2702|9012
New Castle||US|4100|-8035|Pennsylvania
Seaham||GB|5484|-135
Kurandvād|Kurandvad|IN|1668|7459
Karcag||HU|4732|2093
Ar Ruţbah|Ar Rutbah|IQ|3304|4029
Yarumal||CO|696|-7542
Portalegre||PT|3929|-743
Mazouna||DZ|3612|90
Palafrugell||ES|4192|316
South Elgin||US|4199|-8829
Nahrīn|Nahrin|AF|3606|6913
Leutkirch||DE|4783|1002
Sergach||RU|5553|4546
Apuí|Apui|BR|-720|-5989
Cumaru do Norte||BR|-782|-5077
Timurni||IN|2237|7723
Thornaby-on-Tees||GB|5453|-130
Pachgaon||IN|1666|7423
San José de Barlovento|San Jose de Barlovento|VE|1030|-6599
Prichard||US|3074|-8808
New Brighton||US|4507|-9320
São Vicente Ferrer|Sao Vicente Ferrer|BR|-289|-4488|Maranhão
San Lazzaro||IT|4447|1141
Anniston||US|3366|-8583
Pomezia||IT|4167|1250
Lebu||CL|-3761|-7365
Ras el Ma||MA|3397|-510
Cedro||BR|-661|-3906
Palm Springs||US|2664|-8010|Florida
Tanjung Sepat||MY|266|10156
Ruston||US|3252|-9264
Rahata||IN|1972|7448
Riachão das Neves|Riachao das Neves|BR|-1175|-4491
Quirinópolis|Quirinopolis|BR|-1845|-5045
Gulu||CN|3133|10944|Chongqing
Gīlān-e Gharb|Gilan-e Gharb|IR|3414|4592
Manjai Kunda||GM|1345|-1670
Gualaco||HN|1503|-8607
Koundara||GN|1248|-1330
Eislingen||DE|4870|971
Wilmington||US|4255|-7117|Massachusetts
Pāli|Pali|IN|2336|8104|Madhya Pradesh
Combs-la-Ville||FR|4866|257
Barceloneta||PR|1845|-6654
Valadares||PT|4109|-863
Lisse||NL|5226|456
Bhawānīgarh|Bhawanigarh|IN|3027|7604
Suket||IN|2465|7604
Motru||RO|4480|2297
Midlothian||US|3248|-9699|Texas
Ấp Hô Phòng|Ap Ho Phong|VN|923|10542
Oxford||US|3437|-8952|Mississippi
Candeias do Jamari||BR|-881|-6370
Nova Milanese||IT|4559|920
Bryukhovetskaya||RU|4580|3900
Panniyannūr|Panniyannur|IN|1175|7558
Batu Kurau||MY|497|10080
Panghai||CN|2673|10806
Baraki Barak||AF|3397|6895
Dax||FR|4371|-105
Coswig||DE|5113|1358
Tabligbo||TG|658|150
Krnov||CZ|5009|1770
Aghsu||AZ|4057|4840
Piúma|Piuma|BR|-2084|-4072
Bundibugyo||UG|71|3006
Ban Kamala||TH|796|9828
Catete||BR|-2293|-4318
Hartbeesfontein||ZA|-2677|2642
Quixeré|Quixere|BR|-507|-3799
Neustrelitz||DE|5336|1307
Tiverton||GB|5090|-349
Ivohibe||MG|-2248|4688
Park Way||BR|-1591|-4794
San Lorenzo||HN|1342|-8745
Sandyford||IE|5327|-623
Borssele||NL|5142|373
Tafiré|Tafire|CI|907|-516
Bohu||CN|4198|8663
Setti Fatma||MA|3123|-768
Balamban||PH|1050|12372
Mutuípe|Mutuipe|BR|-1323|-3950
San Martín|San Martin|CO|370|-7370|Meta Department
Monte Aprazível|Monte Aprazivel|BR|-2077|-4971
Strakonice||CZ|4926|1390
Senden||DE|4832|1004|Bavaria
Kasamatsuchō|Kasamatsucho|JP|3537|13677
Khanpur Mahar||PK|2784|6941
Lordelo do Ouro||PT|4115|-865
Kafr Mandā|Kafr Manda|IL|3281|3526
Cerro Azul||MX|2119|-9774
Buan||KR|3573|12673
Demba||CD|-550|2227
Büren|Bueren|DE|5155|856
Hingorja||PK|2721|6842
Koprivnica||HR|4616|1683
Oakdale||US|3777|-12085|California
Litvínov|Litvinov|CZ|5060|1362
Wanshun||CN|3004|10697
Darien||US|4175|-8797|Illinois
Gulebage||CN|3841|7723
Vukovar||HR|4535|1900
Bloomingdale||US|4196|-8808|Illinois
Lolodorf||CM|323|1073
Frontignan||FR|4345|376
Ādanāttutekkumuri Kizhakku|Adanattutekkumuri Kizhakku|IN|908|7651
El Hermel||LB|3439|3638
Ankola||IN|1466|7430
Mariāhu|Mariahu|IN|2560|8260
Ayaviri||PE|-1489|-7059
Silvânia|Silvania|BR|-1667|-4861
Lubań|Luban|PL|5112|1529
Carira||BR|-1036|-3770
Tupiza||BO|-2144|-6572
Porto Sant'Elpidio||IT|4325|1376
Kilapavoor||IN|891|7743
Menzel Jemil||TN|3724|991
İznik|Iznik|TR|4043|2972
Montecarlo||AR|-2657|-5476
Ibiá|Ibia|BR|-1948|-4654
Chebba||TN|3524|1112
Snina||SK|4899|2215
Purwā|Purwa|IN|2646|8077
Uthai Thani||TH|1538|10002
Attimarappatti||IN|874|7811
Namyang||KP|4295|12986
Płońsk|Plonsk|PL|5262|2038
Dasnapur||IN|1965|7851
Badāmibāgh|Badamibagh|IN|3407|7485
Venice||US|2710|-8245
Árgos|Argos|GR|3763|2273
Al Jumūm|Al Jumum|SA|2162|3970
Yatsuomachi-higashikumisaka||JP|3657|13713
Sahāwar|Sahawar|IN|2780|7883
Ludlow||US|4216|-7248
Bhuban||IN|2088|8583
Ilave||PE|-1608|-6967
Duncan||CA|4878|-12370
Guaranda||EC|-159|-7900
Nilakottai||IN|1016|7785
Manage||BE|5050|424
Kihancha||KE|-119|3462
Sidhaulī|Sidhauli|IN|2728|8083
Nava||MX|2842|-10077
Ivatsevichi||BY|5271|2534
Mayahi||NE|1396|767
Shabestar||IR|3818|4570
Weligama||LK|598|8043
Nyandoma||RU|6167|4021
South Bradenton||US|2746|-8258
Santo Antônio|Santo Antonio|BR|-631|-3548
Yabu||JP|3540|13477
Palavansathu||IN|1289|7913
Quintero||CL|-3279|-7153
Lý Sơn|Ly Son|VN|1537|10912
Teodoro Sampaio||BR|-2253|-5217
Urk||NL|5266|560
Río Segundo|Rio Segundo|AR|-3165|-6391
Feira Nova||BR|-795|-3539
Posto da Mata||BR|-1789|-3986
Araçariguama|Aracariguama|BR|-2344|-4706
Novaya Usman’|Novaya Usman'|RU|5164|3941
Lodeynoye Pole||RU|6073|3356
Thị Trấn Tiên Yên|Thi Tran Tien Yen|VN|2133|10741
Qingnian||CN|2887|10684|Chongqing
Adra||IN|2350|8668
Nakagusuku||JP|2625|12778
Hajnówka|Hajnowka|PL|5274|2358
Shōbu|Shobu|JP|3607|13960
Ino||JP|3355|13343
Kigonsera||TZ|-1080|3505
Hillside||US|4070|-7423
Muhammadābād|Muhammadabad|IN|2731|7943|Uttar Pradesh
Sarapāka|Sarapaka|IN|1769|8087
Foggy Bottom||US|3890|-7705
Bhānvad|Bhanvad|IN|2193|6978
North Plainfield||US|4063|-7443
Rotenburg||DE|5311|940
Someshwar||IN|1349|7507
Ciempozuelos||ES|4016|-362
Wangyin||CN|3483|10576
Acworth||US|3407|-8468
Zhongchao||CN|2614|10922
Fo Tan||HK|2240|11419
Shigang||CN|3114|10936
Pascagoula||US|3037|-8856
Lai Chi Van||MO|2212|11355
Hidrolândia|Hidrolandia|BR|-1696|-4923|Goiás
Sunny Isles Beach||US|2595|-8012
Maua||KE|23|3794
Kingsville||CA|4210|-8273
Svetlyy||RU|5468|2013
Cantanhede||BR|-363|-4438
Mansourah||DZ|3609|445
De Meern||NL|5208|504
Losino-Petrovskiy||RU|5587|3819
Voiron||FR|4536|559
Roseburg||US|4322|-12334
Metzingen||DE|4854|928
Chapchal||CN|4384|8115
Cunha||BR|-2307|-4496
Loos||FR|5061|302
Rojas||AR|-3420|-6073
Narayanpur||IN|1972|8124
Ấp Phước Tĩnh|Ap Phuoc Tinh|VN|1040|10718
Oxford||US|3951|-8475|Ohio
Kushima||JP|3149|13124
Mena||ET|642|3985
I-n-Tillit||ML|1555|-46
Moskovskiy||TJ|3761|6858
Namayumba||UG|53|3225
Staraya Kupavna||RU|5581|3818
Nāmagiripettai|Namagiripettai|IN|1146|7827
Merrick||US|4066|-7355
Maldegem||BE|5121|345
Floridia||IT|3708|1515
Nāwa|Nawa|IN|2702|7500
Timimoun||DZ|2926|24
Nogales||MX|1883|-9716|Veracruz
Peravurani||IN|1029|7920
Dhankutā|Dhankuta|NP|2698|8733
Somerset||US|4050|-7449|New Jersey
Tinde||TZ|-388|3320
Moses Lake||US|4713|-11928
Naukot||PK|2486|6940
Fleurus||BE|5048|455
Kathhāra|Kathhara|IN|2376|8588
Acreúna|Acreuna|BR|-1740|-5038
Yongxing||CN|3421|10533|Gansu
San Cataldo||IT|3748|1399
São João da Madeira|Sao Joao da Madeira|PT|4090|-849
Vilnohirsk||UA|4848|3402
Saginaw||US|3286|-9736|Texas
Greater Northdale||US|2811|-8253
Northdale||US|2809|-8251
Moloto South||ZA|-2546|2865
Yokoshiba||JP|3565|14048
Summit||US|4072|-7436
Watertown||US|4490|-9712|South Dakota
Pikalëvo|Pikalevo|RU|5952|3417
Charentsavan||AM|4040|4464
Kathlāl|Kathlal|IN|2290|7299
Rulenge||TZ|-272|3063
Siwāna|Siwana|IN|2565|7242
Xiejiawan||CN|3481|10517
Deoli||IN|2576|7538|Rajasthan
Kizhuparamba||IN|1125|7602
Dutsen Wai||NG|1085|820
Toubakoura||ML|1346|-738
Le Mée-sur-Seine|Le Mee-sur-Seine|FR|4853|263
Ḥamīdiyeh|Hamidiyeh|IR|3148|4843
Dagbao I||CI|556|-602
Palai||IN|971|7668
Alliance||US|4092|-8111
Mazagão|Mazagao|BR|-12|-5129
Chhanerā|Chhanera|IN|2196|7669
Kalispell||US|4820|-11431
Itaiópolis|Itaiopolis|BR|-2634|-4991
Higashigō|Higashigo|JP|3319|13014
Orahovac||XK|4240|2065
Kalbatau||KZ|4933|8157
Ceres||BR|-1531|-4960
San Giovanni la Punta||IT|3758|1509
South Holland||US|4160|-8761
Tsurugi-asahimachi||JP|3645|13663
Kurono||JP|3547|13663
Tékane|Tekane|MR|1660|-1535
Ryazhsk||RU|5371|4008
Dongta||CN|3808|10634
Warnes||BO|-1752|-6317
Villeneuve-la-Garenne||FR|4894|231
Matinha||BR|-310|-4503
Marakkanam||IN|1219|7994
Igra||RU|5755|5305
Maguan||CN|3507|10603
Kenmore||US|4776|-12224|Washington
Chhatrapur||IN|1936|8498
Silva Jardim||BR|-2265|-4239
Maswa||TZ|-268|3398
Retford||GB|5332|-94
Wanlaweyn||SO|262|4489
Del City||US|3544|-9744
Arrasate / Mondragón|Arrasate / Mondragon|ES|4306|-249
Tivoli||IT|4196|1280
Cecina||IT|4331|1052
Taveta||KE|-340|3768
Bhinga||IN|2770|8193
Derry||US|4288|-7133
Haderslev||DK|5525|949
Ottosdal||ZA|-2681|2601
Greystones||IE|5314|-606
Mersing||MY|243|10384
Bom Jesus dos Perdões|Bom Jesus dos Perdoes|BR|-2314|-4647
Tubmanburg||LR|687|-1082
Fécamp|Fecamp|FR|4976|37
Lauri||IN|2514|8000
Hamtramck||US|4239|-8305
Hoxtolgay||CN|4652|8600
Zhouzhuang||CN|3112|12084
Carrizal||ES|2791|-1541
Hartīshēk|Hartishek|ET|916|4335
Digih Habar Es||ET|644|4598
Atherton||GB|5352|-249
Jafaro||MG|-2492|4552
Volendam||NL|5250|507
Kuri Dulal||PK|3338|7326
Chishmy||RU|5459|5538
Duba||SA|2735|3569
Marsiling||SG|143|10377
‘Ayn al Kurūm|'Ayn al Kurum|SY|3535|3626
Maliana||TL|-899|12522
Kigumba||UG|181|3201
Wekiwa Springs||US|2870|-8143
Kreuzlingen||CH|4765|918
Berkhamsted||GB|5176|-57
Guiset East||PH|1607|12068
Leesburg||US|2881|-8188|Florida
Ecoporanga||BR|-1837|-4083
Ribarroja del Turia||ES|3955|-57
Mogliano Veneto||IT|4556|1224
Loma de Gato||PH|1479|12100
Duarte||US|3414|-11798
Noicattaro||IT|4103|1699
Ad Dānā|Ad Dana|SY|3621|3677
Converse||US|2952|-9832
Koekelberg||BE|5086|433
Łaziska Górne|Laziska Gorne|PL|5015|1884
Meinerzhagen||DE|5111|765
Maḩmūdābād Nemūneh|Mahmudabad Nemuneh|IR|3629|4990
Santiago de Cao||PE|-796|-7924
Pitrufquén|Pitrufquen|CL|-3899|-7264
Torre del Mar||ES|3674|-409
Sant Feliu de Guíxols|Sant Feliu de Guixols|ES|4178|303
Cormeilles-en-Parisis||FR|4897|220
Nalambūr|Nalambur|IN|1309|8017
Pinhalzinho||BR|-2685|-5299|Santa Catarina
Khosrowshahr||IR|3795|4605
Halden||NO|5912|1139
Villa Park||US|4189|-8799
Zedelgem||BE|5114|314
Adjaouèrè|Adjaouere|BJ|700|261
Iracemápolis|Iracemapolis|BR|-2258|-4752
Zhouqu Chengguanzhen||CN|3378|10436
Elsdorf||DE|5094|657
Pakxan||LA|1839|10366
Mrągowo|Mragowo|PL|5386|2131
Menderes||TR|3825|2713
Monreale||IT|3808|1329
Kuppam||IN|1275|7834
Nang Rong||TH|1464|10279
Ortigueira||BR|-2421|-5095
Makurazaki||JP|3127|13032
Vertentes||BR|-790|-3599
Arroio do Meio||BR|-2940|-5194
Koksijde||BE|5112|264
Fatehābād|Fatehabad|IN|2703|7830|Uttar Pradesh
Decatur||US|3377|-8430|Georgia
Kīl Bhuvanagiri|Kil Bhuvanagiri|IN|1144|7965
Caaporã|Caapora|BR|-752|-3491
Saktī|Sakti|IN|2203|8296
Andrychów|Andrychow|PL|4985|1934
Park Forest||US|4149|-8767
Serro||BR|-1860|-4338
Karuvanthuruthy||IN|1117|7582
Fidenza||IT|4487|1006
Roshal’|Roshal'|RU|5567|3987
Adré|Adre|TD|1347|2220
Heredia||CR|1000|-8412
Zalun||MM|1748|9556
Soltau||DE|5299|984
Kollivāyal|Kollivayal|IN|1150|7648
Naka-niida||JP|3857|14085
Christiansburg||US|3713|-8041
Sysert’|Sysert'|RU|5650|6082
Pushun||CN|3047|10760
Sant Joan d'Alacant||ES|3840|-44
Gyál|Gyal|HU|4738|1922
Jurupa Valley||US|3399|-11752
Hellevoetsluis||NL|5183|413
Ashland||US|3769|-12211|California
Artémida|Artemida|GR|3797|2400
Phanat Nikhom||TH|1345|10118
West and East Lealman||US|2782|-8269
Sancoale||IN|1538|7390
Batu Anam||MY|258|10271
Farragut||US|3588|-8415
Toyohama||JP|3471|13693
Ōizumimachi|Oizumimachi|JP|3576|13960
La Porte||US|4161|-8671|Indiana
Marsberg||DE|5146|885
Dubnica nad Váhom|Dubnica nad Vahom|SK|4896|1817
Xinmin||CN|3090|10947|Chongqing
Los Reyes Acozac||MX|1977|-9898
Seesen||DE|5189|1018
Sokolov||CZ|5018|1264
Paosha||CN|3372|10568
Polichalur||IN|1299|8014
Labis||MY|238|10302
Westerstede||DE|5326|793
Malanday||PH|1471|12113|Calabarzon
São Miguel do Araguaia|Sao Miguel do Araguaia|BR|-1328|-5016
Moncada||ES|3955|-40
Ban Na San||TH|880|9936
Kampung Batu Empat||MY|178|10387
Kaiama||NG|961|394
Mount Vernon Triangle||US|3890|-7702
Árta|Arta|GR|3916|2099
Taphan Hin||TH|1622|10042
Béguédo|Beguedo|BF|1178|-73
Bhābhar|Bhabhar|IN|2407|7160
São Francisco de Paula|Sao Francisco de Paula|BR|-2945|-5058
Hohen Neuendorf||DE|5268|1328
Sainte-Foy-lès-Lyon|Sainte-Foy-les-Lyon|FR|4573|480
Playas del Rosario||MX|1785|-9293
Rembertów|Rembertow|PL|5226|2116
Muzambinho||BR|-2138|-4653
Khanu Woralaksaburi||TH|1606|9986
Rydułtowy|Rydultowy|PL|5006|1842
Pio XII||BR|-383|-4515
Toguchin||RU|5524|8440
Nowrozabad||IN|2335|8098
Khānsār|Khansar|IR|3322|5031
Yŏnggwang-ŭp|Yonggwang-up|KP|4002|12745
Gelnhausen||DE|5020|919
Castel Volturno||IT|4103|1394
Laungowāl|Laungowal|IN|3019|7568
Mondovì|Mondovi|IT|4440|782
Gnatroa||CI|592|-615
Lavradio||PT|3867|-905
Prairie Village||US|3899|-9463
Kam Tin||HK|2244|11406
Smithfield||US|4192|-7155
Mbaïki|Mbaiki|CF|387|1799
Wāliṅ|Walin|NP|2798|8376
Coín|Coin|ES|3666|-476
Namie||JP|3748|14100
Clarksville||US|3830|-8576|Indiana
Huetamo de Núñez|Huetamo de Nunez|MX|1863|-10090
Siyeke||CN|3689|8152
Bangolo||CI|701|-749
Ossett||GB|5368|-158
Chāchaura|Chachaura|IN|2418|7700
Ghulewadi||IN|1960|7419
Wadsworth||US|4103|-8173
Esparreguera||ES|4154|187
Chandrakona||IN|2273|8752
Chatuchak subdistrict||TH|1383|10056
Sant Antoni de Portmany||ES|3898|130
Santa Maria das Barreiras||BR|-887|-4971
Dasheng||CN|2989|10690|Chongqing
Dayang||CN|3499|10607
Sangod||IN|2493|7629
Camas||US|4559|-12240
Tsz Ching Estate||HK|2235|11420
Kafr Zaytā|Kafr Zayta|SY|3537|3660
Elburg||NL|5245|584
Kherālu|Kheralu|IN|2389|7262
Várzea Alegre|Varzea Alegre|BR|-535|-4038|Ceará
El Ksiba||MA|3257|-602
Edegem||BE|5116|445
Swanley||GB|5140|17
Farakka||IN|2482|8790
Mulavukad||IN|1001|7626
Luchegorsk||RU|4644|13429
Fubang||CN|2290|9980
Sakaraha||MG|-2290|4453
Gohouo||CI|705|-744
Mangalvedha||IN|1751|7545
Quellón|Quellon|CL|-4312|-7362
Nova Alvorada do Sul||BR|-2147|-5438
Tongjiaxi||CN|2968|10644
Reigate||GB|5124|-21
Māniyūr|Maniyur|IN|1155|7565
Kantābānji|Kantabanji|IN|2047|8292
Kafr Lāhā|Kafr Laha|SY|3489|3650
Fort Walton Beach||US|3042|-8662
Linëvo|Linevo|RU|5446|8338
Alfter||DE|5073|702
Māmūnīyeh|Mamuniyeh|IR|3530|5050
Orbassano||IT|4501|754
Nerja||ES|3675|-387
Oliveira dos Brejinhos||BR|-1232|-4290
Fengjia||CN|2939|10878
Ucuma||AO|-1296|1506
San Justo||AR|-3079|-6059|Santa Fe
Mossaka||CG|-122|1680
Kizel||RU|5905|5765
Geneva||US|4189|-8831
Brent||US|3047|-8724
Sondershausen||DE|5137|1087
Las Matas de Farfán|Las Matas de Farfan|DO|1887|-7152
Intich’o|Intich'o|ET|1428|3915
Āyana|Ayana|ET|988|3662
Adebaye||ET|1420|3676
Damboya||ET|735|3795
Verdun||FR|4916|538
Goaso||GH|680|-252
Palmas de Monte Alto||BR|-1427|-4316
Santa María de Jesús|Santa Maria de Jesus|GT|1449|-9071
Chalthan||IN|2115|7296
San Miguel del Monte||AR|-3544|-5881
South Euclid||US|4152|-8152
Collingwood||CA|4448|-8022
Niakaramandougou||CI|866|-529
Dashu||CN|3121|10932
Ogura||JP|3646|13900
Gorongosa||MZ|-1868|3407
Kırkağaç|Kirkagac|TR|3911|2767
Tāzah Khūrmātū|Tazah Khurmatu|IQ|3530|4433
Santa María Atzompa|Santa Maria Atzompa|MX|1710|-9678
Kutná Hora|Kutna Hora|CZ|4995|1527
Aghajari||IR|3070|4983
Jainagar||IN|2659|8614
Ubiaja||NG|666|638
Torrelodones||ES|4058|-393
Gajowice||PL|5110|1700
Çaycuma|Caycuma|TR|4143|3208
Kopawor||IN|3453|7426
Zemoura||DZ|3572|76
Conceição de Macabu|Conceicao de Macabu|BR|-2209|-4187
Vredendal||ZA|-3167|1850
Huamachuco||PE|-780|-7807
Camabatela||AO|-819|1537
Lake Sebu||PH|622|12471
Tenango de Arista||MX|1910|-9959
Sakri||IN|2099|7431
Brushy Creek||US|3051|-9774
Dattāpur|Dattapur|IN|2078|7814
Laguna de Duero||ES|4158|-472
Bakal||RU|5494|5881
Świebodzin|Swiebodzin|PL|5225|1553
Środa Wielkopolska|Sroda Wielkopolska|PL|5223|1728
Rottingdean||GB|5081|-6
Umarsera||IN|2037|7812
Napāsar|Napasar|IN|2796|7356
Dagana||SN|1648|-1560
Shendurjana||IN|2152|7828
Pātūr|Patur|IN|2046|7694
Westchase||US|2806|-8261
Sugar Hill||US|3411|-8403
Kebonarun||ID|-770|11056
Beroun||CZ|4996|1407
Ōyama|Oyama|JP|3460|13822|Shizuoka
Shibetsu||JP|4366|14513|Hokkaido
Kamienna Góra|Kamienna Gora|PL|5078|1603
Cazin||BA|4497|1594
Vélizy-Villacoublay|Velizy-Villacoublay|FR|4878|219
Baléyara|Baleyara|NE|1378|295
Musan-ŭp|Musan-up|KP|4223|12921
Chiconcuac||MX|1956|-9890
Digboi||IN|2739|9562
Hulbuk||TJ|3781|6965
Farkhor||TJ|3749|6940
Carcaixent||ES|3912|-45
Bostānābād|Bostanabad|IR|3785|4684
Amersham||GB|5167|-62
Mooi River||ZA|-2921|2999
Phumĭ Tnaôt|Phumi Tnaot|KH|1295|10457
Chillicothe||US|3933|-8298
Zabré|Zabre|BF|1118|-63
Herval dOeste||BR|-2719|-5149
Jirapur||IN|2402|7638
Paraguaçu|Paraguacu|BR|-2155|-4574
Aoulef||DZ|2697|108
Kalleribhāgam|Kalleribhagam|IN|905|7656
Saint-Lô|Saint-Lo|FR|4912|-109
Balbriggan||IE|5361|-618
Muthupet||IN|1040|7949
Ban Nong Wua So||TH|1727|10322
Monor||HU|4735|1945
Łęczna|Leczna|PL|5130|2288
Guapiaçu|Guapiacu|BR|-2080|-4922
Bhaun||PK|3286|7276
Yaloké|Yaloke|CF|532|1710
Tauramena||CO|502|-7275
Tuxpan||MX|2194|-10530|Nayarit
Pampierstad||ZA|-2778|2469
Dum Duma||IN|2757|9556
South Lake Tahoe||US|3893|-11998
Tīrān|Tiran|IR|3270|5115
Letňany|Letnany|CZ|5013|1452
Sombrerete||MX|2363|-10364
Feraoun||DZ|3656|485
Mīlē|Mile|ET|1142|4076
Tepecik||TR|4103|2855
West Carson||US|3382|-11829
Paramirim||BR|-1344|-4224
Poggibonsi||IT|4347|1115
Mogán|Mogan|ES|2788|-1573
Căuşeni|Causeni|MD|4664|2941
Crowborough||GB|5106|16
Otukpa||NG|710|766
Khadyzhensk||RU|4443|3954
Massapequa||US|4068|-7347
Al Jazeera Aba||SD|1332|3261
Ferūnābād|Ferunabad|IR|3552|5162
Aquidabã|Aquidaba|BR|-1028|-3702
Pāmpur|Pampur|IN|3402|7492
Bougado||PT|4134|-855
El Mansouria||MA|3375|-730
Canton||US|4216|-7114|Massachusetts
Karak City||JO|3116|3576
Gembloux||BE|5056|470
Munderi||IN|1193|7545
Maamba||ZM|-1737|2715
Ḩājjīābād|Hajjiabad|IR|2836|5442|Fars
Roselle||US|4065|-7426|New Jersey
Lincoln||US|4192|-7144|Rhode Island
Lumberton||US|3462|-7901
Sūrajgarh|Surajgarh|IN|2831|7573
Kağızman|Kagizman|TR|4016|4313
Jinlong||CN|2951|10606
Lindlar||DE|5102|738
Kadayal||IN|841|7727
Carbonia||IT|3916|852
Mwanhuzi||TZ|-353|3432
Mungo||AO|-1183|1624
San Pablo||CR|1000|-8410
Achères|Acheres|FR|4896|207
Porac||PH|1507|12054
Petatlán|Petatlan|MX|1754|-10127
Tsukumiura||JP|3308|13187
Uruçuí|Urucui|BR|-723|-4456
Lusaka West||ZM|-1532|2811
Porto Torres||IT|4083|841
Legnago||IT|4519|1130
El Salto||MX|2052|-10318|Jalisco
Yasothon||TH|1579|10415
Karben||DE|5023|877
Hadley Wood||GB|5167|-17
Oguta||NG|571|681
Núcleo Bandeirante|Nucleo Bandeirante|BR|-1587|-4797
São Miguel do Guaporé|Sao Miguel do Guapore|BR|-1169|-6271
Yamaranguila||HN|1428|-8824
Kundli||IN|2887|7712
Bālāchor|Balachor|IN|3106|7630
Bad Pyrmont||DE|5199|925
Miandrivazo||MG|-1953|4546
Pushkar||IN|2649|7455
Wieluń|Wielun|PL|5122|1857
Beni Khiar||TN|3647|1078
Tsetserleg||MN|4748|10145
Honglu||CN|2935|10573
Timbiquí|Timbiqui|CO|277|-7767
Toviklin||BJ|689|184
Taylors||US|3492|-8230
Rixensart||BE|5071|453
Luckenwalde||DE|5209|1317
Bela Vista||BR|-2211|-5653
As Sibā‘īyah|As Siba'iyah|EG|2519|3268
Guben||DE|5195|1471
Anagé|Anage|BR|-1461|-4114
Doda||IN|3315|7555
Diễn Thành|Dien Thanh|VN|1898|10560
Donaueschingen||DE|4796|850
Karanpur||IN|2984|7346
Ashburton||NZ|-4390|17173
Yucca Valley||US|3411|-11643
G‘azalkent|G'azalkent|UZ|4156|6977
Macarani||BR|-1557|-4042
Gorbitz||DE|5105|1366
Chapala||MX|2029|-10319
Shahrak-e ‘Alā’īn|Shahrak-e 'Ala'in|IR|3558|5146
Trat||TH|1224|10252
Kilkenny||IE|5265|-725
Boraure||VE|1025|-6877
Xanten||DE|5166|645
Westford||US|4258|-7144
Maracaçumé|Maracacume|BR|-204|-4596
Zacatepec de Hidalgo||MX|1865|-9919
Chemini||DZ|3660|462
Navalcarnero||ES|4029|-401
Ibirubá|Ibiruba|BR|-2863|-5309
Lunéville|Luneville|FR|4859|649
Samthar||IN|2584|7891
Clarines||VE|994|-6517
Meiningen||DE|5057|1042
Banat||IN|2946|7735
Fronan||CI|821|-513
Dhekiajuli||IN|2670|9248
Biéby|Bieby|CI|608|-364
Xinshi||CN|2996|10710|Chongqing
Guayama||PR|1798|-6611
Loja||ES|3717|-415
Damboa||NG|1116|1276
Māndalgarh|Mandalgarh|IN|2519|7507
Edgewater||US|2899|-8090
Polkowice||PL|5150|1607
Eckernförde|Eckernfoerde|DE|5447|984
Deuil-la-Barre||FR|4898|233
Cuenca||PH|1390|12105
Planadas||CO|320|-7565
Coronel Pringles||AR|-3799|-6135
Mount Barker||AU|-3507|13887
Opfikon||CH|4743|858
Yashiro||JP|3492|13497
Mhango||TZ|-328|3285
Allison Park||US|4056|-7996
Shawan||CN|3363|10456
Nāḩiyat al Fuhūd|Nahiyat al Fuhud|IQ|3097|4672
Barāra|Barara|IN|3021|7704
Kodamachō-kodamaminami|Kodamacho-kodamaminami|JP|3618|13913
El Jem||TN|3530|1072
Aglantziá|Aglantzia|CY|3515|3340
Medina del Campo||ES|4131|-491
La Celle-Saint-Cloud||FR|4885|215
Suai||TL|-931|12526
Baie-Comeau||CA|4922|-6815
Santa Rita||HN|1520|-8788
Bloomfield||US|4183|-7273|Connecticut
Bandar Baru Salak Tinggi||MY|281|10174
Bay Point||US|3803|-12196
Sahline||TN|3575|1071
Portsmouth||US|4308|-7076|New Hampshire
Dillingen||DE|4936|673
Wexford||IE|5233|-646
Ladário|Ladario|BR|-1900|-5760
Pedro Canário|Pedro Canario|BR|-1803|-4015
Annecy-le-Vieux||FR|4592|614
Selydove||UA|4815|3730
Kilwa Masoko||TZ|-893|3951
Boca da Mata||BR|-964|-3622
Takaba||KE|336|4022
Sedalia||US|3870|-9323
Namrole||ID|-385|12673
Mari||BR|-706|-3532
Naples||US|2614|-8180
Sceaux||FR|4878|229
Jiangnan||CN|2979|10704
Nyamata||RW|-220|3014
Überlingen|Uberlingen|DE|4777|917
Hlanganani||ZA|-2496|3117
Wilnsdorf||DE|5082|810
Bastos||BR|-2192|-5073
Aarau||CH|4739|804
Tammampatti||IN|1144|7849
Chamba||IN|3256|7613
Bozova||TR|3736|3853
Tanki Leendert||AW|1254|-7002
Punākha|Punakha|BT|2759|8988
Huskvarna||SE|5779|1430
Havza||TR|4097|3566
Juma Shahri||UZ|3972|6666
Parelhas||BR|-669|-3666
Renxian||CN|3066|10768
Patterson||US|3747|-12113
Boquira||BR|-1282|-4273
Greenfield||US|3979|-8577|Indiana
Alta Floresta d'Oeste||BR|-1197|-6195
Livadeiá|Livadeia|GR|3844|2288
Waynesboro||US|3807|-7889
Riacho das Almas||BR|-813|-3586
Kowŏn-ŭp|Kowon-up|KP|3944|12724
Oostkamp||BE|5115|323
Jebba||NG|912|482
Mahādula|Mahadula|IN|2125|7908
Kampung Teluk Kumbar||MY|529|10025
Ad Darbāsīyah|Ad Darbasiyah|SY|3707|4065
Hoogezand||NL|5316|676
H Street NE||US|3890|-7700
Ruhango||RW|-222|2979
Chaksawari||PK|3326|7379
Bedford||CA|4473|-6367
Lannion||FR|4873|-346
Waren||DE|5352|1268
Cerqueira César|Cerqueira Cesar|BR|-2304|-4917
Richmond||GB|5146|-31
Shimanovsk||RU|5200|12768
Fort St. John||CA|5625|-12085
Kotli Loharan||PK|3259|7449
Katesh||TZ|-452|3538
Albertville||US|3427|-8621
General Juan Madariaga||AR|-3700|-5714
Loncoche||CL|-3937|-7263
Cardito||IT|4095|1430
Bānsdīh|Bansdih|IN|2588|8422
Rolante||BR|-2965|-5058
Srisailam Project RFC Township||IN|1607|7887
Masatepe||NI|1191|-8614
Belén de Umbría|Belen de Umbria|CO|520|-7587
Cikcilli||TR|3655|3203
Shahpur Chakar||PK|2615|6865
Aguilares||SV|1396|-8919
Cordeiro||BR|-2203|-4236
Bogandé|Bogande|BF|1298|-15
Nhamundá|Nhamunda|BR|-219|-5671
Glauchau||DE|5082|1254
Pukekohe East||NZ|-3720|17495
Stoneham||US|4248|-7110
Tambaú|Tambau|BR|-2170|-4727
Bacheli||IN|1868|8127
Ahfir||MA|3495|-210
Rimavská Sobota|Rimavska Sobota|SK|4838|2002
Icapuí|Icapui|BR|-471|-3736
Madre de Deus||BR|-1274|-3862
Moularès|Moulares|TN|3449|827
Āsika|Asika|IN|1961|8466
Berestyn||UA|4938|3544
Shangchong||CN|2625|10866
Stadtallendorf||DE|5082|901
Basking Ridge||US|4071|-7455
Perrysburg||US|4156|-8363
Azambuja||PT|3907|-887
São João do Piauí|Sao Joao do Piaui|BR|-836|-4225
Erie||US|4005|-10505|Colorado
Pilar de la Horadada||ES|3787|-79
Baoluan||CN|2976|10768
Guruvāyūr|Guruvayur|IN|1059|7604
Matupá|Matupa|BR|-1017|-5493
Denain||FR|5033|339
Marang||MY|521|10321
Atoyac de Álvarez|Atoyac de Alvarez|MX|1721|-10043
Liuping||CN|3489|10572
Allauch||FR|4334|548
Speke||GB|5334|-284
Garston||GB|5333|-290
Michle||CZ|5005|1446
Shimoda||JP|3468|13894|Shizuoka
Bayi||CN|2966|9436
Indabaguna||ET|1395|3818
Kovylkino||RU|5404|4392
Klamath Falls||US|4222|-12178
Clinton||US|4114|-11205|Utah
Akaike||JP|3369|13077
Concarneau||FR|4788|-392
Otradnoye||RU|5978|3082
Zabrat||AZ|4048|4994
Eysines||FR|4488|-65
Lālru|Lalru|IN|3049|7680
Halle||DE|5206|836
Bansalan||PH|679|12521
Green Valley||US|3185|-11099
Inopacan||PH|1050|12474
Kitzingen||DE|4974|1015
La Jagua de Ibirico||CO|956|-7333
Aţ Ţaraf|At Taraf|SA|2536|4973
Eldama Ravine||KE|5|3573
Orós|Oros|BR|-624|-3891
Perdões|Perdoes|BR|-2109|-4509
Paxtakor Shahri||UZ|4031|6796
Siilinjärvi|Siilinjaervi|FI|6308|2767
Evans||US|4038|-10469|Colorado
Mandan||US|4683|-10089
Armilla||ES|3714|-363
Rawicz||PL|5161|1686
Ibicaraí|Ibicarai|BR|-1486|-3959
Demirci||TR|3905|2866
Winchester||US|4245|-7114|Massachusetts
Habhab||IQ|3378|4451
Igreja Nova||BR|-1013|-3666
Fortín de las Flores|Fortin de las Flores|MX|1891|-9700
Bilohorodka||UA|5039|3023
Okemos||US|4272|-8443
Judian||CN|2731|9965
Penja||CM|464|968
Chotila||IN|2242|7120
Croix||FR|5068|315
Vāsudevanallūr|Vasudevanallur|IN|924|7741
Auerbach||DE|5051|1240
Forbach||FR|4919|689
Schortens||DE|5354|795
Arnold||US|3843|-9038|Missouri
Kuju||IN|2373|8551
Wittmund||DE|5358|778
Cabra||ES|3747|-444
Péfki|Pefki|GR|3806|2379
Hafshejān|Hafshejan|IR|3223|5079
Galūgāh|Galugah|IR|3673|5381
Manosque||FR|4383|579
East Moline||US|4150|-9044
Hebburn||GB|5497|-152
Darton||GB|5359|-153
Brummen||NL|5209|616
Padmanābhapuram|Padmanabhapuram|IN|824|7733
Kiwira||TZ|-917|3354
Owen Sound||CA|4457|-8094
Mandāwar|Mandawar|IN|2949|7813
Zhangaqorghan||KZ|4391|6725
West Pensacola||US|3043|-8728
Paippad||IN|942|7658
Kinston||US|3526|-7758
Lichtenfels||DE|5015|1106
Mahgawān|Mahgawan|IN|2649|7862
Kondasamudram||IN|1295|7888
Dagadji||CI|513|-681
Bad Kissingen||DE|5020|1008
Terrier Rouge||HT|1964|-7195
Valongo||PT|4119|-850
Bedi||IN|2250|7004
Çine|Cine|TR|3761|2806
Guocun||CN|3057|10817
Isla Cristina||ES|3720|-732
Tiom||ID|-392|13845
Tekāri|Tekari|IN|2494|8484
Dindori||IN|2294|8108
Sugita||JP|3538|13962
Shelbyville||US|3548|-8646|Tennessee
Cártama|Cartama|ES|3671|-463
Channagiri||IN|1402|7593
Armidale||AU|-3050|15167
Nakhon Nayok||TH|1420|10121
Kuzhithurai||IN|832|7719
Ban Laongam||LA|1547|10617
Balwyn North||AU|-3779|14509
Assab||ER|1301|4274
Sīrē|Sire|ET|832|3948
Dibate||ET|1065|3622
Kiziba||UG|51|3235
Bequimão|Bequimao|BR|-245|-4478
Várpalota|Varpalota|HU|4720|1814
Seligenstadt||DE|5004|897
Assomada||CV|1510|-2368
Marquette||US|4654|-8740
Kodamthuruth||IN|980|7630
Telsiai||LT|5598|2225
Hongzhou||CN|2613|10941
Ghātanji|Ghatanji|IN|2014|7831
El Bolsón|El Bolson|AR|-4196|-7153
Ōmamachō-ōmama|Omamacho-omama|JP|3643|13928
Sonthofen||DE|4752|1028
Fairfield Heights||US|3983|-8638
Bensekrane||DZ|3507|-122
Biddeford||US|4349|-7045
Buritirama||BR|-1071|-4363
Workington||GB|5464|-354
Haidong Zhen||CN|2571|10026
Maro||TD|922|1771
Qiaotou||CN|3311|10481|Gansu
Naduvattam||IN|1088|7600
Lugo||IT|4442|1191
Gryfino||PL|5325|1449
Golden Valley||US|4501|-9335
Bananeiras||BR|-675|-3563
Illescas||ES|4012|-385
Náchod|Nachod|CZ|5042|1616
Canyon Lake||US|2988|-9826
Saint-Mandé|Saint-Mande|FR|4884|242
Conda||AO|-1111|1434
Capunda||AO|-1113|1447
Chhāta|Chhata|IN|2772|7751
Conda||US|4273|-11153
‘Ar‘ara BaNegev|'Ar'ara BaNegev|IL|3116|3502
Ghayl Bā Wazīr|Ghayl Ba Wazir|YE|1478|4937
Chã Grande|Cha Grande|BR|-824|-3546
Taperoá|Taperoa|BR|-1354|-3910
Verena||ZA|-2548|2903
Siqueira Campos||BR|-2369|-4983
Patzicía|Patzicia|GT|1463|-9093
Oxford||US|3361|-8583|Alabama
Arzignano||IT|4552|1133
Galébré|Galebre|CI|601|-629
Kopřivnice|Koprivnice|CZ|4960|1814
Groß-Umstadt|Gross-Umstadt|DE|4987|893
Traunreut||DE|4796|1259
Santo Antônio do Içá|Santo Antonio do Ica|BR|-310|-6794
Muara Bungo||ID|-149|10211
Birkerød|Birkerod|DK|5585|1243
Amposta||ES|4071|58
Lenger||KZ|4218|6989
Jose Pañganiban|Jose Panganiban|PH|1429|12269
Krzyki-Partynice||PL|5106|1700
South Milwaukee||US|4291|-8786
Horley||GB|5117|-16
Ebara||JP|3561|13970
San Ignacio||BZ|1716|-8907
Marina||US|3668|-12180
Vilar||PT|4063|-863
Cowes||GB|5076|-130
Mukilteo||US|4794|-12230
Dupax del Sur||PH|1628|12109
Barnes||GB|5147|-25
Bobonong||BW|-2197|2844
Santa Cruz de Mora||VE|840|-7164
Cassano Magnago||IT|4567|883
Rancho San Diego||US|3275|-11694
Iriona||HN|1597|-8509
Löbtau|Loebtau|DE|5104|1369
Sampués|Sampues|CO|918|-7538
Pirkkala||FI|6146|2363
Taurage||LT|5525|2229
Merefa||UA|4982|3606
Sanaur||IN|3030|7646
Békés|Bekes|HU|4677|2113
Sheksna||RU|5921|3851
Charleston||US|3950|-8818|Illinois
Abdulino||RU|5369|5366
Yarovoye||RU|5293|7858
São José da Laje|Sao Jose da Laje|BR|-901|-3606
Vrede||ZA|-2743|2917
Eschwege||DE|5118|1005
Dippa Kunda||GM|1344|-1669
Bidbid||OM|2341|5813
Bedford||US|4295|-7152|New Hampshire
Moussadougou||CI|615|-569
Qitang||CN|2978|10629
Kuang||MY|326|10155
Shāzand|Shazand|IR|3393|4941
Terek||RU|4348|4414
Eppingen||DE|4914|891
Caia||MZ|-1782|3534
Chhor||PK|2551|6978
Västervik|Vaestervik|SE|5776|1664
Itapoá|Itapoa|BR|-2612|-4862|Santa Catarina
Reethapuram||IN|818|7725
Teofilândia|Teofilandia|BR|-1148|-3900
Uxbridge||CA|4410|-7912
Romita||MX|2087|-10152
Pleasant Plains||US|3893|-7702
Jimaguayú|Jimaguayu|CU|2124|-7783
Kottappally||IN|1161|7566
Caparica||PT|3866|-920
Tinja||TN|3716|976
Hacılar|Hacilar|TR|3864|3545
Volnovakha||UA|4760|3749
Crisópolis|Crisopolis|BR|-1151|-3815
Follonica||IT|4293|1076
Troyan||BG|4289|2472
Qingping||CN|2998|10652
Areeiro||PT|3874|-914
Oýrat|Oyrat|TM|4195|5991
Cauto Cristo||CU|2056|-7647
Palma del Río|Palma del Rio|ES|3770|-528
Serchhīp|Serchhip|IN|2329|9285
Montmorency||FR|4899|234
Tanushimarumachi-toyoki||JP|3335|13068
Carrboro||US|3591|-7908
Dukinfield||GB|5347|-209
Crest Hill||US|4155|-8810
Pudupattanam||IN|1251|8015
Saint Andrews||US|3404|-8110
Hino||JP|3500|13625|Shiga
Oegstgeest||NL|5218|447
San José de Ocoa|San Jose de Ocoa|DO|1855|-7051
San Nicola la Strada||IT|4105|1433
Dalat||MY|267|11208
Oued el Alleug||DZ|3656|279
Telhāra|Telhara|IN|2103|7684
Arouca||PT|4093|-824
Thiene||IT|4571|1148
Garko||NG|1018|1116
Gardanne||FR|4345|547
Altinho||BR|-849|-3606
Lephalale||ZA|-2367|2774
Olho d'Água das Flores|Olho d'Agua das Flores|BR|-954|-3729
Furano||JP|4335|14238
Oghi||PK|3450|7301
Mokwa||NG|929|505
Paiján|Paijan|PE|-773|-7930
Narkher||IN|2147|7853
Działdowo|Dzialdowo|PL|5324|2017
Zerbst||DE|5197|1209
Les Lilas||FR|4888|242
Dronfield||GB|5330|-148
Sasmuan||PH|1494|12062
Jandaia do Sul||BR|-2360|-5164
Lebedinovka||KG|4288|7468
Zelenchukskaya||RU|4385|4159
Hoeyang||KP|3871|12760
Ashland||US|3848|-8264|Kentucky
Ajnāla|Ajnala|IN|3184|7476
Al-Fashaqah||SD|1440|3587
Kuyera||ET|730|3865
Puente de Ixtla||MX|1861|-9932
Ripley||GB|5303|-140
Zemst||BE|5098|446
Alto Alegre||BR|290|-6150
Francavilla al Mare||IT|4242|1428
Isaka||TZ|-390|3293
São Domingos do Araguaia|Sao Domingos do Araguaia|BR|-554|-4873
Hays||US|3888|-9933
Hlohlolwane||ZA|-2892|2757
Molave||PH|808|12349
ʻEwa Beach-Iroquois Point|'Ewa Beach-Iroquois Point|US|2132|-15799
Santa Bárbara do Pará|Santa Barbara do Para|BR|-122|-4829
Anthiyur||IN|1158|7759
Sulmona||IT|4205|1393
Fleury-les-Aubrais||FR|4793|192
Bisālgarh|Bisalgarh|IN|2368|9128
São Marcos|Sao Marcos|BR|-2897|-5107
Dhulagari||IN|2258|8817
Kuseifa||IL|3125|3509
San Pedro Totoltepec||MX|1931|-9957
Ḩalḩūl|Halhul|PS|3158|3510
Mililani Mauka||US|2148|-15799
Cassino||IT|4149|1383
Xoxocotla||MX|1869|-9925
Dammarie-les-Lys||FR|4852|265
Kafr Qari‘|Kafr Qari'|IL|3251|3505
Porto Real||BR|-2242|-4429
Klotzsche||DE|5111|1377
Samtredia||GE|4215|4234
Goodlands||MU|-2004|5765
Kremenets||UA|5010|2573
Las Torres de Cotillas||ES|3803|-124
Ha Tsuen||HK|2245|11399
Talala||IN|2105|7053
Suvorov||RU|5412|3650
Ferguson||US|3874|-9031
Hansestadt Salzwedel||DE|5285|1115
Phayao||TH|1919|9988
Grivegnée|Grivegnee|BE|5062|561
Jauja||PE|-1178|-7550
Caxambu||BR|-2198|-4493
Omagh||GB|5460|-730
Bayaguana||DO|1875|-6964
Būndu|Bundu|IN|2316|8559
Conway||US|3384|-7905|South Carolina
Muxaluando||AO|-812|1429
Püttlingen|Puettlingen|DE|4929|689
March||GB|5255|9
Lino Lakes||US|4516|-9309
Zhuantang||CN|2890|10667
West Lake Stevens||US|4799|-12210
Itapecerica||BR|-2047|-4513
Paka||MY|464|10344
Itambacuri||BR|-1803|-4168
Aichach||DE|4846|1113
Novy Oskol||RU|5076|3786
Gazojak||TM|4119|6140
Teliamura||IN|2384|9163
New Hope||US|4504|-9339
Mirador||BR|-637|-4436
Devgadh Bāriya|Devgadh Bariya|IN|2271|7391
Shin’ichi|Shin'ichi|JP|3456|13327
Gikongoro||RW|-246|2957
Caohui||CN|3040|10747
Stowmarket||GB|5219|100
Hendrik-Ido-Ambacht||NL|5184|464
Patharia||IN|2390|7919
Yachiyo||JP|3618|13989|Ibaraki
Patnāgarh|Patnagarh|IN|2071|8313
Kiraoli||IN|2714|7779
Palm River-Clair Mel||US|2792|-8238
Glencoe||ZA|-2818|3015
Trussville||US|3362|-8661
Tabursuq||TN|3646|925
Klaukkala||FI|6038|2475
Belas||PT|3878|-926
Az Zuwaytīnah|Az Zuwaytinah|LY|3095|2012
Jēkabpils|Jekabpils|LV|5650|2586
Alagoa Nova||BR|-707|-3576
Bhānpura|Bhanpura|IN|2451|7575
Perinjanam||IN|1031|7615
l'Alfàs del Pi|l'Alfas del Pi|ES|3858|-10
Shuren||CN|2999|10774
Esquías|Esquias|HN|1474|-8737
Xinyingpan||CN|2717|10092
Vaterstetten||DE|4811|1177
Shigu||CN|2687|9996
Al Brouj||MA|3250|-719
Anklav||IN|2238|7300
Clevedon||GB|5144|-286
Maesteg||GB|5161|-366
Ribeirão da Ilha|Ribeirao da Ilha|BR|-2770|-4853
Freguesia do Ribeirao da Ilha||BR|-2772|-4856
Anju||CN|2999|10603
Sanjianzai||CN|2273|11378
Taïbet|Taibet|DZ|3309|639
La Felguera||ES|4331|-569
Guiseley||GB|5388|-171
Abrama||IN|2086|7291
Mahdishahr||IR|3571|5335
Vakarai||LK|813|8143
Soanindrariny||MG|-1990|4723
Sitampiky||MG|-1667|4610
Ampasimanolotra||MG|-1882|4907
Laventille||TT|1065|-6150
Usangi||TZ|-370|3767
Usa River||TZ|-337|3685
Hedaru||TZ|-450|3790
Nachingwea||TZ|-1037|3876
Bagulā|Bagula|IN|2334|8864
Holzminden||DE|5183|945
Ţorqabeh|Torqabeh|IR|3631|5937
Corinth||US|3315|-9706
Sabunçu|Sabuncu|AZ|4044|4995
Versmold||DE|5204|815
Solin||HR|4354|1649
Burunday||KZ|4336|7685
Varennes||CA|4568|-7343
Dinguiraye||GN|1129|-1071
Swellendam||ZA|-3402|2044
Zaouiet Sousse||TN|3579|1063
Mountlake Terrace||US|4779|-12231
Cassilândia|Cassilandia|BR|-1911|-5173
Laranjeiro||PT|3866|-915|Setúbal
Chester||US|3736|-7744|Virginia
Aytos||BG|4270|2725
São Simão|Sao Simao|BR|-1899|-5054
Mindouli||CG|310|1851
Nixa||US|3704|-9329
Gunnaur||IN|2824|7844
East Ridge||US|3501|-8525
Ji’an|Ji'an|CN|2916|10575|Chongqing
Bordon||GB|5111|-86
Çermik|Cermik|TR|3814|3944
Santa Vitória|Santa Vitoria|BR|-1884|-5012
Germersheim||DE|4921|837
Makakilo-Makaīwa Hills-Kunia|Makakilo-Makaiwa Hills-Kunia|US|2137|-15807
Mäntsälä|Maentsaelae|FI|6063|2532
Dugulubgey||RU|4366|4354
Chaudfontaine||BE|5058|563
Pālakkodu|Palakkodu|IN|1231|7807
Gaya||NG|1186|900
Caracaraí|Caracarai|BR|182|-6113
Caterham||GB|5128|-8
Sindi||IN|2074|7859
Carmo do Rio Claro||BR|-2097|-4612
Harstad||NO|6880|1654
Santa Bárbara|Santa Barbara|BR|-1196|-3898|Bahia
Butiá|Butia|BR|-3012|-5196
Tadmaït|Tadmait|DZ|3674|390
Chelora||IN|1189|7544
Rajpur||IN|2194|7514
Shama Junction||GH|502|-166
Nāravārikuppam|Naravarikuppam|IN|1319|8018
Nova Xavantina||BR|-1466|-5236
Langue||HN|1362|-8765
Guidonia||IT|4199|1272
Koungneul Sossé|Koungneul Sosse|SN|1397|-1482
Geertruidenberg||NL|5170|486
Shonai||JP|3885|13990
Marthandam||IN|831|7722
Basotu||TZ|-437|3508
Puerto Carreño|Puerto Carreno|CO|619|-6748
Goa||PH|1370|12349
Kataragama||LK|641|8133
Roissy-en-Brie||FR|4879|265
Tornio||FI|6585|2415
Tambuwal||NG|1241|465
Valença do Piauí|Valenca do Piaui|BR|-641|-4175
Renens||CH|4654|659
Brandýs nad Labem-Stará Boleslav|Brandys nad Labem-Stara Boleslav|CZ|5019|1466
Vinnamāla|Vinnamala|IN|1391|7991
El Grullo||MX|1981|-10422
Sarauli||IN|2849|7909
Acajete||MX|1911|-9795
Adampur||IN|3143|7571|Punjab
Urussanga||BR|-2852|-4932
Pad Idan||PK|2677|6830
Plainview||US|3418|-10171|Texas
Badnāwar|Badnawar|IN|2302|7523
Baena||ES|3762|-432
Bekily||MG|-2422|4532
Grayslake||US|4234|-8804
Agoura Hills||US|3414|-11877
Canacassala||AO|-816|1412
Berëzovka|Berezovka|RU|5604|9313
Hola||KE|-148|4003
Narangba||AU|-2720|15296
Botevgrad||BG|4291|2379
Shōwa|Showa|JP|3563|13854
Dailekh||NP|2884|8171
Banga||IN|3119|7599
Heli Mandi||IN|2834|7676
Kurchaloy||RU|4320|4609
Lumamē|Lumame|ET|1025|3793
Chelenko||ET|940|4156
Ādīs ‘Alem|Adis 'Alem|ET|903|3840
Contamana||PE|-733|-7502
Ntungamo||UG|-88|3026|Western Region
Prenzlau||DE|5332|1386
Chincholi||IN|1747|7742
Khomām|Khomam|IR|3739|4966
Hsipaw||MM|2262|9730
Kot Ghulam Muhammad||PK|3233|7455
Acton||US|4249|-7143
Linda-a-Velha||PT|3871|-924
Dietikon||CH|4740|840
Echigawa||JP|3517|13620
Sanford||US|4344|-7077|Maine
Silver Firs||US|4787|-12216
Monte Santo de Minas||BR|-2119|-4698
Alaplı|Alapli|TR|4118|3139
Imouzzer Kandar||MA|3373|-501
Ayamonte||ES|3721|-741
Saint-Genis-Laval||FR|4570|479
Hauppauge||US|4083|-7320
Kīhei|Kihei|US|2076|-15645
Whyalla||AU|-3303|13756
New Jeshwang||GM|1345|-1666
South El Monte||US|3405|-11805
Senanga||ZM|-1612|2327
Hungund||IN|1606|7606
Arvin||US|3521|-11883
Thaikkattussery||IN|977|7634
Bangawan||IN|2319|8213
San Rafael||MX|1921|-9876
Khot'kovo||RU|5626|3800
Catarina||BR|-613|-3988
Saint-Louis||FR|4759|756
Johnston||US|4167|-9370|Iowa
Kapasan||IN|2489|7432
Hongbao||CN|3475|10606
Cognac||FR|4570|-33
Gardner||US|3881|-9493|Kansas
Vila-seca||ES|4111|115
Lathrop||US|3782|-12128
Minas||CU|2149|-7761
Altena||DE|5129|767
Ashland||US|4219|-12271|Oregon
Valkeakoski||FI|6126|2403
Sidney||US|4028|-8416
Birmingham||US|4255|-8321|Michigan
Sālamedu|Salamedu|IN|1191|7949
Sömmerda|Soemmerda|DE|5116|1112
Alfafar||ES|3942|-38
Yongning||CN|2783|10067|Yunnan
Unterhaching||DE|4807|1162
Oraiókastro|Oraiokastro|GR|4073|2292
Wallington||GB|5136|-15
Barpāli|Barpali|IN|2119|8359
Kisai||JP|3610|13958
Moniquirá|Moniquira|CO|588|-7357
Tai Wo Hau||HK|2237|11412
Priyutovo||RU|5390|5393
Tor Lupara||IT|4200|1262
Husum||DE|5449|905
Gormi||IN|2660|7851
Sweetwater||US|2576|-8037
Sahoua||CI|506|-626
Bandariba||CW|1209|-6883
Begūn|Begun|IN|2498|7500
Flores||BR|-787|-3797
Lajinha||BR|-2015|-4162
Dūrā|Dura|PS|3151|3503
Douar Toulal||MA|3388|-560
Lawngtlai||IN|2253|9290
Milwaukie||US|4545|-12264
Jiangkou||CN|2924|10788|Chongqing
Nandri||IN|2631|7310
Kamiichi||JP|3670|13737
Dhing||IN|2647|9247
Conselheiro Pena||BR|-1917|-4147
Saint-Michel-sur-Orge||FR|4863|231
Bū’īn Zahrā|Bu'in Zahra|IR|3577|5006
Maai Mahiu||KE|-99|3659
Mai||KE|-98|3659
Pájara|Pajara|ES|2835|-1411
Vadakarai Kīl Pidāgai|Vadakarai Kil Pidagai|IN|904|7727
Obanazawa||JP|3860|14040
Novomichurinsk||RU|5404|3975
Kriva Palanka||MK|4220|2233
Saclepea||LR|696|-884
East Millcreek||US|4070|-11181
Maracena||ES|3721|-363
Montecchio Maggiore-Alte Ceccato||IT|4550|1141
Grand Island||US|4303|-7896|New York
Goole||GB|5370|-88
Nandaime||NI|1176|-8605
Kumakura||JP|3715|14017
Yanagawamachi-saiwaichō|Yanagawamachi-saiwaicho|JP|3785|14060
Clement Town||IN|3026|7801
Union City||US|3359|-8454|Georgia
Woodlawn||US|3873|-7712|Virginia
Sandhurst||GB|5135|-79
Gazakh||AZ|4109|4537
Conceição da Feira|Conceicao da Feira|BR|-1251|-3900
Edosaki||JP|3595|14032
Šuto Orizare|Suto Orizare|MK|4204|2142
Mayuge||UG|46|3348
Malaba||UG|64|3426
Zaghouan||TN|3640|1014
Dargeçit|Dargecit|TR|3755|4172
Nijlen||BE|5116|467
Camaguán|Camaguan|VE|811|-6761
Clarence-Rockland||CA|4555|-7529
Piqua||US|4014|-8424
Falagueira||PT|3876|-923
Engelskirchen||DE|5099|741
Las Margaritas||MX|1631|-9198
Polonne||UA|5012|2751
Lomita||US|3379|-11832
Wanqiao Zhen||CN|2579|10012
Byblos||LB|3412|3565
Nioro du Rip||SN|1375|-1580
Haßloch|Hassloch|DE|4936|826
San Juan de Aznalfarache||ES|3736|-604
Bothfeld||DE|5242|980
Halaç|Halac|TM|3807|6488
Cockeysville||US|3948|-7664
Carei||RO|4768|2247
Virú|Viru|PE|-842|-7875
Gustavsberg||SE|5933|1839
Hiddenhausen||DE|5217|862
Longjumeau||FR|4869|229
Gostyń|Gostyn|PL|5188|1701
Sonepur||IN|2083|8392|Odisha
Watté|Watte|CI|494|-678
La Unión|La Union|CO|597|-7536|Antioquia
Fergus||CA|4371|-8038
Easley||US|3483|-8260
Vilassar de Mar||ES|4151|239
Kaikalūr|Kaikalur|IN|1655|8121
Orăştie|Orastie|RO|4583|2320
Sortavala||RU|6171|3071
Leerdam||NL|5189|509
Bad Berleburg||DE|5105|839
Capulhuac de Mirafuentes||MX|1919|-9946
Akhnūr|Akhnur|IN|3290|7473
Końskie|Konskie|PL|5119|2041
Pleasantville||US|3939|-7452
Alībāg|Alibag|IN|1865|7288
Mino||JP|3553|13692
Dombóvár|Dombovar|HU|4638|1814
Kāpren|Kapren|IN|2541|7607
Gaofeng||CN|3022|10741|Chongqing
Liberal||US|3704|-10092
Shisui||JP|3572|14027
Villiers||ZA|-2703|2860
Bressuire||FR|4684|-49
Palisades Park||US|4085|-7400
Bandar-e Gaz||IR|3677|5395
Bétera|Betera|ES|3959|-46
Muthukulam||IN|922|7646
Jenks||US|3602|-9597
Partizánske|Partizanske|SK|4863|1838
Tortiya||CI|877|-569
Alīpur|Alipur|IN|2880|7713
Colleferro||IT|4173|1300
Simpsonville||US|3474|-8225
Latham||US|4275|-7376
Sant'Anastasia||IT|4087|1440
Darien||US|4108|-7347|Connecticut
Wülfrath|Wuelfrath|DE|5128|704
Heqing||CN|1953|10963
Pleasant Prairie||US|4255|-8793
Elektrogorsk||RU|5588|3879
Harwich||GB|5194|128
San Lucas Sacatepéquez|San Lucas Sacatepequez|GT|1461|-9066
Huaura||PE|-1107|-7760
Achampet||IN|1640|7864
Saparmyrat Türkmenbaşy|Saparmyrat Tuerkmenbasy|TM|4238|5881
Ghorabandha||IN|2277|8627
Katālem va Sādāt Shahr|Katalem va Sadat Shahr|IR|3689|5070
Irosin||PH|1270|12403
Ennigerloh||DE|5184|803
Naas||IE|5322|-667
Port Alberni||CA|4924|-12480
Aguadas||CO|561|-7546
Vrakuňa|Vrakuna|SK|4814|1721
Divino||BR|-2061|-4215
Ancón|Ancon|PA|896|-7955
Lĩnh Nam|Linh Nam|VN|2098|10589
Purranque||CL|-4091|-7316
Tchin Tabaradèn|Tchin Tabaraden|NE|1590|580
Koduvayur||IN|1069|7666
São João Batista|Sao Joao Batista|BR|-296|-4481|Maranhão
Coligny||ZA|-2633|2632
Retiro||CO|606|-7550
Suntu||ET|810|3695
NoMa||US|3890|-7701
Vauréal|Vaureal|FR|4903|203
Çubuklu|Cubuklu|TR|4110|2908
Campestre||BR|-2171|-4625
Lieto||FI|6051|2246
Allende||MX|2834|-10085|Coahuila
Palo del Colle||IT|4106|1670
Trofa||PT|4134|-856
Sāmalāpuram|Samalapuram|IN|1107|7720
Buftea||RO|4456|2595
Mountain Brook||US|3350|-8675
Chambersburg||US|3994|-7766
Adrian||US|4190|-8404
Villeta||CO|501|-7447
Rongo||KE|-76|3460
An Nāşirīyah|An Nasiriyah|LY|3263|1287
Touih||CI|526|-653
Chākia|Chakia|IN|2642|8505
Qaisumah||SA|2831|4613
Jining||IN|2822|9485
Shek O||HK|2223|11425
Chek Chue||HK|2222|11421
Namioka||JP|4071|14059
Makueni Boma||KE|-180|3762
Xonacatlán|Xonacatlan|MX|1940|-9953
Robīt|Robit|ET|1202|3963|Amhara
West Melbourne||US|2807|-8065
Lons-le-Saunier||FR|4668|556
Surovikino||RU|4861|4286
Wasaga Beach||CA|4452|-8002
Esquipulas||GT|1457|-8935
Cachoeirinha||BR|-849|-3623|Pernambuco
Jenzan||KR|3624|12830
Wuqiao||CN|3078|10846
Bozoum||CF|632|1638
Vyškov|Vyskov|CZ|4928|1700
Gevgelija||MK|4114|2250
Mödling|Moedling|AT|4809|1629
A Estrada||ES|4269|-849
Linstead||JM|1814|-7703
Aboisso Comoé|Aboisso Comoe|CI|574|-340
Edewecht||DE|5313|798
Qārah|Qarah|SY|3416|3674
Shanghe||CN|3016|10593
Ar Rayna||IL|3272|3532
Ploemeur||FR|4774|-343
Rotterdam||US|4279|-7397
Lagny-sur-Marne||FR|4887|272
Chesham||GB|5170|-60
Métouia|Metouia|TN|3396|1000
Lakeside||US|3286|-11692|California
Manlleu||ES|4200|228
Bhanjanagar||IN|1993|8458
Kalihi Valley||US|2136|-15784
Vadāli|Vadali|IN|2394|7304
Bethany||US|4556|-12283|Oregon
Paks||HU|4662|1886
Lake Worth Corridor||US|2662|-8010
Gerrards Cross||GB|5159|-56
Ndiyona||NA|-1804|2070
Heqian||CN|3141|10847
Winter Gardens||US|3283|-11693
Oyo||CG|-116|1597
Drăgăşani|Dragasani|RO|4465|2427
Carepa||CO|776|-7665
Balş|Bals|RO|4435|2410
Lockport||US|4317|-7869|New York
Tervuren||BE|5082|451
Lebanon||US|3944|-8420|Ohio
koppana Agrahara||IN|1286|7767
Wade Hampton||US|3490|-8233
Arroyo Seco||AR|-3315|-6051
Sedan||FR|4970|494
Madattukkulam||IN|1056|7737
Senago||IT|4558|913
Elele||NG|510|681
Lawa||PK|3270|7193
Maraú|Marau|BR|-1410|-3901|Bahia
Hockenheim||DE|4932|855
Gurmatkāl|Gurmatkal|IN|1687|7739
Manhumirim||BR|-2036|-4196
Murphy||US|3302|-9661
Fátima do Sul|Fatima do Sul|BR|-2237|-5451
Casanay||VE|1050|-6342
Sligo||IE|5427|-847
Ozorków|Ozorkow|PL|5196|1929
Coralville||US|4168|-9158
Tibagi||BR|-2451|-5041
Itupeva||BR|-2315|-4706
Governador Mangabeira||BR|-1260|-3904
Dhāriwāl|Dhariwal|IN|3196|7532
Stadtlohn||DE|5199|692
Geseke||DE|5164|851
Ensley||US|3052|-8727
Were Īlu|Were Ilu|ET|1059|3944
Jumunjin||KR|3789|12883
Ea Drăng|Ea Drang|VN|1320|10821
Heide||DE|5420|910
Frameries||BE|5041|390
Patuvilāyi|Patuvilayi|IN|1187|7552
Moreni||RO|4498|2564
Vranov nad Topľou|Vranov nad Toplou|SK|4889|2168
Stamford||GB|5265|-48
Talwandi Sābo|Talwandi Sabo|IN|2998|7508
Dayal Pur||IN|2872|7727
Casal di Principe||IT|4101|1413
Bobrov||RU|5110|4003
Stourport-on-Severn||GB|5234|-228
Jahāzpur|Jahazpur|IN|2562|7528
Ćuprija|Cuprija|RS|4393|2137
Riverview||CA|4605|-6482
Sāvda|Savda|IN|2115|7589
Genzano di Roma||IT|4171|1269
Silvania||CO|440|-7439
Bad Rappenau||DE|4924|910
Gorseinon||GB|5167|-404
Coronel Vivida||BR|-2598|-5257
Sapulpa||US|3600|-9611
Toktogul||KG|4187|7294
Chełmno|Chelmno|PL|5335|1843
T’ongch’ŏn-ŭp|T'ongch'on-up|KP|3895|12789
Ely||GB|5240|26
New Corella||PH|759|12582
Hashtrūd|Hashtrud|IR|3748|4705
Vadakakarai||IN|1017|7620
Griffith||AU|-3429|14605
Vogan||TG|633|153
Viratnagar||IN|2744|7618
Bergneustadt||DE|5102|766
Belsand||IN|2644|8540
Sāmpla|Sampla|IN|2878|7677
Vasind||IN|1941|7326
Morteros||AR|-3071|-6201
Boudjima||DZ|3680|415
Chorfa||DZ|3637|433
Failsworth||GB|5350|-217
Paulistana||BR|-814|-4115
American Canyon||US|3817|-12226
Kishtwār|Kishtwar|IN|3331|7577
South San Jose Hills||US|3401|-11790
Makoua||CG|1|1563
Belton||US|3106|-9746
Baar||CH|4720|853
Liễu Giai|Lieu Giai|VN|2103|10582
Nailsea||GB|5143|-276
Wenheng||CN|2567|11675
Almoradí|Almoradi|ES|3811|-79
Takanosu||JP|4022|14037
Ariel||IL|3211|3518
Yigo Village||GU|1354|14489
Michelena||VE|796|-7224
Daguan||CN|2926|10698
Gainsborough||GB|5338|-77
Agoura||US|3414|-11874
Guía de Isora|Guia de Isora|ES|2821|-1678
Acquaviva delle Fonti||IT|4090|1684
Xincheng||CN|3467|10359|Gansu
Codlea||RO|4570|2545
Mazinde||TZ|-480|3822
Attibele||IN|1278|7777
Achhnera||IN|2718|7776
Kuchinarai||TH|1654|10405
Orly||FR|4875|239
Hythe||GB|5086|-140
Bhikkiwind Uttār|Bhikkiwind Uttar|IN|3135|7470
Floresta do Araguaia||BR|-755|-4971
Nytva||RU|5794|5534
Gotse Delchev||BG|4157|2373
Baião|Baiao|PT|4116|-803
Itapiúna|Itapiuna|BR|-456|-3892
Werdau||DE|5074|1238
Chillupār|Chillupar|IN|2628|8351
Sheung Shui||HK|2252|11412
Tilpat||IN|2847|7733
Bijāwar|Bijawar|IN|2462|7949
Bayville||US|3991|-7415
Rojales||ES|3809|-73
Mairena del Alcor||ES|3737|-575
Zhongshan||CN|2886|10634|Chongqing
Bruchköbel|Bruchkoebel|DE|5018|892
Komatipoort||ZA|-2543|3195
Wutongshu||CN|3818|10628
Bekalta||TN|3562|1099
Cocalzinho de Goiás|Cocalzinho de Goias|BR|-1579|-4878
Fröndenberg|Froendenberg|DE|5148|777
Égkomi|Egkomi|CY|3516|3388
Mehdiabad||AZ|4050|4985
Kercha||ET|578|3841
Lwakyomba||UG|112|3140
Kaliro||UG|89|3350
Nellimarla||IN|1816|8345
Neira||CO|517|-7552
Westmount||CA|4548|-7360
Pachino||IT|3672|1509
Ushtobe||KZ|4525|7798
Kirkland||CA|4545|-7387
Giulianova||IT|4275|1397
Xinglong||CN|2917|10701|Chongqing
El Estor||GT|1553|-8933
Elst||NL|5192|584
Karia Ba Mohamed||MA|3437|-521
Baijiawan||CN|3470|10529
Villa de San Diego de Ubaté|Villa de San Diego de Ubate|CO|531|-7382
Maham||IN|2897|7629
Bang Pa-in||TH|1423|10058
Chernogolovka||RU|5600|3836
Arbutus||US|3925|-7670
Haramachi||JP|3377|13279
San Buenaventura||MX|2706|-10155|Coahuila
Hammond||US|3050|-9046|Louisiana
Peritoró|Peritoro|BR|-438|-4433
Nova Esperança do Piriá|Nova Esperanca do Piria|BR|-227|-4697
Becerril||CO|970|-7328
Bagan Serai||MY|501|10054
Herborn||DE|5068|830
Laranjeiro||PT|3707|-781|Faro
Târgu Neamţ|Targu Neamt|RO|4720|2637
Mīt Abū Ghālib|Mit Abu Ghalib|EG|3129|3168
Chengjiao||CN|3339|10492
Reçani|Recani|MA|3128|-427
Karaçoban|Karacoban|TR|3934|4210
Korkuteli||TR|3706|3020
Flores||GT|1692|-8990
Gubkinskiy||RU|6443|7650
Cota||CO|481|-7410
Maniar||IN|2599|8417
Kirguli||UZ|4044|7177
Ye-u||MM|2277|9543
Sobinka||RU|5599|4002
Jaral del Progreso||MX|2037|-10106
Rama||NI|1216|-8422
Rovira||CO|424|-7524
San Martín|San Martin|CO|800|-7351|Cesar Department
Yellāpur|Yellapur|IN|1496|7471
Schofield-Wheeler||US|2148|-15805
Purba Narsinghapur||BD|2394|9031
Camborne||GB|5021|-530
Wainuiomata||NZ|-4127|17495
Mường Lay|Muong Lay|VN|2200|10313
Kalach||RU|5042|4102
Junqueirópolis|Junqueiropolis|BR|-2151|-5143
Rongxi||CN|2852|10888
Paraisópolis|Paraisopolis|BR|-2255|-4578
Bülach|Buelach|CH|4752|854
Risca||GB|5161|-310
Keevallur||IN|1190|7553
Nangli||IN|3169|7489
São Joaquim do Monte|Sao Joaquim do Monte|BR|-843|-3580
Libertyville||US|4228|-8795
Sarzana||IT|4411|996
Fara Department||BF|1153|-277
San Pablo Jocopilas||GT|1459|-9145
Shilong||CN|2928|10690|Chongqing
La Pobla de Vallbona||ES|3960|-55
Andorra la Vella||AD|4251|152
Halewood||GB|5336|-283
Borgomanero||IT|4570|846
Nottuln||DE|5193|735
Jarājūs|Jarajus|EG|2587|3276
Itatira||BR|-453|-3962
São Pedro|Sao Pedro|BR|-2242|-4297|Rio de Janeiro
Nīmāj|Nimaj|IN|2615|7400
Baud||IN|2084|8433
Niablé|Niable|CI|666|-327
Aígio|Aigio|GR|3825|2208
Miyata||JP|3371|13065
Terrazas del Valle||MX|3249|-11683
Tufānganj|Tufanganj|IN|2632|8967
Korochi||IN|1672|7445
Pataudi||IN|2833|7678
Secunda||ZA|-2655|2917
Burnie||AU|-4106|14590
Dhārūr|Dharur|IN|1882|7611
Dolyna||UA|4897|2397
Lambari||BR|-2198|-4535
Beitun||CN|4735|8782
Albardón|Albardon|AR|-3144|-6853
Uruçuca|Urucuca|BR|-1459|-3928
Quickborn||DE|5373|991
eMkhomazi||ZA|-3021|3080
Taloc||PH|1057|12290
Pittsburg||US|3741|-9470|Kansas
Portsmouth||US|3873|-8300|Ohio
Jaboticatubas||BR|-1951|-4374
Kapsan-ŭp|Kapsan-up|KP|4109|12829
Camrose||CA|5302|-11284
Pariyāram|Pariyaram|IN|1206|7532
Granite Bay||US|3876|-12116
Tartar||AZ|4034|4693
Tīlīlī|Tilili|ET|1085|3702
French Rocks||IN|1250|7667
Itajuípe|Itajuipe|BR|-1468|-3938
Charlestown||US|4238|-7106
Zishui||CN|3141|10831
Louisville||US|3998|-10513|Colorado
Tanhaçu|Tanhacu|BR|-1402|-4125
Maracás|Maracas|BR|-1344|-4043
Barra da Estiva||BR|-1363|-4133
Potim||BR|-2284|-4525
Suibara||JP|3785|13923
Loudima||CG|-412|1307
Cojímar|Cojimar|CU|2316|-8230
Alloa||GB|5612|-379
Sukhodilsk||UA|4835|3973
Timayy al Imdīd|Timayy al Imdid|EG|3094|3153
Hong Lok Yuen||HK|2246|11416
Mafemani||ZA|-2479|3108
Rio Formoso||BR|-867|-3516
Itororó|Itororo|BR|-1512|-4007
Darende||TR|3855|3751
Humacao||PR|1815|-6583
Zhuoshui||CN|2930|10877
Sensuntepeque||SV|1388|-8863
Newmarket||GB|5224|40
Ahīwāra|Ahiwara|IN|2136|8142
Bagua Grande||PE|-576|-7844
Sainte-Marie||MQ|1478|-6099
Northfield||US|4446|-9316
Kaynaşlı|Kaynasli|TR|4077|3132
Rheinstetten||DE|4897|831
Rocky River||US|4148|-8184
Jaguaruna||BR|-2862|-4903
Oberkirch||DE|4853|808
Raymore||US|3880|-9445
Schilde||BE|5124|458
Sokal||UA|5047|2428
Barbosa||CO|593|-7362|Santander Department
Yende Millimou||GN|889|-1017
Bāda|Bada|IN|2606|7502
Sarwar||IN|2624|7513
Middletown||US|3945|-7572|Delaware
Blaj||RO|4618|2392
Jindřichův Hradec|Jindrichuv Hradec|CZ|4914|1500
Werdohl||DE|5126|777
Carcavelos||PT|3869|-932
Havelock||US|3488|-7690
Senden||DE|5186|748|North Rhine-Westphalia
Edavilangu||IN|1024|7617
Tewkesbury||GB|5199|-216
Tombôco|Tomboco|AO|-681|1333
Jhālu|Jhalu|IN|2934|7823
Lindsay||CA|4435|-7873
Cofradía|Cofradia|HN|1540|-8815
Nördlingen|Noerdlingen|DE|4885|1049
Mamfe||CM|575|931
Kihihi||UG|-75|2970
Harvey||US|2990|-9008|Louisiana
Abaré|Abare|BR|-872|-3911
Sharīfābād|Sharifabad|IR|3621|5015
Mahājerān|Mahajeran|IR|3405|4943
Mwanza||MW|-1560|3452
Paulo Ramos||BR|-445|-4524
Yellowknife||CA|6245|-11437
Guinguinéo|Guinguineo|SN|1427|-1595
Killannur||IN|1060|7622
Mundra||IN|2284|6972
Manay||PH|722|12654
Bombinhas||BR|-2715|-4849
Riachão|Riachao|BR|-736|-4662
Cuité|Cuite|BR|-648|-3615
Longfeng||CN|3027|10602|Chongqing
Yateley||GB|5134|-83
Castrovillari||IT|3982|1620
Hulu Yam Lama||MY|345|10164
Tubbergen||NL|5241|678
Xinglong||CN|2989|10671|Chongqing
Gardner||US|4258|-7200|Massachusetts
Iisalmi||FI|6356|2719
Golden||US|3976|-10522
São José de Piranhas|Sao Jose de Piranhas|BR|-712|-3850
Monte Azul||BR|-1516|-4287
Avrankou||BJ|656|265
Byndoor||IN|1387|7463
Chāpar|Chapar|IN|2627|9045
Tata||MA|2974|-797
Khombole||SN|1476|-1669
Farrāshband|Farrashband|IR|2886|5209
Santa Anita||MX|2055|-10344
Cartersville||US|3417|-8480
Kondalampatti||IN|1163|7812
Ashland||US|4087|-8232|Ohio
Somoto||NI|1348|-8658
Przedmieście Oławskie|Przedmiescie Olawskie|PL|5110|1705
Bohumín|Bohumin|CZ|4990|1836
Oakleaf Plantation||US|3017|-8184
Bakoti||GM|1343|-1670
Boca Suno||EC|-70|-7714
Pontarlier||FR|4690|636
Wednesbury||GB|5255|-202
Farum||DK|5581|1236
Naantali||FI|6047|2202
Friesoythe||DE|5302|786
Thị Trấn Nước Hai|Thi Tran Nuoc Hai|VN|2274|10615
Affton||US|3855|-9033
Cañas|Canas|CR|1043|-8510
Senta||RS|4593|2008
Umm Shawkah||SD|1332|3377
Mělník|Melnik|CZ|5035|1447
Dalap-Uliga-Dorrit||MH|709|17138
Saatlı|Saatli|AZ|3993|4837
Peterlee||GB|5476|-134
Maradong||MY|208|11162
Chamalières|Chamalieres|FR|4577|307
Monguno||NG|1267|1361
Yauco||PR|1803|-6685
Haldensleben I||DE|5229|1141
Aleksandrów Łódzki|Aleksandrow Lodzki|PL|5182|1930
Ramona||US|3304|-11687
Bogué|Bogue|MR|1659|-1426
Kontich||BE|5113|445
Bawāni Khera|Bawani Khera|IN|2895|7603
Celbridge||IE|5334|-654
Basi||IN|3069|7640|Punjab
Hardi||IN|2608|8668
Velingrad||BG|4203|2399
Ālampālaiyam|Alampalaiyam|IN|1136|7777
Kanaya||JP|3482|13813
Alcalde Díaz|Alcalde Diaz|PA|912|-7956
Bécédi-Brignan|Becedi-Brignan|CI|591|-401
Malaṅgawā|Malangawa|NP|2686|8556
São Felipe|Sao Felipe|BR|-1285|-3909
Elmwood Park||US|4090|-7412|New Jersey
Elko||US|4083|-11576
Chorozinho||BR|-430|-3850
Esmeralda||CU|2185|-7812
Aragarças|Aragarcas|BR|-1590|-5225
Mahd adh Dhahab||SA|2350|4088
Oroszlány|Oroszlany|HU|4749|1831
Ndioum||SN|1651|-1465
Fairview Park||HK|2247|11405
Meylan||FR|4521|578
Buinsk||RU|5497|4829
Nueva Gerona||CU|2189|-8281
Karachayevsk||RU|4377|4191
Umbri||IN|2071|7703
Añatuya|Anatuya|AR|-2846|-6283
Tomaszów Lubelski|Tomaszow Lubelski|PL|5045|2342
Stoke||NZ|-4132|17323
Ervália|Ervalia|BR|-2084|-4266
Gersthofen||DE|4842|1087
Wellington||IN|1137|7678
Muriti||TZ|-198|3292
Ntandabale||ZM|-1539|2842
Hārij|Harij|IN|2369|7191
Bet She’an|Bet She'an|IL|3250|3550
Nogales||US|3134|-11093
Buri||BR|-2380|-4859
Baras||PH|1452|12127
Sebt Gzoula||MA|3211|-908
Žďár nad Sázavou|Zgar nad Sazavou|CZ|4956|1594
Parma Heights||US|4139|-8176
La Cañada Flintridge|La Canada Flintridge|US|3420|-11819
Danao||PH|955|12376|Central Visayas
Tsuruda||JP|3195|13048
Strzelce Opolskie||PL|5051|1830
Matui||TZ|-480|3825
Galeras||CO|916|-7505
Šaľa|Sala|SK|4815|1788
Raipur Domana||IN|3280|7478
Zele||BE|5107|404
Aranyaprathet||TH|1369|10250
Judeida Makr||IL|3293|3516
Protaras||CY|3501|3406
Cirencester||GB|5172|-197
Hatvan||HU|4767|1968
Settūr|Settur|IN|941|7748
Requena||ES|3949|-110
Ōhara|Ohara|JP|3525|14039
Kwale||NG|571|643
Mustang||US|3538|-9772
Rose Hill||US|3879|-7711
Fulu||CN|3065|10797
Hernani||ES|4327|-198
Montceau-les-Mines||FR|4667|437
Waluj Buzurg||IN|1980|7523
Penukonda||IN|1408|7759
Haiger||DE|5074|821
East Northport||US|4088|-7332
Srīnagar|Srinagar|IN|3022|7878|Uttarakhand
Marina di Ardea-Tor San Lorenzo||IT|4155|1254
Vlotho||DE|5217|886
Quiterianópolis|Quiterianopolis|BR|-584|-4070
Azacualpa||HN|1471|-8809
San Lorenzo de Esmeraldas||EC|129|-7884
Zülpich|Zuelpich|DE|5069|665
Jaruco||CU|2304|-8201
Burqin||CN|4770|8686
Algete||ES|4060|-350
Giengen an der Brenz||DE|4862|1024
Stebnyk||UA|4930|2355
Saperna Slobidka||UA|5040|3053
Xo‘jaobod|Xo'jaobod|UZ|4067|7256
Geyve||TR|4051|3029
Glen Avon||US|3401|-11748
San Antonio de la Cal||MX|1703|-9670
Blieskastel||DE|4924|726
Pompéia|Pompeia|BR|-2211|-5017
Boromo||BF|1175|-293
Kataiya||IN|2657|8408
Monserrato||IT|3926|914
Sainte-Rose||GP|1633|-6170
Skive||DK|5657|903
Tegelen||NL|5134|614
Uruburetama||BR|-362|-3951
Newquay||GB|5042|-507
Surajpur||IN|2321|8287
Nirmāli|Nirmali|IN|2631|8659
Berkel en Rodenrijs||NL|5199|448
Sulphur||US|3024|-9338
Shelby||US|3529|-8154|North Carolina
Thị Trấn Đất Đỏ|Thi Tran GJat GJo|VN|1049|10727
Ma Tau Wai||HK|2232|11419
Takanabe||JP|3213|13150
Greenville||LR|501|-904
Carolina||ZA|-2607|3011
Zestaponi||GE|4211|4303
Kojomkul||KG|4287|7444
Aspe||ES|3835|-77
Montville Center||US|4148|-7215
Waghäusel|Waghausel|DE|4925|851
Mers el Kebir||DZ|3573|-71
Shiozawa||JP|3704|13885
Camarate||PT|3880|-913
Ferndale||US|4246|-8313|Michigan
Las Vegas||VE|954|-6863
Wittenberge||DE|5300|1175
Los Llanos de Aridane||ES|2866|-1792
Halluin||FR|5079|313
Puliyankannu||IN|1294|7931
Levanger||NO|6375|1130
Monte Alegre de Minas||BR|-1887|-4888
Hazel Grove||GB|5338|-212
Sredneuralsk||RU|5699|6047
Morwa||IN|2290|7384
Thiadiaye||SN|1442|-1670
Adh Dhayd||AE|2529|5588
Deán Funes|Dean Funes|AR|-3042|-6435
Najafshahr||IR|2939|5572
Alor Gajah||MY|238|10221
Pāttyam|Pattyam|IN|1179|7556
South Saint Paul||US|4489|-9303
Lalín|Lalin|ES|4266|-811
Sampaloc||PH|1454|12136
Medina||BR|-1622|-4148
Frontino||CO|677|-7613
Lynn Haven||US|3025|-8565
Waldkirch||DE|4810|796
Sandown||GB|5065|-116
Lake Ronkonkoma||US|4084|-7313
Río Grande|Rio Grande|DO|1967|-7077
Kaimori||IN|2338|7974
Ukmerge||LT|5525|2475
Thị Trấn Thất Khê|Thi Tran That Khe|VN|2226|10647
Neu Wulmstorf||DE|5347|979
Millburn||US|4072|-7430
Apam||GH|528|-75
Mau||IN|2627|7867|Madhya Pradesh
Iapala||MZ|-1502|3804
Regente Feijó|Regente Feijo|BR|-2222|-5130
Riom||FR|4589|311
Pudussery West||IN|1079|7673
Khulayş|Khulays|SA|2216|3932
Lexington||US|3398|-8124|South Carolina
Huangshan||CN|2683|10022|Yunnan
Murrysville||US|4043|-7970
Braine-le-Comte||BE|5061|415
Cumberland||US|3965|-7876|Maryland
Hessisch Oldendorf||DE|5217|925
Ajiki||JP|3583|14023
La Orilla||MX|1800|-10223
Chevilly-Larue||FR|4876|235
Cherepanovo||RU|5422|8338
Mau Aimma||IN|2570|8192
Chinnavādampatti|Chinnavadampatti|IN|1106|7698
Belmonte||BR|-1586|-3888
Stephenville||US|3222|-9820
Nidderau||DE|5024|887
Fālākāta|Falakata|IN|2652|8920
Colne||GB|5386|-217
Iiyama||JP|3685|13837
Sekong||LA|1535|10672
Senec||SK|4822|1740
Belen||TR|3649|3619
Bailadores||VE|825|-7183
Porto Real do Colégio|Porto Real do Colegio|BR|-1019|-3684
Karlshamn||SE|5617|1486
Hadim||TR|3699|3246
Schagen||NL|5279|480
Sūleswaranpatti|Suleswaranpatti|IN|1064|7701
Tyrnyauz||RU|4338|4292
Kürten|Kurten|DE|5105|727
Sunagawa||JP|4349|14191
Oregon||US|4164|-8349
Eastmont||US|4790|-12218
Ādīs K’idamē|Adis K'idame|ET|1108|3688
Mabare||UG|-97|3045
Rrashbull||AL|4132|1951
Pindobaçu|Pindobacu|BR|-1074|-4036
Dhaurahra||IN|2800|8109
Cornaredo||IT|4550|903
Timotes||VE|898|-7074
Colombia||CU|2099|-7743
Khairāgarh|Khairagarh|IN|2694|7782|Uttar Pradesh
Maksi||IN|2326|7615
Beruri||BR|-390|-6137
Yotsutsuji||JP|3553|13510
Mezcales||MX|2073|-10528
Monroe||US|4192|-8340|Michigan
Nova Hartz||BR|-2958|-5090
Jijoca de Jericoacoara||BR|-290|-4045
Shemonaikha||KZ|5063|8191
Beloyarskiy||RU|6371|6667
Barroso||BR|-2119|-4398
Annur||IN|1124|7711
Foso||GH|570|-129
Dārān|Daran|IR|3299|5041
Coconut Grove||US|2571|-8026
West Mifflin||US|4036|-7987
Shilongba||CN|2658|10136
Naranjos||MX|2135|-9769
Pushchino||RU|5483|3761
Pulwama||IN|3387|7490
Târgu Secuiesc|Targu Secuiesc|RO|4600|2613
Sirumugai||IN|1132|7701
Lyman||UA|4899|3781
Zhosaly||KZ|4549|6408
El Pedregal||PE|-1636|-7219
Emirdağ|Emirdag|TR|3902|3115
Croulebarbe||FR|4881|235
Schroeder||BR|-2641|-4907
Lucélia|Lucelia|BR|-2172|-5102
Singānuram|Singanuram|IN|1882|7950
Kasongo-Lunda||CD|-648|1682
Hongqiao||CN|2743|10080|Yunnan
Rayevskiy||RU|5406|5493
Chalfont Saint Peter||GB|5161|-56
Dergaon||IN|2670|9397
Boussu||BE|5043|379
Guézon|Guezon|CI|674|-712|Montagnes
Guézon|Guezon|CI|657|-770|Montagnes
Tuqiang||CN|5290|12277
Ponta Delgada||PT|3774|-2567
Shimosuwa||JP|3607|13808
Rensha||CN|3005|10759
Hidrolândia|Hidrolandia|BR|-441|-4040|Ceará
Cheppad||IN|923|7647
Isil’kul’|Isil'kul'|RU|5491|7127
Ternate||PH|1429|12072
Nsunga||TZ|-114|3139
Buxton||GB|5326|-191
Torit||SS|441|3257
Cranbrook||CA|4950|-11577
Corabia||RO|4378|2450
Rastede||DE|5325|820
Khowai||IN|2408|9160
Sing Buri||TH|1489|10040
Puerto Leguízamo|Puerto Leguizamo|CO|-19|-7478
Govardhan||IN|2750|7746
Gilly||BE|5042|448
Abba||CF|533|1515
Saraipali||IN|2132|8301
Mahembe||RW|-224|2929
Mill Creek||US|4786|-12220
Paravai||IN|996|7807
Barañáin|Baranain|ES|4281|-168
Sürmene|Suermene|TR|4091|4013
Pace||US|3060|-8716
San Giovanni Lupatoto||IT|4538|1104
‘Inak|'Inak|SA|2652|5003
Hebian||CN|2966|10620
Glazoué|Glazoue|BJ|797|222
Frascati||IT|4181|1268
Belfast||ZA|-2569|3004
Calatayud||ES|4135|-164
Miamisburg||US|3964|-8429
Tolú Viejo|Tolu Viejo|CO|945|-7544
Wachtberg||DE|5063|710
Cormano||IT|4555|916
Emiliano Zapata||MX|1774|-9177|Tabasco
Gabane||BW|-2467|2578
Ampthill||GB|5203|-50
Salgado||BR|-1103|-3748
Flörsheim|Floersheim|DE|5001|843
Karuizawa||JP|3635|13863
Bukit Beruntung||MY|342|10156
Palm Valley||US|3018|-8139
Rolla||US|3795|-9177
Tukwila||US|4747|-12226
Schwanewede||DE|5322|859
Raalte||NL|5239|628
Viadana||IT|4494|1052
Chitipa||MW|-970|3327
Presidente Getúlio|Presidente Getulio|BR|-2705|-4962
Mössingen|Mossingen|DE|4841|905
Khalāri|Khalari|IN|2365|8501
Qīr|Qir|IR|2848|5303
Katwijk aan Zee||NL|5220|440
Queensdale||ZA|-3187|2698
Rāya|Raya|IN|2756|7779
Gawler||AU|-3460|13875
Heusweiler||DE|4934|693
Tupanciretã|Tupancireta|BR|-2908|-5384
Trezzano sul Naviglio||IT|4542|906
Batang Berjuntai||MY|338|10142
Liubotyn||UA|4995|3593
Cassanguidi||AO|-748|2130
Ganvié|Ganvie|BJ|646|239
Turmalina||BR|-1729|-4273
Campinas||BR|-2759|-4861|Santa Catarina
Matari (Kwango)||CD|-616|1764
Riehen||CH|4758|765
Varadero||CU|2316|-8124
Brøndbyvester|Brondbyvester|DK|5565|1241
Az Zaynīyah Qiblī|Az Zayniyah Qibli|EG|2575|3268
Natahoyo||ES|4354|-568
Golwayn||ET|651|4583
Portslade||GB|5084|-22
Kingswinford||GB|5250|-217
Hampton||GB|5141|-37
Bowthorpe||GB|5264|122
Kempston Hardwick||GB|5209|-50
Bedugul||ID|-845|11559
Sawar||IN|2576|7522
Pāmūru|Pamuru|IN|1510|7941
Powai||IN|1912|7290
Surian||IR|3046|5365
Abrīsham|Abrisham|IR|3256|5157
Sambiase||IT|3897|1628
Lavinio||IT|4150|1259
Judita||JO|3241|3571
Ogembo||KE|-80|3473
Bsharri||LB|3425|3601
Castries||LC|1400|-6101
Pelabuhan Klang||MY|300|10139
Batu Feringgi||MY|547|10025
Kampung Selang||MY|235|10288
Kampung Hutan Arau||MY|643|10028
Tropicana Indah||MY|314|10159
Desa Petaling||MY|308|10171
Stadskanaal||NL|5299|695
Surkhpur||PK|3272|7445
Sook Kalan||PK|3260|7415
Wesoła|Wesola|PL|5225|2122
Zavety Il’icha|Zavety Il'icha|RU|5604|3785
Khosta||RU|4351|3987
Elektrougli||RU|5572|3821
Andreyevskoye||RU|5555|3793
Dagomys||RU|4367|3967
Vnukovo||RU|5561|3730
Vrangel’|Vrangel'|RU|4273|13308
Abyei||SD|960|2843
Limhamn||SE|5558|1295
Sungai Simpang||SG|144|10383
Diinsoor||SO|241|4298
Baki||SO|989|4339
Muheza||TZ|-517|3878
Mikumi||TZ|-740|3698
Makuyuni||TZ|-355|3610|Arusha
Kiratu||TZ|-333|3567
Tandahimba||TZ|-1075|3963
Ruangwa||TZ|-1007|3893
Matongo||TZ|-147|3452
Iryango||UG|-97|3060
New Caney||US|3016|-9521
Sultonobod||UZ|4076|7298
Charlotte Amalie||VI|1834|-6493
Vinhomes Royal City||VN|2100|10582
Franschhoek||ZA|-3391|1912
Hambantota||LK|612|8112
Stenløse|Stenlose|DK|5577|1220
Kunkujang||GM|1339|-1667
DeBary||US|2888|-8131
Bornem||BE|5110|424
Ciudad Miguel Alemán|Ciudad Miguel Aleman|MX|2640|-9903
Cantagalo||BR|-2198|-4237
Belonia||IN|2325|9145
Lyndhurst||US|4081|-7412
Cuemba||AO|-1215|1808
Anak||KP|3851|12549
Lake Zurich||US|4220|-8809
Germantown||US|4323|-8811|Wisconsin
Golungo Alto||AO|-913|1477
San Juan de Urabá|San Juan de Uraba|CO|876|-7653
Fomento||CU|2210|-7972
Evaz||IR|2776|5400
Arewusitang||CN|4380|8152
Sueyoshichō-ninokata|Sueyoshicho-ninokata|JP|3165|13102
Bryant||US|3460|-9249
Eustis||US|2885|-8169
Universal City||US|2955|-9829
Chaparral||CO|372|-7548
Balen||BE|5117|517
Castilho||BR|-2087|-5149
Nykøbing Falster|Nykobing Falster|DK|5477|1187
Vazante||BR|-1799|-4691
Kratié|Kratie|KH|1249|10602
Nu‘ayjah|Nu'ayjah|QA|2525|5153
Huy||BE|5052|523
Hirokawa||JP|3324|13055
Takhatpur||IN|2213|8187
Newburg||US|3816|-8566
Cranendonck||NL|5130|559
Pionki||PL|5148|2145
Johnstown||US|4033|-7892
Colfontaine||BE|5041|386
Sullya||IN|1256|7539
Kollo||NE|1330|234
Yessentukskaya||RU|4403|4287
Romorantin-Lanthenay||FR|4737|175
Socastee||US|3368|-7900
Buesaco||CO|138|-7716
Kampong Thom||KH|1271|10489
Bni Bouayach||MA|3511|-384
Biskupin-Sępolno-Dąbie-Bartoszowice|Biskupin-Sepolno-Dabie-Bartoszowice|PL|5111|1709
Dumbarton||GB|5594|-457
Richmond||NZ|-4133|17318
Vondrozo||MG|-2282|4728
Rubiataba||BR|-1516|-4980
Mantes-la-Ville||FR|4897|170
Oyugis||KE|-51|3473
Bhusawar||IN|2704|7705
Ypsilanti||US|4224|-8361
Chunchupally||IN|1752|8060
Charthāwal|Charthawal|IN|2955|7759
North Bellmore||US|4069|-7353
Siswā Bāzār|Siswa Bazar|IN|2715|8376
Araçoiaba|Aracoiaba|BR|-779|-3509|Pernambuco
Gaeta||IT|4121|1357
King of Prussia||US|4009|-7540
Hayesville||US|4499|-12298
Cândido Mendes|Candido Mendes|BR|-145|-4573
Bīrpur|Birpur|IN|2651|8701
Vianen||NL|5199|509
Cortlandt Manor||US|4128|-7387
Novo Airão|Novo Airao|BR|-262|-6094
Filadelfia||PY|-2234|-6003
Warrensburg||US|3876|-9374
Pertuis||FR|4369|550
Kandalloor||IN|918|7647
Tai Wai||HK|2237|11418
Sīāhkal|Siahkal|IR|3715|4987
Mokena||US|4153|-8789
Zonhoven||BE|5099|537
Dhanaula||IN|3028|7557
Yeniseysk||RU|5845|9217
Qaryat Sulūq|Qaryat Suluq|LY|3167|2025
Morsang-sur-Orge||FR|4866|235
Norwood||US|3916|-8446|Ohio
Livramento do Brumado||BR|-1365|-4185
Poulton-le-Fylde||GB|5383|-298
La Paz||UY|-3476|-5623
Usman’|Usman'|RU|5204|3973
Thambon Na Mueang||TH|1406|10137
Laboulaye||AR|-3413|-6339
Dhoro Naro||PK|2550|6957
Yur’yev-Pol’skiy|Yur'yev-Pol'skiy|RU|5650|3968
Brough||GB|5373|-57
L.A.Sagaram||IN|1390|7989
Umirim||BR|-368|-3935
Sarigam INA||IN|2029|7285
Bonney Lake||US|4718|-12219
Kanjiramkulam||IN|836|7705
Kébémer|Kebemer|SN|1536|-1643
Chebli||DZ|3658|301
Blansko||CZ|4936|1664
Anūppur|Anuppur|IN|2310|8169
Dickinson||US|2946|-9505|Texas
Hörstel|Hoerstel|DE|5230|759
Moirāng|Moirang|IN|2450|9378
Mar’ina Gorka|Mar'ina Gorka|BY|5351|2815
Vesoul||FR|4763|614
Vevey||CH|4646|684
Khalīfān|Khalifan|IQ|3661|4440
Saynshand||MN|4488|11012
Saint-Lazare||CA|4540|-7413
Clifton||US|3909|-10845|Colorado
Wandlitz||DE|5274|1346
Náousa|Naousa|GR|4063|2207
Entroncamento||PT|3947|-847
Nueva Bolivia||VE|914|-7109
Málaga|Malaga|CO|670|-7273
Seddouk||DZ|3655|469
Nattappettai||IN|1282|7975
Hlohovec||SK|4843|1780
Phibun Mangsahan||TH|1524|10523
Dübendorf|Dubendorf|CH|4740|862
Gembu||NG|673|1126
Bāli|Bali|IN|2520|7329|Rajasthan
Lealman||US|2782|-8268
Zinjibār|Zinjibar|YE|1313|4538
Andirá|Andira|BR|-2305|-5023
Ubaíra|Ubaira|BR|-1327|-3966
Bokajān|Bokajan|IN|2602|9378
Ingabu||MM|1781|9527
Dareda||TZ|-422|3555
Telavi||GE|4192|4547
Saint-Jean-de-Braye||FR|4791|198
Kempston||GB|5212|-50
Rānikhet|Ranikhet|IN|2964|7943
Penzance||GB|5012|-554
Les Pennes-Mirabeau||FR|4341|531
Sirka||IN|2365|8543
Dhaunkal||PK|3241|7414
Steinhagen||DE|5200|840
Băicoi|Baicoi|RO|4503|2585
Brezno||SK|4880|1964
Boriavi||IN|2261|7293
Madalena||BR|-486|-3958
Lagoa do Itaenga||BR|-794|-3529
Llazicë|Llazice|XK|4256|2076
Ibirama||BR|-2706|-4952
Waikīkī|Waikiki|US|2129|-15784
Wujian||CN|2918|10583
Alhama de Murcia||ES|3785|-143
Dinnington||GB|5337|-120
Gazaoua||NE|1353|791
Hermosa Beach||US|3386|-11840
L'Île-Bizard–Sainte-Geneviève|L'Ile-Bizard-Sainte-Genevieve|CA|4549|-7390
Līkak|Likak|IR|3089|5009
Warragul||AU|-3816|14593
Sarāt ‘Abīdah|Sarat 'Abidah|SA|1809|4313
Bad Friedrichshall||DE|4923|922
Enger||DE|5214|856
Monino||RU|5584|3819
Fengle||CN|3119|10841
Selden||US|4087|-7304
Tías|Tias|ES|2896|-1365
Aurād|Aurad|IN|1825|7742
Beyla||GN|869|-865
Paris 02 Bourse||FR|4887|234
Sankaraperi||IN|884|7811
Selangau||MY|252|11233
Clemmons||US|3602|-8038
Itarantim||BR|-1566|-4007
Santa Luzia do Pará|Santa Luzia do Para|BR|-152|-4690
Beolgyo||KR|3485|12734
West Chester||US|3996|-7561
Evergreen Park||US|4172|-8770
Bad Waldsee||DE|4792|975
Pacol||PH|1045|12282
Southbury||US|4148|-7321
Bahía Honda|Bahia Honda|CU|2290|-8316
Paredes||PT|4120|-833
Kulu||IN|3196|7711
Ho Man Tin||HK|2232|11418
Wushan||CN|3094|10795|Chongqing
İskilip|Iskilip|TR|4074|3447
Yisilamu'awati||CN|3758|8018
Kalinjur||IN|1295|7913
Vila Rica||BR|-1001|-5112
Chetput||IN|1246|7935
Yorito||HN|1507|-8728
Cunduacán|Cunduacan|MX|1807|-9317
Capesterre-Belle-Eau||GP|1604|-6156
Peto||MX|2013|-8892
Doka||SD|1352|3577
Baldwin||US|4034|-7998|Pennsylvania
Rio Verde de Mato Grosso||BR|-1892|-5484
Kusa||RU|5535|5944
Kolavallúr|Kolavallur|IN|1175|7562
Huntsville||CA|4533|-7922
Cinkansé|Cinkanse|BF|1112|1
Nshamba||TZ|-180|3155
General Mosconi||AR|-2260|-6381
Florencia||CU|2215|-7897
Sonāri|Sonari|IN|2702|9502
Paikeqi||CN|3855|7721
Beni Mester||DZ|3487|-142
Marblehead||US|4250|-7086
Norton||US|4197|-7119
Onsŏng|Onsong|KP|4296|12999
Plattsburgh||US|4470|-7345
Sawankhalok||TH|1732|9983
Xinglong||CN|3404|10534|Gansu
Goygol||AZ|4059|4632
Lirang||CN|3068|10763
Vera||AR|-2946|-6021
Xambabazar||CN|3689|8151
North Salt Lake||US|4085|-11191
Minamishibetsuchō|Minamishibetsucho|JP|4415|14237
Alcúdia|Alcudia|ES|3985|312
Bandar Putra Kulai||MY|165|10363
Hayrabolu||TR|4121|2711
Itaparica||BR|-1289|-3868
Cluses||FR|4606|657
Levin||NZ|-4063|17528
Deoraniān|Deoranian|IN|2863|7948
Ibicoara||BR|-1341|-4129
Picassent||ES|3936|-46
Rosignano Solvay-Castiglioncello||IT|4339|1044
Araripe||BR|-721|-4014
Banī Na‘īm|Bani Na'im|PS|3152|3516
Jericho||PS|3187|3545
Ban Khlong Bang Ramat||TH|1377|10043
Sand Springs||US|3614|-9611
Ayla Patakata||BD|2222|9021
Bordj Zemoura||DZ|3627|486
Palmeirândia|Palmeirandia|BR|-265|-4490
Kolāras|Kolaras|IN|2522|7761
Time||NO|5873|570
Ranot||TH|778|10032
Chinna Āndānkovil|Chinna Andankovil|IN|1095|7807
Şile|Sile|TR|4118|2961
Raval||IN|2192|6948
Gheorgheni||RO|4672|2560
Chāndūr|Chandur|IN|2081|7798|Maharashtra
Chodzież|Chodziez|PL|5300|1692
Painesville||US|4172|-8125
Massy||KG|4106|7263
Assebroek||BE|5119|326
Meyrin||CH|4623|608
Fuyun||CN|4699|8952
Vulcan||RO|4538|2327
Bourg-lès-Valence|Bourg-les-Valence|FR|4495|489
Tabarka||TN|3695|876
Yomra||TR|4095|3986
Slovyansk||UA|4885|3760
Cheung Chau||HK|2221|11403
Diamond Head / Kapahulu / Saint Louis Heights||US|2128|-15781
Palabana||ZM|-1545|2853
An-Najaylah||EG|3141|2658
Marchena||ES|3733|-542
Finglas||IE|5339|-630
Kannānkurichchi|Kannankurichchi|IN|1170|7818
Câmpulung Moldovenesc|Campulung Moldovenesc|RO|4753|2557
Kattanam||IN|918|7656
Ghatkesar||IN|1745|7868
Eitorf||DE|5077|745
Kogota||JP|3855|14105
Borgaon||IN|2072|7860
Novate Milanese||IT|4553|914
Karachev||RU|5312|3498
Greenfield||US|4259|-7260|Massachusetts
Simonésia|Simonesia|BR|-2012|-4200
Sendamangalam||IN|1128|7823
Talitay||PH|703|12470
Villefontaine||FR|4561|515
Kaltenkirchen||DE|5383|996
Três Barras|Tres Barras|BR|-2611|-5032
Pickerington||US|3988|-8275
Chhāpar|Chhapar|IN|2782|7444
Calvillo||MX|2185|-10272
Ortaca||TR|3684|2876
Udangudi||IN|843|7803
Monção|Moncao|PT|4208|-848
Kivsharivka||UA|4963|3768
New Canaan||US|4115|-7349
Günzburg|Guenzburg|DE|4846|1028
Saint-Gratien||FR|4897|229
Inza||RU|5385|4635
Albany||US|3789|-12230|California
Tirumeshi||IN|1305|8006
Snellville||US|3386|-8402
Galapa||CO|1090|-7489
Yamata||JP|3608|13937
Kerūr|Kerur|IN|1601|7555
Gua Musang||MY|488|10197
Les Pavillons-sous-Bois||FR|4891|251
Verukulambu||IN|830|7729
Ahwiaa||GH|690|-165|Ashanti
Caraúbas|Caraubas|BR|-579|-3756
Alhandra||BR|-744|-3491
Wote||KE|-178|3763
Huissen||NL|5194|593
Reykjanesbær|Reykjanesbaer|IS|6400|-2256
Seminyih||MY|295|10185
Vaalwater||ZA|-2430|2811
Bad Schwartau||DE|5392|1070
Altotonga||MX|1977|-9725
Sparta||US|4103|-7464
Rosolini||IT|3682|1495
Shui Chuen O||HK|2237|11420
Shāhpur|Shahpur|IN|2124|7623|Madhya Pradesh
Fontainebleau||FR|4841|270
Castelo do Piauí|Castelo do Piaui|BR|-532|-4155
Columbia Heights||US|4504|-9326|Minnesota
Holtsville||US|4082|-7305
Petrovsk-Zabaykal’skiy|Petrovsk-Zabaykal'skiy|RU|5128|10885
Muramatsu||JP|3769|13917
Jhinjhāna|Jhinjhana|IN|2952|7722
‘Alī al Gharbī|'Ali al Gharbi|IQ|3246|4669
Karnobat||BG|4265|2698
Sam Roi Yot||TH|1227|9987
Kumbhrāj|Kumbhraj|IN|2437|7705
Natona||BD|2205|9003
La Ermita||MX|2115|-10173
Lichuan Zhen||CN|3425|10432
Bellshill||GB|5582|-402
Hem||FR|5065|319
Khangarh||PK|2991|7116
Lochristi||BE|5110|383
Yonabaru||JP|2620|12775
Sarai Naurang||PK|3283|7078
Ikungi||TZ|-513|3477
Suárez|Suarez|CO|295|-7670
Nogent-sur-Oise||FR|4927|247
Bareja||IN|2285|7259
Zhukovka||RU|5353|3373
Bléniméouin|Blenimeouin|CI|713|-718
Vadakku Viravanallur||IN|870|7752
Salmon Creek||US|4571|-12265
Tamuning-Tumon-Harmon Village||GU|1349|14478
Mokēri|Mokeri|IN|1178|7557
Le François|Le Francois|MQ|1462|-6090
Samrāla|Samrala|IN|3084|7619
Pokok Sena||MY|617|10052
Sinchu Alagi||GM|1337|-1668
Jakobstad||FI|6367|2270
Obudu||NG|667|916
Alagir||RU|4304|4422
San Cristóbal Verapaz|San Cristobal Verapaz|GT|1537|-9048
Rafael Jambeiro||BR|-1241|-3950
Antrim||GB|5472|-621
Bieruń|Bierun|PL|5009|1909
Bikin||RU|4681|13425
Baq‘ā’|Baq'a'|SA|2791|4239
Jambes||BE|5046|487
Jūnāgarh|Junagarh|IN|1986|8293
Buriti dos Lopes||BR|-318|-4187
La Crescenta-Montrose||US|3423|-11824
Sevan||AM|4055|4495
Keszthely||HU|4677|1724
Leek||NL|5316|638
Spanish Lake||US|3879|-9022
Banderilla||MX|1959|-9694
Zinguédéssé|Zinguedesse|BF|1225|-158
Jatibonico||CU|2194|-7917
Nalco||IN|2087|8518
Miracatu||BR|-2428|-4746
Bo‘ka|Bo'ka|UZ|4081|6919
Zhongzhai||CN|3319|10442
Bagnols-sur-Cèze|Bagnols-sur-Ceze|FR|4416|462
Dekoa||CF|632|1908
Willmar||US|4512|-9504
Guacarí|Guacari|CO|376|-7633
Yajiang||CN|2945|10737
Kotu||GM|1346|-1671
Cachoeira do Piriá|Cachoeira do Piria|BR|-176|-4654
Kirkintilloch||GB|5594|-415
Qingfeng||CN|2934|10583
Tysons||US|3892|-7723
Beni Yakhlef||MA|3368|-734
Kotel’nikovo|Kotel'nikovo|RU|4763|4314
Samuyuzi||CN|4372|8186
Ampére|Ampere|BR|-2592|-5347
Forest Lake||US|4528|-9299
San Tin||HK|2250|11407|Yuen Long
Gombi||NG|1017|1274
Banyoles||ES|4212|277
Baao||PH|1345|12337
Chignahuapan||MX|1984|-9803
Fenoarivo Be||MG|-1843|4657
Varkaus||FI|6232|2787
Keynsham||GB|5141|-250
Badi||IN|2304|7808
Borodino||RU|5591|9491
Mishōhirajō|Mishohirajo|JP|3296|13257
San Juan Zitlaltepec||MX|1981|-9915
Podporozh’ye|Podporozh'ye|RU|6091|3416
Nyahuka||UG|68|2999
Băileşti|Bailesti|RO|4402|2335
Charipara||IN|2381|9125
Mankono||CI|806|-619
Seferihisar||TR|3820|2684
Resubelpara||IN|2590|9061
Palmital||BR|-2279|-5022
Kuraymah||SD|1855|3185
Lichtenvoorde||NL|5199|657
Heyan||CN|3136|10867
Bethany||US|3552|-9763|Oklahoma
Sungai Jawi||MY|520|10049
Achocalla||BO|-1657|-6815
Tai’an|Tai'an|CN|3080|10866|Chongqing
Jājarm|Jajarm|IR|3695|5638
Earl Shilton||GB|5258|-132
Kalmeshwar||IN|2123|7892
Jharoda Kalān|Jharoda Kalan|IN|2865|7695
Arroyito||AR|-3142|-6305
Ghardimaou||TN|3645|844
El Soberbio||AR|-2730|-5420
San Francisco||PH|1536|12084|Central Luzon
Montclair||US|3861|-7734|Virginia
Moguer||ES|3728|-684
Galatina||IT|4017|1817
Engenheiro Coelho||BR|-2249|-4721
El Arahal||ES|3726|-555
Nakło nad Notecią|Naklo nad Notecia|PL|5314|1760
Vargem Alta||BR|-2067|-4101
Ostashkov||RU|5715|3311
Chubek||TJ|3761|6971
Ncotshane||ZA|-2734|3158
Lynbrook||US|4065|-7367
Yaransk||RU|5730|4787
Lāwar Khās|Lawar Khas|IN|2911|7778
Orchards||US|4567|-12256
Tomba kanssa||GN|1172|-1019
Nanyamba||TZ|-1068|3983
Schmalkalden||DE|5072|1044
Bad Driburg||DE|5173|902
Água Branca|Agua Branca|BR|-926|-3794|Alagoas
Gaofeng||CN|3071|10834|Chongqing
Srīrāmnagar|Sriramnagar|IN|1727|7826|Telangana
Caraí|Carai|BR|-1719|-4169
Payson||US|4004|-11173|Utah
Monforte de Lemos||ES|4252|-751
Diamante||AR|-3207|-6064
Trostyanets||UA|5048|3497
Dingshi||CN|2878|10855
Neftegorsk||RU|5280|5117
San Isidro||ES|2808|-1656
Kiliya||UA|4544|2926
West Saint Paul||US|4492|-9310
Madisonville||US|3733|-8750
Pattan||IN|3416|7456
Mulakumūd|Mulakumud|IN|827|7729
Poperinge||BE|5085|273
Herceg Novi||ME|4245|1854
Fukumitsu||JP|3656|13687
Carnaíba|Carnaiba|BR|-781|-3779
Waldbröl|Waldbroel|DE|5088|762
Tadjoura||DJ|1179|4288
Krasnystaw||PL|5098|2317
Teltow||DE|5240|1328
Bāgbahra|Bagbahra|IN|2105|8239
Ibi||JP|3548|13657
Birnin Gaouré|Birnin Gaoure|NE|1308|291
Kibakwe||TZ|-672|3637
Ives Estates||US|2596|-8018
Langgar||CN|3670|8150
Gharo||PK|2474|6759
Bhadrapur||NP|2654|8809
Ipanema||BR|-1980|-4171|Minas Gerais
Pauini||BR|-771|-6698
Chabet el Ameur||DZ|3664|369
Kujang-ŭp|Kujang-up|KP|3987|12603
Reẕvānshahr|Rezvanshahr|IR|3755|4914
Selma||US|3241|-8702|Alabama
Pontedera||IT|4366|1063
Kovdor||RU|6757|3048
Vaalbank||ZA|-2515|2886
Vīsāvadar|Visavadar|IN|2134|7075
Negotino||MK|4148|2209|Negotino
Loznica||RS|4453|1924
Yuzhnyy||RU|5325|8369
São José da Coroa Grande|Sao Jose da Coroa Grande|BR|-890|-3515
Pināhat|Pinahat|IN|2688|7838
Kuala Pilah||MY|274|10225
Papillion||US|4115|-9604
Gorodishche||RU|4880|4447
Murrupula||MZ|-1546|3868
Henichesk||UA|4617|3481
Ijevan||AM|4088|4515
Al Qarārah|Al Qararah|PS|3137|3434
Kozel’sk|Kozel'sk|RU|5404|3577
Magamaga||UG|52|3335
Buhimba||UG|135|3131
Djakotomé|Djakotome|BJ|690|172
Wisch||NL|5193|642
Nunspeet||NL|5238|579
Tūnis|Tunis|EG|2661|3169
Los Álamos|Los Alamos|CL|-3763|-7346
Pennādam|Pennadam|IN|1140|7924
Proletarsk||RU|4670|4172
Kyauktaw||MM|2084|9298
Teminabuan||ID|-144|13201
Pljevlja||ME|4336|1936
Montgomery||US|4173|-8835|Illinois
Sint-Katelijne-Waver||BE|5107|453
Nainwa||IN|2577|7585
Rameswaram||IN|1474|7854|Andhra Pradesh
Badger||US|6480|-14753
Adwick le Street||GB|5357|-118
Hoveyzeh||IR|3146|4807
Ban Dung||TH|1770|10326
Seymour||US|3896|-8589|Indiana
Daro||MY|252|11143
Lake Shore||US|3911|-7648
Kurikka||FI|6262|2242
Barrancas||VE|870|-6220|Monagas
Baolong||CN|3094|11001
Piedade||PT|3867|-916
Maposeni||TZ|-1058|3540
Malabanban Norte||PH|1395|12143
Lebach||DE|4941|691
Akhtyrskiy||RU|4485|3830
Jānsath|Jansath|IN|2933|7785
Couëron|Coueron|FR|4721|-172
Santrampur||IN|2319|7390
Weybridge||GB|5137|-46
Sil-li||KP|3949|12547
Fāẕelābād|Fazelabad|IR|3690|5475
Richha||IN|2869|7952
Bhāyāvadar|Bhayavadar|IN|2186|7025
Polonuevo||CO|1078|-7485
Ishøj|Ishoj|DK|5562|1235
McKeesport||US|4035|-7986
Pinecrest||US|2567|-8031
Poggiomarino||IT|4080|1454
Weirton Heights||US|4041|-8054
Port Angeles||US|4812|-12343
Gulou||CN|3018|10617
Terrace||CA|5452|-12860
Irlam||GB|5344|-242
Miguelópolis|Miguelopolis|BR|-2018|-4803
Ochtrup||DE|5221|719
North Battleford||CA|5278|-10830
Freguesia||BR|-2279|-4317
Écully|Ecully|FR|4577|478
Longkong||CN|3004|10791
Schwalmtal||DE|5122|627
Hazel Dell||US|4567|-12266
Salcajá|Salcaja|GT|1488|-9146
Chessington||GB|5136|-30
Salmon Arm||CA|5070|-11927
Trecate||IT|4543|874
Angleton||US|2917|-9543
Alton||GB|5115|-97
Aistala||IN|2318|8858
Xitole||GW|1173|-1482
Itaquiraí|Itaquirai|BR|-2347|-5418
Māhān|Mahan|IR|3006|5729
Lucala||AO|-927|1525
Taquarana||BR|-964|-3650
Kabanga||TZ|-264|3047
Liversedge||GB|5371|-169
Nova Granada||BR|-2053|-4931
Teguise||ES|2906|-1356
Fernley||US|3961|-11925
Methukummal||IN|831|7715
El Malah||DZ|3539|-109
eMuziwezinto||ZA|-3031|3066
Mayen||DE|5033|722
Lomas del Sur||MX|2049|-10342
Gannavaram||IN|1654|8080
Afrânio|Afranio|BR|-852|-4100
Amarpātan|Amarpatan|IN|2431|8098
Alice||US|2775|-9807
Lake Forest||US|4226|-8784|Illinois
Battle Ground||US|4578|-12253
Custoias||PT|4111|-732
Sojītra|Sojitra|IN|2254|7272
Umburanas||BR|-1073|-4133
Singur||IN|2281|8823
Shusha||AZ|3976|4675
Hechingen||DE|4835|896
Singarāyakonda|Singarayakonda|IN|1523|8003
Goundam||ML|1641|-367
Kinoni||UG|-70|3049
Tuen Mun San Hui||HK|2240|11398
Carlos Casares||AR|-3562|-6137
Paranapanema||BR|-2339|-4872
Bodegraven||NL|5208|475
Waina||CN|3321|10505
Bönen|Bonen|DE|5160|777
Şabat|Sabat|TM|4183|6013
Dixon||US|3845|-12182|California
Halwan||AE|2535|5542
Panagyurishte||BG|4250|2419
Horizontina||BR|-2763|-5431
Telgte||DE|5198|778
Žabovřesky|Zabovresky|CZ|4921|1657
Punnayūr|Punnayur|IN|1065|7600
Wenceslau Braz||BR|-2387|-4980
Schopfheim||DE|4765|782
Chipiona||ES|3674|-644
Konnūr|Konnur|IN|1620|7475
Phak Hai||TH|1446|10037
Sengés|Senges|BR|-2411|-4946
Leek||GB|5310|-202
Weir||IN|2702|7718
Narwar||IN|2564|7791
Forest Park||US|3362|-8437|Georgia
Riversdale||ZA|-3409|2126
Longmen||CN|3080|10769
Sulzbach-Rosenberg||DE|4950|1175
Ivdel’|Ivdel'|RU|6069|6042
Igusa||JP|3597|13947
Nishitawara||JP|3496|13477
Vélez|Velez|CO|601|-7367
Shitan||CN|3007|10650
Mamaroneck||US|4095|-7373
Chapada dos Guimarães|Chapada dos Guimaraes|BR|-1546|-5575
Kampung Minyak Beku||MY|180|10290
Olympic||HK|2232|11416
Mandelia||TD|1173|1524
Homewood||US|4156|-8767|Illinois
Wazīrganj|Wazirganj|IN|2821|7906
Kampung Teluk Air Tawar||MY|548|10038
Bear||US|3963|-7566
Gnago||CI|524|-580
Kakdwip||IN|2188|8819
Canto do Buriti||BR|-811|-4294
Norrtälje|Norrtaelje|SE|5976|1870
Chalatenango||SV|1404|-8894
Tamenglong||IN|2502|9349
Pueblo Nuevo||MX|2338|-10537
Magumeri||NG|1211|1283
Jhol||PK|2596|6889
Laqiyya||IL|3132|3486
Tajerouine||TN|3589|855
Gōdo|Godo|JP|3542|13660
Casarano||IT|4001|1816
Puchheim||DE|4815|1135
Melksham||GB|5137|-214
Chiroqchi||UZ|3903|6657
As Samū‘|As Samu'|PS|3140|3507
Senica||SK|4868|1737
Bayou Cane||US|2962|-9075
Cran-Gevrier||FR|4590|610
Gualán|Gualan|GT|1512|-8936
Lora del Río|Lora del Rio|ES|3766|-553
Ahigbé Koffikro|Ahigbe Koffikro|CI|541|-338
Baddomalhi||PK|3199|7466
Horsforth||GB|5384|-164
Rinkeby||SE|5939|1793
Orange||US|3009|-9374|Texas
Jalochi||IN|1816|7461
Chunghwa||KP|3886|12580
Dumbéa|Dumbea|NC|-2216|16646
Alsip||US|4167|-8774
El Retén|El Reten|CO|1061|-7427
Carouge||CH|4618|614
Lutz||US|2815|-8246
Lukulu||ZM|-1437|2324
Maholi||IN|2766|8047
Kaimur||IN|2405|8061
Mahapleu||CI|722|-793
Novopokrovskaya||RU|4596|4070
Acatlán de Osorio|Acatlan de Osorio|MX|1820|-9805
Baden||CH|4747|831
Katav-Ivanovsk||RU|5475|5820
Weil der Stadt||DE|4875|887
Sint-Andries||BE|5120|318
Discovery Bay||HK|2230|11402
Bilhaur||IN|2684|8006
Kemi||FI|6574|2456
Velika Kladuša|Velika Kladusa|BA|4518|1581
Karabulak||KZ|4491|7849
Presidente Médici|Presidente Medici|BR|-1118|-6190
Vecsés|Vecses|HU|4741|1929
Sabaudia||IT|4130|1303
Algés|Alges|PT|3870|-923
Green Haven||US|3914|-7655
Lexington||US|3582|-8025|North Carolina
Bhit Shah||PK|2581|6849
Orlovskiy||RU|4687|4205
Nové Mesto nad Váhom|Nove Mesto nad Vahom|SK|4876|1783
Nam Som||TH|1777|10219
Perdriel||AR|-3307|-6889
Bouca||CF|651|1828
Wasquehal||FR|5067|313
Roses||ES|4226|318
Mangalam||IN|1366|7946|Andhra Pradesh
Manyinga||ZM|-1342|2434
Corner Brook||CA|4895|-5795
Cabildo||CL|-3243|-7107
Raja Pur Khurd||IN|2864|7703
Padua||CO|513|-7514
Khānāpur|Khanapur|IN|1564|7451
Hässleholm|Haessleholm|SE|5616|1377
Bellwood||US|4188|-8788
M’Bahiakro|M'Bahiakro|CI|746|-434
Clydach||GB|5168|-390
Yelizavetinskaya||RU|4505|3879
Pacaraima||BR|443|-6115
Sansheng||CN|2989|10663
Hamina||FI|6057|2720
Tiruppālai|Tiruppalai|IN|998|7813
Sobradinho||BR|-1283|-3910|Bahia
Clayton||US|3565|-7846|North Carolina
Central Falls||US|4189|-7139
Rangiora||NZ|-4330|17258
Qandala||SO|1147|4987
Sironko||UG|123|3425
Tielt||BE|5100|333
Marechal Thaumaturgo||BR|-894|-7279
Sun Valley||US|3960|-11978
Mâncio Lima|Mancio Lima|BR|-761|-7290
Berrahal||DZ|3684|745
Ranau||MY|595|11666
Makabe||JP|3627|14010
Mandelieu-la-Napoule||FR|4355|694
Sukumo||JP|3293|13273
Dalaman||TR|3677|2880
Doukouya||CI|643|-556
Nimāparha|Nimaparha|IN|2006|8600
Burhar||IN|2321|8153
Deoli||IN|2065|7848|Maharashtra
Horizon City||US|3169|-10621
Devadanapatti||IN|1015|7764
Sherwood||US|4536|-12284|Oregon
Waterford||US|4134|-7214|Connecticut
Hamīrpur|Hamirpur|IN|3168|7653|Himachal Pradesh
Nikol’skoye|Nikol'skoye|RU|5970|3078
Schwalmstadt||DE|5093|922
Orinda||US|3788|-12218
Papar||MY|573|11593
La Plata||CO|239|-7589
Rio Bananal||BR|-1926|-4033
Laksar||IN|2976|7804
Al ‘Aqīq|Al 'Aqiq|SA|2065|4142|Al Bahah Region
Al ‘Aqīq|Al 'Aqiq|SA|2027|4166|Al Bahah Region
Pinole||US|3800|-12230
Helin||CN|3058|10768
Bremervörde|Bremervoerde|DE|5349|915
Budai||TW|2338|12016
Vakkam||IN|868|7677
Spoleto||IT|4274|1274
Woodbridge||US|4056|-7428
Vibo Valentia||IT|3868|1610
Ezhome||IN|1203|7528
Kajiya||JP|3507|13492
Balykshi||KZ|4707|5187
Sun City Center||US|2772|-8235
Ammainaickanur||IN|1017|7791
Rosedale||US|3932|-7652
Altamont||US|4221|-12174
Utinga||BR|-1208|-4109
East Dereham||GB|5268|93
Grafton||AU|-2968|15293
Taşova|Tasova|TR|4076|3632
Nyimba||ZM|-1456|3081
Howard||US|4454|-8809
Niu Valley||US|2128|-15774
Kęty|Kety|PL|4988|1922
Alamo||US|2618|-9812
Kos||GR|3689|2729
Ourolândia|Ourolandia|BR|-1097|-4108
Dizangué|Dizangue|CM|377|998
El Dividive||VE|948|-7073
Engaru||JP|4405|14355
Kesinga||IN|2019|8322
Wadowice||PL|4988|1949
Pariquera-Açu|Pariquera-Acu|BR|-2472|-4788
Manatí|Manati|CO|1045|-7496
Kampong Kadok||MY|600|10225
Pisz||PL|5363|2181
Kuala Kedah||MY|610|10030
Novoanninskiy||RU|5053|4267
Broadview Heights||US|4131|-8169
Upper Saint Clair||US|4034|-8008
Vendôme|Vendome|FR|4779|107
Strășeni|Straseni|MD|4714|2861
Chhaprauli||IN|2921|7717
Degema Hulk||NG|476|675
Bückeburg|Bueckeburg|DE|5226|905
Louviers||FR|4922|117
Haslett||US|4275|-8440
Sardulgarh||IN|2969|7524
Akureyri||IS|6568|-1809
Herent||BE|5091|467
Baytokay||CN|4368|8179
Khonj||IR|2789|5343
Agidel’|Agidel'|RU|5591|5393
Reinach||CH|4750|759
Gauting||DE|4807|1138
Kabūdarāhang|Kabudarahang|IR|3521|4872
Newton||US|3805|-9735|Kansas
Glassboro||US|3970|-7511
Burscheid||DE|5108|711
Santa Ana||VE|1107|-6392|Nueva Esparta
Altus||US|3464|-9933
Bandar-e Kong||IR|2660|5494
Rodas||CU|2234|-8056
Kalabahi||ID|-822|12455
Gombe||AO|-812|1429
Schifferstadt||DE|4938|838
Jämsä|Jaemsae|FI|6186|2519
Kuala Ketil||MY|560|10065
Hoopstad||ZA|-2783|2591
Maduraivayal||IN|1306|8017
Sondrio||IT|4617|987
Blythe||US|3361|-11460
Laur||PH|1559|12118
Lumphat||KH|1349|10698
Jiangluo||CN|3390|10582
Ottobrunn bei München|Ottobrunn bei Muenchen|DE|4806|1166
Silverdale||US|4764|-12269
The Peak||HK|2226|11416
Budadiri||UG|115|3433
Schneverdingen||DE|5312|979
Popasna||UA|4863|3837
Shchigry||RU|5188|3691
Izalco||SV|1374|-8967
Covington||US|4736|-12212|Washington
Ipil||PH|778|12259
Matteson||US|4150|-8771
Beaconsfield||CA|4543|-7387
Great Wyrley||GB|5266|-201
El Viso del Alcor||ES|3739|-572
Hirekerūr|Hirekerur|IN|1446|7540
Gomīshān|Gomishan|IR|3707|5408
Linguère|Linguere|SN|1540|-1512
's-Gravenzande||NL|5200|417
Tumwater||US|4701|-12291
Manzanares||ES|3900|-337
Giovinazzo||IT|4118|1667
Nesterovskaya||RU|4324|4505
Joaquín V. González|Joaquin V. Gonzalez|AR|-2511|-6413
Manshīyat al Qanāţir|Manshiyat al Qanatir|EG|3018|3111
Asagaya-minami||JP|3570|13964
Laela||TZ|-857|3205
Gujan-Mestras||FR|4464|-107
Yarm||GB|5450|-136
Old Jamestown||US|3883|-9029
Sabalpur||IN|2556|8527
Aleg||MR|1705|-1391
Corinto||NI|1248|-8717
Kōttayam|Kottayam|IN|1183|7555|Kerala
Gallipoli||IT|4006|1799
Tonggu||CN|2878|10868|Chongqing
Shoreham-by-Sea||GB|5083|-27
Shehera||IN|2295|7363
Weirton||US|4042|-8059
Shaoyun||CN|2998|10598
Mene de Mauroa||VE|1068|-7104
Kurovskoye||RU|5558|3892
Misilmeri||IT|3803|1345
Jaicós|Jaicos|BR|-736|-4114
Mezőtúr|Mezotur|HU|4700|2063
Tomar||PT|3960|-841
Chopinzinho||BR|-2586|-5252
White Oak||US|3921|-8460|Ohio
Sanary-sur-Mer||FR|4312|580
Koropí|Koropi|GR|3790|2387
Xochitepec||MX|1878|-9923
Karlebo||DK|5592|1241
Parchim||DE|5343|1185
Senlis||FR|4921|259
Rybnoye||RU|5473|3951
Burgersdorp||ZA|-3100|2633
Ogoudou||CI|590|-516
Pinner||GB|5159|-38
Qiryat Tiv‘on|Qiryat Tiv'on|IL|3271|3513
Kampung Cheng||MY|226|10222
Suriānwān|Surianwan|IN|2546|8242
Zeerust||ZA|-2554|2608
Tutong||BN|480|11465
Itaobim||BR|-1656|-4150
Papanduva||BR|-2637|-5014
Guaranésia|Guaranesia|BR|-2130|-4680
Capanema||BR|-2567|-5381|Paraná
Rijokri||IN|2851|7712
Anna||RU|5149|4042
Kadikkād|Kadikkad|IN|1067|7598
Tarumizu||JP|3148|13070
Corquín|Corquin|HN|1457|-8887
Biswanath Chariali||IN|2673|9315
Siwāni|Siwani|IN|2891|7561
Uva||RU|5699|5219
Metapán|Metapan|SV|1433|-8945
Carlisle||US|4020|-7719
Aalten||NL|5192|658
El Bauga||SD|1826|3391
Rhede||DE|5184|670
Acaponeta||MX|2249|-10536
Mineola||US|4075|-7364
Alfeld||DE|5198|982
Arese||IT|4555|908
Pidhorodnye||UA|4857|3510
Gaj||PL|5108|1704
Baijia||CN|3002|10733
Shelbyville||US|3952|-8578|Indiana
Longjing||CN|3109|10989|Chongqing
Wiset Chaichan||TH|1460|10034
Contenda||BR|-2568|-4954
Abadia de Goiás|Abadia de Goias|BR|-1676|-4944
Tullahoma||US|3536|-8621
Qabāţīyah|Qabatiyah|PS|3241|3528
Pirané|Pirane|AR|-2573|-5911
Lagawe||PH|1680|12112
Ashkez̄ar|Ashkezar|IR|3200|5421
Ozark||US|3702|-9321
Benavente||ES|4200|-568
Khai Gala||PK|3385|7383
Eeklo||BE|5119|356
Tha Ruea||TH|1457|10073
Albertville||FR|4567|639
Gröbenzell|Grobenzell|DE|4820|1137
Mandiana||GN|1063|-869
Honnavar||IN|1428|7444
Ashibetsu||JP|4351|14219
Encruzilhada||BR|-1553|-4091
Caiapônia|Caiaponia|BR|-1696|-5181
Nallıhan|Nallihan|TR|4019|3135
Mossendjo||CG|-295|1270
Limeil-Brévannes|Limeil-Brevannes|FR|4874|249
Secaucus||US|4079|-7406
Jacksonville||US|3973|-9023|Illinois
Fairwood||US|4745|-12216
Villa Ocampo||AR|-2849|-5935
Sedeh Lanjān|Sedeh Lanjan|IR|3238|5132
Torūr|Torur|IN|1758|7966
Jalladiampet||IN|1292|8021
Madison||US|4128|-7260|Connecticut
Mir Pur Turk||IN|2870|7726
Bhitarwār|Bhitarwar|IN|2579|7811
Mārupe|Marupe|LV|5691|2405
Camp Springs||US|3880|-7691
San Rafael Oriente||SV|1338|-8835
Kallukuttam||IN|819|7729
Pulai||MY|565|10090
Villa Paula de Sarmiento||AR|-3149|-6854
Guápiles|Guapiles|CR|1022|-8378
Chautāpal|Chautapal|IN|1726|7890
Marina di Massa||IT|4400|1011
José Cardel|Jose Cardel|MX|1937|-9637
Tshitereke||ZA|-2288|3049
Arang||IN|2120|8197
Rioblanco||CO|353|-7565
Kyurdarmir||AZ|4034|4816
Paillaco||CL|-4007|-7288
Jouy-le-Moutier||FR|4901|204
Bashanet||TZ|-423|3542
Prestatyn||GB|5334|-341
Barcelos||PT|4153|-862
Brezina||DZ|3310|126
Jiaogong||CN|3357|10465
Kihangara||TZ|-258|3335
Ronkonkoma||US|4082|-7314
Sokółka|Sokolka|PL|5341|2350
Sung Wong Toi||HK|2232|11419
Menzel Abderhaman||TN|3724|986
Saco||US|4350|-7044
Maple Shade||US|3995|-7499
Eselsberg||DE|4841|995
Bronte||IT|3779|1483
Puerto El Triunfo||SV|1328|-8855
Hawthorne||US|4095|-7415|New Jersey
Gangjia||CN|3022|10750
Cosquín|Cosquin|AR|-3125|-6447
Itatinga||BR|-2310|-4862
Marmande||FR|4450|17
Fresno||US|2954|-9545|Texas
East Massapequa||US|4067|-7344
Jirkov||CZ|5050|1345
Amherst Center||US|4238|-7252
Montrose||US|3848|-10788
Värnamo|Vaernamo|SE|5719|1404
Peterhead||GB|5751|-178
Malanday||PH|1472|12096|Central Luzon
Dharmkot||IN|3095|7523
General Belgrano||AR|-3577|-5849
Kampar||MY|430|10115
Point Fortin||TT|1017|-6168
Kirandul||IN|1864|8126
Gerlingen||DE|4880|906
Guaratinga||BR|-1658|-3978
Cesário Lange|Cesario Lange|BR|-2323|-4795
Kui Buri||TH|1208|9985
Kothakota||IN|1638|7794
Katangi||IN|2344|7980|Madhya Pradesh
Mtwango||TZ|-902|3480
Pułtusk|Pultusk|PL|5270|2108
Āmlāgora|Amlagora|IN|2285|8734
Vynnyky||UA|4982|2414
El Goloso||ES|4055|-370
Marion Oaks||US|2901|-8218
Villabate||IT|3808|1344
Brownwood||US|3171|-9899
Southbridge||US|4208|-7203
Monte Llano||DO|1973|-7060
Rémire-Montjoly|Remire-Montjoly|GF|492|-5227
Samho-rodongjagu||KP|3995|12787
Zeewolde||NL|5233|554
Karthikappally||IN|926|7645
Mukamira||RW|-161|2950
Nootdorp||NL|5204|440
Yatağan|Yatagan|TR|3734|2814
Deerfield||US|4217|-8784
Puçol|Pucol|ES|3962|-30
Pyskowice||PL|5040|1863
Royan||FR|4563|-103
Castaic||US|3449|-11862
Moaña|Moana|ES|4228|-874
Aizu-misato Machi||JP|3741|13981
Oulmes||MA|3343|-600
Amargaḍhi̇̄|Amargadhi|NP|2930|8058
Ghanzi||BW|-2170|2165
Laupheim||DE|4823|988
Heusenstamm||DE|5006|880
Arita||JP|3318|12990
Aoulouz||MA|3067|-818
Maurepas||FR|4876|193
Saratok||MY|173|11133
Conceição|Conceicao|BR|-756|-3851
Ennis||US|3233|-9663
Fanipol||BY|5375|2733
Ellensburg||US|4700|-12055
Anshing||IN|2004|7732
São Tiago de Custoias|Sao Tiago de Custoias|PT|4120|-863
Likisá|Likisa|TL|-859|12534
Columbia City||US|4756|-12228
Leposaviq||XK|4310|2080
Claremore||US|3631|-9562
Maatmeur||TN|3575|1069
Zubia||ES|3712|-358
Filiaşi|Filiasi|RO|4455|2352
Yahotyn||UA|5028|3176
Pruzhany||BY|5255|2445
Morales||GT|1547|-8884
Yoichi||JP|4320|14077
Kruisfontein||ZA|-3400|2473
Lauchhammer||DE|5149|1377
Parīchhatgarh|Parichhatgarh|IN|2898|7793
Waukee||US|4161|-9389
Enugu-Ezike||NG|698|746
Jasmine Estates||US|2829|-8269
Digne-les-Bains||FR|4409|623
Tiruvattār|Tiruvattar|IN|833|7727
Melville||US|4079|-7342
Barão de Grajaú|Barao de Grajau|BR|-676|-4302
Žatec|Zatec|CZ|5033|1355
Kesariyā|Kesariya|IN|2635|8487
Petworth||US|3895|-7702
Bhor||IN|1815|7384
Jaguaripe||BR|-1311|-3890
São Raimundo das Mangabeiras|Sao Raimundo das Mangabeiras|BR|-702|-4548
Dorval||CA|4545|-7375
Silla||ES|3936|-41
Kadachira||IN|1184|7545
Gorgonzola||IT|4553|941
Middleton||US|4310|-8950
Abuko||GM|1340|-1666
Şemdinli|Semdinli|TR|3731|4457
Kulpahār|Kulpahar|IN|2532|7964
Gostynin||PL|5243|1946
Mougins||FR|4360|700
Hook||GB|5137|-31
Bartow||US|2790|-8184
Punjai Puliyampatti||IN|1135|7717
Khariar Road||IN|2090|8251
Kunnimangalam||IN|1207|7524
Iijima||JP|3609|13636
Sylvania||US|4172|-8371
Nghèn|Nghen|VN|1845|10578
Baoxing||CN|2962|10569
Pedroso||PT|4141|-875
Mengman||CN|2232|10089
Rio Rico||US|3147|-11098
Sanxi||CN|3113|11009
Parnamirim||BR|-809|-3958|Pernambuco
Benthuizen||NL|5208|454
So Uk||HK|2234|11416
Murray||US|3661|-8831|Kentucky
Den’enchōfu|Den'enchofu|JP|3560|13967
Tatsuno||JP|3598|13800|Nagano
Riosucio||CO|542|-7570
Antonina||BR|-2543|-4871
Arlington||US|4820|-12213|Washington
Challans||FR|4685|-188
North Druid Hills||US|3382|-8431
Vorgashor||RU|6758|6379
Matías Romero Avendaño|Matias Romero Avendano|MX|1688|-9504
Vilar de Andorinho||PT|4111|-859
Brookfield||US|4182|-8785|Illinois
North Bay Shore||US|4075|-7326
Sélestat|Selestat|FR|4826|745
Kharsia||IN|2199|8310
Nahorkatiya||IN|2729|9533
Sarayköy|Saraykoey|TR|3792|2893
Diyadin||TR|3954|4367
Dīzīcheh|Dizicheh|IR|3239|5151
Burlata||ES|4283|-162
Torhout||BE|5107|310
Mont-Royal||CA|4552|-7365
Alzenau in Unterfranken||DE|5009|906
Avon||US|4181|-7283|Connecticut
Harmanli||BG|4193|2590
Milledgeville||US|3308|-8323
Garches||FR|4884|218
Matiari||PK|2560|6845
Mulgund||IN|1528|7552
Khilchipur||IN|2404|7658
Beloeil||CA|4557|-7321
Cesenatico||IT|4420|1240
São João da Talha|Sao Joao da Talha|PT|3882|-910
Stillwater||US|4506|-9281|Minnesota
Al Khawr||QA|2568|5151
Finsterwalde||DE|5163|1371
Židenice|Zidenice|CZ|4920|1665
Terra Santa||BR|-210|-5649
Ayacucho||AR|-3715|-5849
Al Fuḩayş|Al Fuhays|JO|3200|3578
Āb Pakhsh|Ab Pakhsh|IR|2936|5107
Cabaceiras do Paraguaçu|Cabaceiras do Paraguacu|BR|-1254|-3919
Balboa||CO|204|-7722
Kansāpur|Kansapur|IN|3015|7727
Japaratuba||BR|-1059|-3694
Shimokizukuri||JP|4082|14038
Cortland||US|4260|-7618
Lagoa Formosa||BR|-1878|-4641
Cusano||IT|4555|918
Plunge||LT|5591|2184
Eyl||SO|798|4982
Shirati||TZ|-113|3398
Si Mahosot||TH|1389|10141
Sabie||ZA|-2510|3078
Chavuma||ZM|-1307|2268
Suhe||CN|3406|10522
Gavar||AM|4035|4512
Montanha||BR|-1813|-4036
Fakfak||ID|-292|13230
Tal’menka|Tal'menka|RU|5382|8357
Beshkent||UZ|3882|6565
Augusta||US|4431|-6978|Maine
Kampung Baru Ulu Melaka||MY|635|9979
Tonantins||BR|-287|-6780
Pietrasanta||IT|4396|1023
Skhodnya||RU|5595|3730
Somandepalle||IN|1401|7761
Pancas||BR|-1923|-4085
Qiemo||CN|3813|8553
Sriramnagar||IN|1828|8353|Andhra Pradesh
Gummidipundi||IN|1341|8011
Koāth|Koath|IN|2533|8426
Martūru|Marturu|IN|1017|7643
Manismata||ID|-247|11103
Manga||BR|-1476|-4393
Jiaping||CN|2899|10635
Boiro||ES|4265|-888
Azeitão|Azeitao|PT|3852|-901
Laukaa||FI|6241|2595
Manchar||IN|1900|7394
Konstantinovsk||RU|4758|4109
Korsimoro||BF|1283|-107
Shāhpur|Shahpur|IN|2935|7755|Uttar Pradesh
Bang Krathum||TH|1658|10030
Berea||US|4137|-8185
Capitol Riverfront||US|3888|-7700
Mārahra|Marahra|IN|2774|7857
Jessore Cantonment||BD|2318|8918
Changloon||MY|643|10043
Twinsburg||US|4131|-8144
Wantagh||US|4068|-7351
Chilly-Mazarin||FR|4871|232
Bourg-la-Reine||FR|4878|232
Ilembula||TZ|-890|3458
Krasyliv||UA|4965|2697
Jojutla||MX|1861|-9918
Mundgod||IN|1497|7504
Mo i Rana||NO|6631|1414
Sierpc||PL|5286|1967
Chicholi||IN|2147|7970|Maharashtra
Bhati||IN|2843|7723
Otegen Batyra||KZ|4342|7702
Dongobesh||TZ|-407|3538
Langen||DE|5361|860|Lower Saxony
Équeurdreville-Hainneville|Equeurdreville-Hainneville|FR|4965|-165
West Hempstead||US|4070|-7365
Oschersleben||DE|5203|1123
Sant'Antonio Abate||IT|4072|1454
Mālvan|Malvan|IN|1606|7346
Mangnai Zhen||CN|3839|9016
Guazacapán|Guazacapan|GT|1407|-9042
Capoeiras||BR|-873|-3663
Humberstone||GB|5265|-109
Pahāsu|Pahasu|IN|2817|7806
Ansonia||US|4135|-7308
Troy||US|3181|-8597|Alabama
Jocotepec||MX|2029|-10343
Kowloon Tong||HK|2233|11418
Cournon-d'Auvergne||FR|4574|320
Maliuzui||CN|2969|10694
Kimbe||PG|-555|15014
Urrao||CO|632|-7613
Dashun||CN|2957|10705
Lateri||IN|2406|7741
Kampung Kupang||MY|564|10085
Valencia||EC|-95|-7936
Varzelândia|Varzelandia|BR|-1570|-4403
Mayfield Heights||US|4152|-8146
Tādikombu|Tadikombu|IN|1044|7795
Yāfā|Yafa|IL|3269|3528
Chhipa Barod||IN|2462|7671
Nakhl-e Taqī|Nakhl-e Taqi|IR|2750|5259
Laurel||US|3169|-8913|Mississippi
South Elmsall||GB|5360|-128
Akbarpur||IN|2638|7995|Uttar Pradesh
Cuautepec||MX|2004|-9831
Lagoa da Canoa||BR|-983|-3674
Maithon||IN|2378|8681
Dzüünharaa|Dzuunharaa|MN|4885|10646
Matiri||TZ|-1075|3490
Chhiri||IN|2038|7294
Syosset||US|4083|-7350
Juan de Acosta||CO|1083|-7503
Trzebinia||PL|5016|1947
Nunungan||PH|782|12396
Miyako||JP|3370|13092|Fukuoka
Porto Acre||BR|-959|-6753
Itapororoca||BR|-683|-3525
Rānīpur|Ranipur|IN|2525|7906
Mallasamudram||IN|1149|7803
Zhendong||CN|3119|10840
Golders Green||GB|5158|-20
Ishikawa||JP|3715|14045|Fukushima
Las Rosas||MX|1637|-9237
Manturovo||RU|5833|4476
Ascención de Guarayos|Ascencion de Guarayos|BO|-1589|-6319
Kari||NG|1125|1056
Alliston||CA|4415|-7987
Slyudyanka||RU|5166|10371
Brook Park||US|4140|-8180
Cocos||BR|-1418|-4453
Borna||DE|5112|1250
Ystad||SE|5543|1382
Dingolfing||DE|4864|1249
Komárom|Komarom|HU|4774|1812
Union Hill-Novelty Hill||US|4768|-12203
Malacky||SK|4844|1702
Siu Sai Wan Estate||HK|2226|11425
Aalter||BE|5109|345
Pastos Bons||BR|-660|-4408
Thorold||CA|4312|-7920
Gadhra||IN|2275|8625
Tuohula||CN|3724|7969
Mirfield||GB|5367|-170
Horizon Hills||MY|146|10365
Moyo||UG|366|3172
Butemba||UG|116|3161
Erlanger||US|3902|-8460
Solsumba||IN|2016|7279
Park View||US|3893|-7702
San José de Colinas|San Jose de Colinas|HN|1504|-8830
South Burlington||US|4447|-7317
Fredonia||CO|593|-7567
São Gabriel|Sao Gabriel|BR|-1123|-4188|Bahia
Tamazula de Gordiano||MX|1968|-10325
Bailén|Bailen|ES|3810|-378
Staroshcherbinovskaya||RU|4663|3866
Jwaneng||BW|-2460|2473
Hellerup||DK|5573|1257
Chāndūr Bāzār|Chandur Bazar|IN|2124|7775
El Paraíso|El Paraiso|HN|1387|-8655
Sompeta||IN|1894|8458
Emsworth||GB|5085|-94
Gangāpur|Gangapur|IN|2522|7426|Rajasthan
Chanod||IN|2035|7293
Banūr|Banur|IN|3055|7672
Fossano||IT|4455|772
Niquero||CU|2005|-7758
Sai Wan Ho||HK|2228|11422
Gürgentepe|Guergentepe|TR|4079|3760
Shushenskoye||RU|5332|9194
Gioia Tauro||IT|3843|1590
Quispamsis||CA|4542|-6595
Zaprešić|Zapresic|HR|4586|1581
Takenotsuka||JP|3579|13980
Montignies-sur-Sambre||BE|5040|448
Presidente Olegário|Presidente Olegario|BR|-1842|-4642
Serrita||BR|-793|-3930
Casa de Oro-Mount Helix||US|3276|-11697
Villa Rica||CO|251|-7685
Embi||KZ|4883|5815
Paranda||IN|1826|7546
Sunchales||AR|-3094|-6156
Epitaciolândia|Epitaciolandia|BR|-1103|-6874
Shādīpur Julāna|Shadipur Julana|IN|2912|7641
Relau||MY|533|10028
Langley Park||US|3899|-7698
Maqanshy||KZ|4678|8202
Magole||TZ|-638|3737
Sumag||PH|1060|12292
Brigham City||US|4151|-11202
Kaqun||CN|3798|7687
Lahnstein||DE|5030|762
Aberystwyth||GB|5242|-408
Rakkiyapālaiyam|Rakkiyapalaiyam|IN|1111|7694
So Uk Estate||HK|2234|11416
Latri Sabiji||GM|1341|-1668
Torgau||DE|5156|1300
Vyselki||RU|4558|3966
Kammivapettai||IN|1175|7975
Marechal Floriano||BR|-2041|-4068
Oswestry||GB|5286|-305
Altônia|Altonia|BR|-2387|-5390
Amod||IN|2199|7287
Thomasville||US|3084|-8398|Georgia
Cruz Machado||BR|-2602|-5135
Groesbeek||NL|5178|594
Rangāpāra|Rangapara|IN|2684|9267
Nanauta||IN|2971|7742
Enkhuizen||NL|5270|529
Raybag||IN|1649|7477
Chaville||FR|4881|219
Dillingen an der Donau||DE|4858|1050
Fairmont||US|3949|-8014
Shekou||CN|2249|11392
Fairhope||US|3052|-8790
Calella||ES|4161|265
Dongjia||CN|3022|10771
Compostela||PH|1046|12401|Central Visayas
Huby||PL|5109|1704
Idhnā|Idhna|PS|3156|3497
Bad Münder am Deister|Bad Muender am Deister|DE|5220|946
Kundgol||IN|1526|7525
Neuilly-Plaisance||FR|4886|251
Murbād|Murbad|IN|1925|7339
Warah||PK|2745|6780
Bonneuil-sur-Marne||FR|4877|248
Tiruvankod||IN|825|7730
Lonand||IN|1804|7419
Koga||JP|3386|13069|Fukuoka
Pedra Preta||BR|-1662|-5447
Una||IN|3146|7627|Himachal Pradesh
Mission Hill||US|4233|-7111
Fukura||JP|3426|13472
San Marcelino||PH|1497|12016
Chuhar Jamali||PK|2439|6799
Picuí|Picui|BR|-651|-3635
Tak Long Estate||HK|2233|11420
Greater Upper Marlboro||US|3883|-7675
Frederickson||US|4710|-12236
Sarstedt||DE|5223|985
Guadix||ES|3730|-314
Mátészalka|Mateszalka|HU|4796|2232
São Benedito do Rio Preto|Sao Benedito do Rio Preto|BR|-333|-4353
Sinda||ZM|-1421|3176
Lerdo de Tejada||MX|1863|-9552
Belém de São Francisco|Belem de Sao Francisco|BR|-875|-3897
Lobakuya||CI|509|-634
Mohács|Mohacs|HU|4599|1869
Pocinhos||BR|-708|-3606
Schwalbach||DE|4930|682
Phan Thong||TH|1347|10109
Keng Hau||HK|2237|11417
Aroeiras||BR|-755|-3571
Frontera Comalapa||MX|1566|-9214
Choghādak|Choghadak|IR|2899|5104
Varnāmkhvāst|Varnamkhvast|IR|3236|5138
Cariús|Carius|BR|-654|-3950
Villanueva||CO|1061|-7298|La Guajira Department
Utazu||JP|3430|13382
Zastron||ZA|-3030|2708
Bur Dubai||AE|2526|5530
Bad Dürkheim|Bad Duerkheim|DE|4946|817
Kungsbacka||SE|5749|1208
Pālda|Palda|IN|2268|7589
Horwich||GB|5360|-255
Lezhë|Lezhe|AL|4178|1964
Pijnacker||NL|5202|443
Iselin||US|4058|-7432
Samraong||KH|1418|10352
Suwanee||US|3405|-8407
Whitehall||US|3997|-8289
Lancing||GB|5083|-32
Varto||TR|3917|4145
Rutherford||US|4083|-7411
Islip||US|4073|-7321
Andéranboukan|Anderanboukan|ML|1543|302
Haldaur||IN|2929|7828
Arcelia||MX|1832|-10028
Kalininsk||RU|5150|4448
Radeberg||DE|5111|1391
Cantá|Canta|BR|261|-6060
Srirāmpur|Srirampur|IN|2295|8802
Montevarchi||IT|4353|1157
Monselice||IT|4524|1175
Sorgues||FR|4401|487
Morales||CO|828|-7387|Bolívar
Wieliczka||PL|4999|2006
Peshtera||BG|4203|2430
Forest Park||US|3929|-8450|Ohio
Asni||MA|3125|-798
Neiba||DO|1849|-7142
Un Chau Estate||HK|2234|11416
Westminster||US|3958|-7700|Maryland
Gulu||CN|2984|10674|Chongqing
Weiwu'eryuqiwen||CN|4376|8186
Édessa|Edessa|GR|4080|2205
Māndvi|Mandvi|IN|2126|7330|Gujarat
Sinmak||KP|3842|12623
Międzyrzecz|Miedzyrzecz|PL|5244|1558
Vence||FR|4372|711
San Mariano||PH|750|12600
Lam Tin||HK|2231|11424
New Glasgow||CA|4558|-6265
Valabhīpur|Valabhipur|IN|2189|7188
Casavatore||IT|4090|1428
Kardhān|Kardhan|IN|3032|7687
Glugor||MY|537|10031
Neftçala|Neftcala|AZ|3938|4925
Kalāyat|Kalayat|IN|2968|7626
Tongle||CN|2946|10720
Bacuri||BR|-173|-4514
Frankfort||US|4150|-8785|Illinois
Xico||MX|1942|-9701|Veracruz
Niles||US|4118|-8077|Ohio
Balaklava||UA|4451|3360
Shuanglong||CN|3119|10988|Chongqing
Bronnitsy||RU|5542|3826
Calafat||RO|4399|2293
Juan Aldama||MX|2884|-10591|Chihuahua
Kurumathur||IN|1204|7541
Kim||IN|2140|7293
Cuiyun||CN|2969|10659
Stroitel||RU|5079|3648
Mamsapuram||IN|950|7759
Beroroha||MG|-2167|4517
Merlimau||MY|214|10243
Las Varillas||AR|-3187|-6272
Oshima||JP|3699|13677
Ribeirão Branco|Ribeirao Branco|BR|-2422|-4877
Mangattidam||IN|1184|7554
Huanta||PE|-1293|-7425
Sanharó|Sanharo|BR|-836|-3657
Ārt Khwājah|Art Khwajah|AF|3709|6948
Vellmar||DE|5136|948
Silvāni|Silvani|IN|2330|7844
Ballincollig||IE|5188|-858
Seara||BR|-2715|-5231
Marshfield||US|4467|-9017
Le Plessis-Trévise|Le Plessis-Trevise|FR|4881|257
Vanino||RU|4910|14025
Carlos Chagas||BR|-1770|-4077
Tillsonburg||CA|4286|-8073
Myenigon||MM|1681|9614
Rokugō|Rokugo|JP|3942|14055
Eastwood||GB|5300|-130
Lorton||US|3870|-7723
Panlong||CN|3064|10785|Chongqing
Guará|Guara|BR|-2043|-4782|São Paulo
Tyāgadurgam|Tyagadurgam|IN|1174|7908
Seputeh||MY|312|10168
Hrubieszów|Hrubieszow|PL|5081|2389
Néa Erythraía|Nea Erythraia|GR|3809|2382
Dourbali||TD|1181|1587
Mairi||BR|-1171|-4015
Whakatane||NZ|-3796|17699
Talitsa||RU|5701|6373
Freudenberg||DE|5090|787
Agryz||RU|5652|5299
Saylac||SO|1135|4347
Rwiimi||UG|38|3023
Toshloq||UZ|4048|7177
Khārupatia|Kharupatia|IN|2652|9215
Bredasdorp||ZA|-3453|2004
Apengjiang||CN|2915|10874
Befandriana||MG|-1526|4854
Khon Buri||TH|1453|10225
Bar-le-Duc||FR|4877|516
Nangwa||TZ|-447|3545
Sachsenheim||DE|4896|906
Galich||RU|5838|4235
Morristown||US|4080|-7448|New Jersey
Lom||BG|4383|2324
Eslöv|Esloev|SE|5584|1330
La Paragua||VE|683|-6333
Tonggu||CN|3093|10973|Chongqing
Bormujos||ES|3737|-607
Seynod||FR|4589|609
Hinche||HT|1914|-7201
Palappallam||IN|821|7725
Szamotuły|Szamotuly|PL|5261|1658
Rivière-du-Loup|Riviere-du-Loup|CA|4783|-6954
Haji Shah||PK|3388|7233
Mugina||RW|-211|2994
Tutume||BW|-2049|2703
Kokyar||CN|3682|8163
San Miguel||PH|1544|12060|Central Luzon
Csongrád|Csongrad|HU|4671|2014
Peacehaven||GB|5079|-1
Łask|Lask|PL|5159|1913
Pālaiyampatti|Palaiyampatti|IN|954|7810
Lei Tung Estate||HK|2224|11416
Rodeo del Medio||AR|-3299|-6869
Yinping||CN|3054|10758
Palencia||GT|1467|-9036
Pitt Meadows||CA|4922|-12269
Santa Iria da Azóia|Santa Iria da Azoia|PT|3884|-910
Marquard||ZA|-2866|2743
İncirliova|Incirliova|TR|3785|2772
Gautier||US|3039|-8861
Serasa||BN|502|11506
Kaset Wisai||TH|1566|10358
Bourbonnais||US|4115|-8789
Goodings Grove||US|4163|-8793
Oyama||JP|3536|13900|Shizuoka
Tarko-Sale||RU|6492|7777
Nadim Tiruvuru||IN|1711|8061
Schramberg||DE|4822|839
Catamayo||EC|-399|-7936
West Molesey||GB|5140|-38
East Molesey||GB|5140|-35
Ischia||IT|4074|1395
Longchang||CN|2667|10792
Jadugora||IN|2265|8636
Mitry-Mory||FR|4898|262
Pizarro||CO|495|-7736
Carvin||FR|5049|296
Durgāpur|Durgapur|IN|2001|7930|Maharashtra
Bhoom||IN|1846|7566
Bhadaur||IN|3048|7533
Limay||FR|4900|174
Kristinehamn||SE|5931|1411
Palmi||IT|3836|1585
Turinsk||RU|5805|6370
Morros||BR|-286|-4404
Aue||DE|5059|1271
Driebergen-Rijsenburg||NL|5205|528
Zākīyah|Zakiyah|SY|3333|3616
Matipó|Matipo|BR|-2028|-4234
Chandili||IN|1925|8341
Half Way Tree||JM|1801|-7680
Ciyun||CN|2908|10621
Mennzel Bou Zelfa||TN|3668|1058
Douar Tindja||TN|3717|975
Valday||RU|5798|3325
Barysh||RU|5365|4713
Macomb||US|4046|-9067
Garuva||BR|-2603|-4886
Phalauda||IN|2919|7783
Una||BR|-1529|-3908
Konz||DE|4970|658
Starodub||RU|5259|3276
Chigiri||RU|5034|12751
Morro da Fumaça|Morro da Fumaca|BR|-2865|-4921
Hudiyuzi||CN|4393|8141
Lachi||PK|3338|7134
La Flèche|La Fleche|FR|4770|-8
Torquay||AU|-3833|14433
Bānk|Bank|IN|2270|7580
San Diego||CO|1033|-7318
Ebilassokro||CI|638|-335
Castiglione delle Stiviere||IT|4539|1049
Reni||UA|4545|2828
Nuofu||CN|2222|9970
Harpālpur|Harpalpur|IN|2529|7933
Galappo||TZ|-427|3585
Daimiel||ES|3907|-361
Pueblo Nuevo||VE|1195|-6992
Hoogstraten||BE|5140|476
Point Pleasant||US|4008|-7407
San Mauro Torinese||IT|4510|777
Naarden||NL|5230|516
El Pao||VE|964|-6813
San Bartolomé|San Bartolome|ES|2900|-1361
El Reno||US|3553|-9796
Kelaat Mgouna||MA|3125|-613
Ban Bang Bamru||TH|1378|10048
Cafarnaum||BR|-1169|-4147
Qaţanā|Qatana|SY|3344|3608
Balta||UA|4794|2962
Taftan||PK|2895|6159
Chowchilla||US|3712|-12026
Mead Valley||US|3383|-11730
Santa Rosa Jáuregui|Santa Rosa Jauregui|MX|2074|-10045
Winschoten||NL|5314|703
Khao Yoi||TH|1324|9982
Puerto Natales||CL|-5173|-7251
Marktoberdorf||DE|4778|1062
Anicuns||BR|-1646|-4996
Goroka||PG|-608|14539
Cernavodă|Cernavoda|RO|4434|2803
Qianhu||CN|3480|10558
Plaisance-du-Touch||FR|4357|130
Hyattsville||US|3896|-7695
Jorat||AZ|4057|4971
Isle of Lewis||GB|5822|-639
Buikwe||UG|34|3301
Hoang Cau||VN|2102|10583
Shumikha||RU|5523|6329
Rawmarsh||GB|5346|-134
Driekoppies||ZA|-2570|3156
Meise||BE|5094|433
Potirendaba||BR|-2104|-4938
Janūb as Surrah|Janub as Surrah|KW|2927|4798
Rāmpura|Rampura|IN|2447|7544|Madhya Pradesh
Jogipet||IN|1784|7807
Cayey||PR|1811|-6617
FELDA Chini||MY|337|10294
Happy Valley||US|4545|-12253
Kalynivka||UA|4946|2852
Quaregnon||BE|5044|387
Illingen||DE|4937|705
Karasuyama||JP|3665|14015
Szczepin||PL|5112|1701
Schkeuditz||DE|5140|1222
Colina||BR|-2071|-4854
Colomoncagua||HN|1395|-8828
Trudovoye||RU|4330|13208
La Chapelle-sur-Erdre||FR|4730|-155
Alang||IN|2140|7218
Badīyah|Badiyah|OM|2245|5880
Kherāmeh|Kherameh|IR|2950|5331
Kalabo||ZM|-1499|2268
Kolkhozobod||TJ|3759|6866
Barkā Kānā|Barka Kana|IN|2362|8547
Mirangaba||BR|-1095|-4058
Volochysk||UA|4954|2621
Qaşr-e Shīrīn|Qasr-e Shirin|IR|3452|4558
Lālī|Lali|IR|3233|4909
Malgrat de Mar||ES|4165|274
Haibara-akanedai||JP|3453|13595
Hemmingen||DE|5231|972
Avion||FR|5041|283
Bedlington||GB|5513|-159
Ūttangarai|Uttangarai|IN|1227|7854
Deshnoke||IN|2780|7334
Mölln|Moelln|DE|5362|1069
Mukandgarh||IN|2795|7522
Chicholi||IN|2127|7912|Maharashtra
Onalaska||US|4388|-9124
Alcântara|Alcantara|BR|-240|-4442
Sāvli|Savli|IN|2256|7322
Hostomel||UA|5057|3027
Tondi||IN|974|7902
Wadgassen||DE|4927|678
Taft||IR|3174|5420
Sant Quirze del Vallès|Sant Quirze del Valles|ES|4153|208
Comodoro||BR|-1366|-5979
Round Lake||US|4235|-8809
Kannapuram||IN|1198|7530
Oskū|Osku|IR|3792|4612
Itá|Ita|PY|-2550|-5737
Thoen||TH|1761|9922
Stafford||US|2962|-9556
Cafelândia|Cafelandia|BR|-2462|-5332|Paraná
Pilar||AR|-3168|-6388|Cordoba
Pottanūr|Pottanur|IN|1111|7799
Padampur||IN|2971|7363|Rajasthan
Uckfield||GB|5097|10
Ovar||PT|4086|-863
Cubal do Lumbo||AO|-1231|1413
Quezon||PH|1555|12081|Central Luzon
Yorkville||US|4164|-8845
Pastavy||BY|5512|2683
Águas Formosas|Aguas Formosas|BR|-1708|-4094
Gubbi||IN|1331|7694
Winchester||US|3799|-8418|Kentucky
North Ogden||US|4131|-11196
Babor||DZ|3649|554
Narlıca|Narlica|TR|3624|3621
Unchahra||IN|2438|8078
Bensenville||US|4196|-8794
Orzesze||PL|5016|1878
Baroda||IN|2550|7665
Astrea||CO|950|-7398
Khali Kachigam||IN|2038|7287
Nāmrup|Namrup|IN|2719|9532
Kyakhta||RU|5035|10645
Katerero||TZ|-140|3173
Neral||IN|1902|7332
Erémankono|Eremankono|CI|593|-502
Sirgittī|Sirgitti|IN|2205|8215
Nyakabindi||TZ|-263|3398
Mandapam||IN|928|7912
Along||IN|2817|9480
Annonay||FR|4524|467
Traunstein||DE|4787|1264
Larne||GB|5485|-582
Noto||IT|3689|1507
Turar Ryskulov||KZ|4253|7035
Hillegom||NL|5229|458
Forney||US|3275|-9647
Darazo||NG|1100|1041
Beni Amrane||DZ|3667|359
Sulejówek|Sulejowek|PL|5225|2127
Kamogatachō-kamogata|Kamogatacho-kamogata|JP|3454|13359
Nezlobnaya||RU|4412|4340
Monsey||US|4111|-7407
Governador Edison Lobão|Governador Edison Lobao|BR|-575|-4736
Santa Elena||AR|-3094|-5979
Saint Andrews||GB|5634|-280
Kitagata||JP|3543|13668
Méchouar-Kasba|Mechouar-Kasba|MA|3160|-799
El Alia||TN|3717|1003
Fern Creek||US|3816|-8559
Guisa||CU|2026|-7654
Al Ḩammām|Al Hammam|EG|3085|2939
San José de los Olvera|San Jose de los Olvera|MX|2055|-10042
Kotā|Kota|IN|2230|8202|Chhattisgarh
Santa Cruz del Norte||CU|2315|-8192
Wushipai||CN|2252|11391
Formoso do Araguaia||BR|-1180|-4953
Aburi||GH|585|-17
Malakhovka||RU|5565|3802
Non Sung||TH|1518|10226
Shenandoah||US|3040|-9100
Quitandinha||BR|-2587|-4950
Honjō|Honjo|JP|3198|13133|Miyazaki
Złotów|Zlotow|PL|5336|1704
Buhuşi|Buhusi|RO|4672|2670
Kaitang||CN|2672|10813
Myyrmäki|Myyrmaeki|FI|6027|2485
General Mamerto Natividad||PH|1560|12105
Kinel’-Cherkassy|Kinel'-Cherkassy|RU|5347|5149
Inhapi||BR|-922|-3775
El Dorado||US|3321|-9267
Reriutaba||BR|-414|-4058
Ban Tak||TH|1704|9908
Minakami||JP|3669|13899
Casamassima||IT|4096|1692
Trenton||US|4214|-8318|Michigan
Curacaví|Curacavi|CL|-3340|-7113
Santa Rosa||CO|1044|-7537
Gálvez|Galvez|AR|-3203|-6122
Löbau|Loebau|DE|5110|1467
Jussara||BR|-1586|-5087|Goiás
Moram||IN|1779|7647
Tsukawaki||JP|3328|13116
Gazipaşa|Gazipasa|TR|3627|3232
Ashtabula||US|4187|-8079
Pirapora do Bom Jesus||BR|-2340|-4700
Avtury||RU|4316|4600
Cluain Meala||IE|5236|-770
Kādīpur|Kadipur|IN|2877|7716
Baependi||BR|-2196|-4489
Natchitoches||US|3176|-9309
Donauwörth|Donauwoerth|DE|4872|1078
Mitake||JP|3542|13713
Olten||CH|4735|790
Rufino||AR|-3426|-6271
Chhoti Sādri|Chhoti Sadri|IN|2438|7470
Vāzhakulam|Vazhakulam|IN|1009|7642
Solonópole|Solonopole|BR|-573|-3901
Clydesdale||ZA|-3030|2994
Braniewo||PL|5438|1982
Vila Franca de Xira||PT|3896|-899
Köping|Koeping|SE|5951|1599
Borikhan||LA|1856|10373
Cudahy||US|4296|-8786|Wisconsin
Montecristi||EC|-105|-8066
Fort Gloster||IN|2250|8818
Seppa||IN|2736|9304
Betroka||MG|-2327|4608
Saladas||AR|-2826|-5862
Majhiāon Kalān|Majhiaon Kalan|IN|2432|8382
Thākurganj|Thakurganj|IN|2643|8813
Alblasserdam||NL|5187|466
Cotoca||BO|-1782|-6305
Barus||ID|201|9840
Dover||US|4088|-7456|New Jersey
Weißenburg in Bayern|Weissenburg in Bayern|DE|4903|1097
Ottawa||US|4135|-8884
Naldurg||IN|1782|7628
Batalha||BR|-968|-3712|Alagoas
Thāsra|Thasra|IN|2280|7321
Niapidou||CI|535|-606
Lingquan||CN|4941|11768
Shafter||US|3550|-11927
Amaraji||BR|-838|-3545
Bada Malhera||IN|2456|7931
Fujioka||JP|3625|13965|Tochigi
Konstantynów Łódzki|Konstantynow Lodzki|PL|5175|1933
Tlaquiltenango||MX|1863|-9916
Say||NE|1310|237
Kākori|Kakori|IN|2687|8079
Ronchin||FR|5060|309
Mansfield Woodhouse||GB|5316|-119
Kanaishima||JP|3534|13912
Shaoyu||CN|3406|10537
Guchang||CN|2949|10559
Cheranmahadevi||IN|868|7757
Alangāyam|Alangayam|IN|1262|7875
Peraía|Peraia|GR|4050|2293
Emali||KE|-208|3747
Dabakala||CI|836|-443
Bangor||GB|5323|-413|Wales
Mouyondzi||CG|-399|1393
Al Qiţena|Al Qitena|SD|1486|3237
Mauguio||FR|4362|401
Bonnyrigg||GB|5587|-311
Drunen||NL|5169|513
Apatin||RS|4567|1898
Midlothian||US|3751|-7765|Virginia
Ibipeba||BR|-1164|-4201
Danzi||CN|3086|10801
Rāmjībanpur|Ramjibanpur|IN|2283|8761
Aguaytía|Aguaytia|PE|-904|-7551
Mount Isa||AU|-2073|13950
Dārchulā|Darchula|NP|2983|8055
Jiuchao||CN|2609|10877
Wenquan||CN|3465|10505|Gansu
Santa Brígida|Santa Brigida|ES|2803|-1550
Laudio / Llodio|Llodio|ES|4314|-296
Chennevières-sur-Marne|Chennevieres-sur-Marne|FR|4880|254
Riachão do Dantas|Riachao do Dantas|BR|-1107|-3772
Maasin||PH|1013|12484
Ardon||RU|4318|4429
Amesbury||US|4286|-7093
Parque Industrial Ciudad Mitras||MX|2579|-10045
Franklin Park||US|4194|-8787
Meadowbrook||US|3745|-7747
Esperantinópolis|Esperantinopolis|BR|-488|-4488
Taió|Taio|BR|-2712|-5000
Codru||MD|4698|2882
McAlester||US|3493|-9577
Quankou||CN|3735|10174
Hutagalli||IN|1234|7659
Port Colborne||CA|4290|-7923
Mori||JP|3483|13793
Punta Gorda Isles||US|2692|-8208
Nehbandān|Nehbandan|IR|3154|6004
Martigny-Ville||CH|4610|707
Howli||IN|2642|9098
Alpinópolis|Alpinopolis|BR|-2086|-4639
Hadleigh||GB|5155|61
Priozërsk|Priozersk|RU|6104|3014
Kotel’niki|Kotel'niki|RU|5565|3786
Kisinga||UG|8|2987
Do’stlik Shahri|Do'stlik Shahri|UZ|4053|6803
Daboh||IN|2600|7888
Talod||IN|2335|7295
Beloozyorskiy||RU|5546|3844
Crespo||AR|-3203|-6031
Taku||JP|3328|13011
Firmat||AR|-3346|-6148
Lilienthal||DE|5314|890
Tromsdalen||NO|6965|1902
Sapucaia||BR|-2200|-4291
Dianshui||CN|2928|10809
Palestine||US|3176|-9563
Oskarshamn||SE|5726|1645
Ouardenine||TN|3571|1067
Sherrelwood||US|3984|-10500
Autun||FR|4695|430
Sagua de Tánamo|Sagua de Tanamo|CU|2058|-7524
Saint-Avold||FR|4910|670
Yongping||CN|3429|10527
Yono||JP|3492|13550|Osaka
Pélézi|Pelezi|CI|728|-681
Ribat Al Khayr||MA|3382|-441
Palugal||IN|835|7719
Creve Coeur||US|3866|-9042
Los Vilos||CL|-3191|-7150
Krapkowice||PL|5048|1797
Paraibano||BR|-643|-4398
Umm as Summāq|Umm as Summaq|JO|3189|3585
Milpa Alta||MX|1919|-9902
Ballenger Creek||US|3937|-7744
Cinco Ranch||US|2974|-9576
Tourlaville||FR|4964|-157
Crimmitschau||DE|5082|1239
Oytograk||CN|3683|8193
Felanitx||ES|3947|315
Buerarema||BR|-1496|-3930
Pfullingen||DE|4846|923
Shimoigusa||JP|3572|13962
Łańcut|Lancut|PL|5007|2223
Kinross||ZA|-2642|2909
Helena||US|3330|-8684|Alabama
Burghausen||DE|4817|1283
Rikuzen-Takata||JP|3902|14165
Maraã|Maraa|BR|-185|-6557
Marlow||GB|5157|-77
Palmer||US|4216|-7233
Erong||CN|2857|10929
Inam Maniyachi||IN|917|7785
Ghogardīha|Ghogardiha|IN|2628|8647
San Martín de la Vega|San Martin de la Vega|ES|4021|-357
Fond Parisien||HT|1851|-7198
Neufahrn bei Freising||DE|4832|1166
Kriel||ZA|-2625|2926
Belle Glade||US|2668|-8067
Saint-Omer||FR|5075|226
Rhoon||NL|5186|442
Zwijndrecht||BE|5122|433
Xintian||CN|2920|10827|Chongqing
Kronach||DE|5024|1133
Makakilo||US|2135|-15809
Mitras Poniente||MX|2578|-10043
Águas de Lindóia|Aguas de Lindoia|BR|-2248|-4663
Franconia||US|3878|-7715
Vengikkal||IN|1226|7907
Xapuri||BR|-1065|-6850
Kalocsa||HU|4653|1897
Nidda||DE|5041|901
Alzey||DE|4975|812
Santiago Ixcuintla||MX|2181|-10521
Sokołów Podlaski|Sokolow Podlaski|PL|5241|2225
Al Ḩazm|Al Hazm|YE|1616|4478
Carrigaline||IE|5181|-840
Goudomp||SN|1258|-1587
Gandiaye||SN|1424|-1627
Udaipura||IN|2307|7851
Lunas||MY|543|10053
Hong’an|Hong'an|CN|2850|10927
Morlanwelz-Mariemont||BE|5046|425
Fulwood||GB|5335|-155
Tulum||MX|2021|-8746
Eastlake||US|4165|-8145
Siquirres||CR|1010|-8351
Argentan||FR|4874|-2
Wewak||PG|-355|14363
Thala||TN|3557|867
Manchester||US|3860|-9051|Missouri
Nookat||KG|4027|7262
Cameron Park||US|3867|-12099
Júlio de Castilhos|Julio de Castilhos|BR|-2923|-5368
Buchen in Odenwald||DE|4952|932
Villa del Prado 2da Sección|Villa del Prado 2da Seccion|MX|3242|-11697
Galaat el Andeless||TN|3706|1012
Abano Terme||IT|4536|1179
Behat||IN|3017|7761
Kharabali||RU|4741|4725
Lelydorp||SR|570|-5523
Baixa Grande||BR|-1196|-4017
Kurakhove||UA|4798|3728
Studeničani|Studenicani|MK|4192|2153
Steubenville||US|4037|-8063
Vinica||MK|4188|2251
Farias Brito||BR|-693|-3957
Nazaré Paulista|Nazare Paulista|BR|-2318|-4640
Altepexi||MX|1837|-9730
Springboro||US|3955|-8423
Trikarpūr North|Trikarpur North|IN|1215|7517
Khetri||IN|2800|7579
Afipskiy||RU|4490|3884
Wallingford Center||US|4145|-7282
Chivolo||CO|1003|-7462
Palanga||LT|5592|2107
Chapel Allerton||GB|5383|-154
São Francisco de Assis|Sao Francisco de Assis|BR|-2955|-5513
Marktredwitz||DE|5000|1209
Archena||ES|3812|-130
Rio Maria||BR|-731|-5005
Katoke||UG|76|3068
San Po Kong||HK|2234|11420
Givors||FR|4559|477
Tavernes de la Valldigna||ES|3907|-27
Kheri Nāngal|Kheri Nangal|IN|2935|7698
Abū Ţisht|Abu Tisht|EG|2612|3210
Pasthal||IN|1982|7273
Ischia Porto||IT|4074|1395
Ōgushi|Ogushi|JP|3602|13947
Wettingen||CH|4747|833
Kariapatti||IN|968|7810
Sestu||IT|3930|909
Cento||IT|4473|1129
Kisvárda|Kisvarda|HU|4822|2208
Baruun-Urt||MN|4668|11328
Lanham-Seabrook||US|3897|-7685
Allschwil||CH|4755|754
Tiquisate||GT|1428|-9136
Kierspe||DE|5113|759
Villa Yapacaní|Villa Yapacani|BO|-1740|-6383
Sarvestān|Sarvestan|IR|2927|5322
‘Anbarābād|'Anbarabad|IR|2848|5785
Eersel||NL|5136|532
Krasnovishersk||RU|6041|5708
Clark-Fulton||US|4146|-8171
Tezu||IN|2791|9613
Gairtganj||IN|2341|7822
Großenhain|Grossenhain|DE|5129|1353
Pushkino||AZ|3946|4854
Agouraï|Agourai|MA|3363|-558
Montagu||ZA|-3379|2012
San Benito Abad||CO|893|-7503
Bergeijk|Bergeyk|NL|5132|536
Farmington||US|3778|-9042|Missouri
Rubino||CI|607|-431
Mignouré|Mignoure|CI|749|-679
Al Mahbūlah|Al Mahbulah|KW|2914|4813
Jalālī|Jalali|IN|2787|7825
Pampa||US|3554|-10096
Zacoalco de Torres||MX|2023|-10357
Gaolou||CN|3476|10468
Szarvas||HU|4687|2055
Jand||PK|3343|7202
Tarifa||ES|3601|-561
Barreiro do Jaíba|Barreiro do Jaiba|BR|-1562|-4359
Sel’tso|Sel'tso|RU|5337|3410
Pozzallo||IT|3673|1485
Gaurela||IN|2275|8190
Somerset||US|4177|-7113|Massachusetts
Florida Ridge||US|2758|-8039
‘Abasān al Kabīrah|'Abasan al Kabirah|PS|3132|3434
Sulaco||HN|1492|-8727
Five Corners||US|4568|-12258
Zinvié|Zinvie|BJ|662|236
Coalcomán de Vázquez Pallares|Coalcoman de Vazquez Pallares|MX|1878|-10316
Boone||US|3622|-8167
Joinville-le-Pont||FR|4883|247
Muniz Freire||BR|-2046|-4141
São Luís Gonzaga do Maranhão|Sao Luis Gonzaga do Maranhao|BR|-438|-4467
Seminole||US|2784|-8279
Souzas||BR|-2288|-4696
Monte Azul Paulista||BR|-2091|-4864
Jianlong||CN|2936|10619
Ndevana||ZA|-3291|2751
Punta Gorda||US|2693|-8205
Rosamond||US|3486|-11816
Indiaroba||BR|-1152|-3751
Campo do Brito||BR|-1073|-3749
Heckmondwike||GB|5371|-168
Longlin||CN|3394|10507
Gämi|Gaemi|TM|3791|5847
Jaguaretama||BR|-561|-3877
Lavāsān|Lavasan|IR|3582|5164
Artik||AM|4062|4397
Grottaferrata||IT|4179|1267
Singampunari||IN|1019|7842
Moonak||IN|2983|7589
Palayad||IN|1155|7563
Alice||ZA|-3279|2683
Pyatykhatky||UA|4841|3371
Tettnang||DE|4767|959
Croatá|Croata|BR|-442|-4090
Puzi||CN|2963|10833
Andalucía|Andalucia|CO|417|-7617
Shōbudahama|Shobudahama|JP|3828|14106
São Caetano de Odivelas|Sao Caetano de Odivelas|BR|-75|-4802
Baiguan||CN|3397|10491
Vettaikkaranpudur||IN|1056|7691
Escuque||VE|930|-7067
Lop||CN|3708|8018
Pichor||IN|2518|7819
Bejucal||CU|2293|-8239
Charāmaddi|Charamaddi|BD|2264|9043
Veresegyház|Veresegyhaz|HU|4765|1930
Bakarwāla|Bakarwala|IN|2867|7702
Norak||TJ|3839|6932
Bibo||CN|2653|10763
Koipādi|Koipadi|IN|1259|7496
Kafr Sa‘d|Kafr Sa'd|EG|3136|3168
Dera Bugti||PK|2904|6916
Terra Roxa||BR|-2416|-5410
Koungou||YT|-1273|4520
Cutler||US|2562|-8031
Reda||PL|5461|1835
Kreminna||UA|4905|3822
Wildeshausen||DE|5289|843
Néa Mákri|Nea Makri|GR|3809|2398
Veruela||PH|807|12596
Mattoon||US|3948|-8837
Baohe||CN|3006|10770
Brymbo||GB|5307|-307
Polohy||UA|4748|3625
Wels||AT|4817|1403
Fermo||IT|4316|1372
Campos Belos||BR|-1304|-4677
El Astillero||ES|4340|-382
Arroyo Grande||US|3512|-12059
Matelândia|Matelandia|BR|-2524|-5398
Varjota||BR|-419|-4048
Labo||PH|1415|12283
Gatumba||BI|-333|2925
Anacortes||US|4851|-12261
Bishan||CN|3077|10746|Chongqing
Kikube||UG|136|3122
Cobourg||CA|4396|-7817
Xiaochuan||CN|3368|10556
Humanes de Madrid||ES|4025|-383
Jālq|Jalq|IR|2760|6271
Müllheim|Mullheim|DE|4781|763
Ishitsuka||JP|3648|14038
Mucajaí|Mucajai|BR|244|-6091
Abaza||RU|5265|9009
Long Diền|Long Dien|VN|1048|10722
Hok Yuen||HK|2231|11419
Laguna Verde||HK|2231|11419
Boali||CF|480|1813
Monroe||US|4786|-12197|Washington
Baoro||CF|567|1597
Kadaň|Kadan|CZ|5038|1327
Dikodougou||CI|907|-577
Eslam Qaleh||AF|3467|6107
Boconoito||VE|885|-6998
Rancho Mirage||US|3374|-11641
Areia Branca||BR|-1076|-3732|Sergipe
Korntal||DE|4883|912
Eppelborn||DE|4940|697
Shek Kip Mei||HK|2233|11417
Baihe||CN|3387|10485|Gansu
Keta||GH|592|99
Koersel||BE|5106|527
Salamina||CO|541|-7549
Debar||MK|4152|2052
Limerick||US|4023|-7552
Māchai|Machai|IN|1579|7448
Ban Chalong||TH|784|9834
Mililani Mauka / Launani Valley||US|2148|-15799
Namminikara||IN|1043|7625
Eruvādi|Eruvadi|IN|844|7760
Wilton||US|4120|-7344|Connecticut
Louny||CZ|5036|1380
Rhenen||NL|5196|557
Thara||IN|2397|7182
Bīdestān|Bidestan|IR|3623|5012
Tamallalt||MA|3182|-751
Jhalidā|Jhalida|IN|2337|8598
Santa Rosa||PE|-1092|-7488
Carquefou||FR|4730|-149
Benicàssim|Benicassim|ES|4005|7
Sulechów|Sulechow|PL|5208|1563
Sátoraljaújhely|Satoraljaujhely|HU|4839|2166
San Vicente||CO|629|-7533
Fatehgarh Chūriān|Fatehgarh Churian|IN|3186|7496
Aurangabad Cantonment||IN|1988|7529
L'Eliana||ES|3957|-53
Mendes||BR|-2253|-4373
Memuro-minami||JP|4291|14304
Tepa||GH|701|-217
Huntington||US|4087|-7343|New York
Pārsiān|Parsian|IR|2721|5304
Tolosa||ES|4313|-208
Nar'yan-Mar||RU|6764|5300
Carmelo||UY|-3400|-5828
Bingley||GB|5385|-184
Umutara||RW|-130|3032
Bad Wildungen||DE|5112|912
Cestas||FR|4474|-68
Bel Air Rivière Sèche|Bel Air Riviere Seche|MU|-2026|5775
Ojus||US|2595|-8015
Hajdúnánás|Hajdunanas|HU|4785|2143
Kunnummal||IN|1168|7571
Melzo||IT|4550|942
Eupen||BE|5063|604
Cristinápolis|Cristinapolis|BR|-1148|-3776
Carnide||PT|3877|-918
São João do Rio do Peixe|Sao Joao do Rio do Peixe|BR|-673|-3845
Santa Fe Springs||US|3395|-11809
Visaginas||LT|5560|2644
Laja||BO|-1653|-6838
Yasnogorsk||RU|5448|3770
Nigrán|Nigran|ES|4214|-881
Camocim de São Félix|Camocim de Sao Felix|BR|-836|-3576
Futog||RS|4524|1971
Kattur||IN|1037|7617
Oak Bay||CA|4845|-12330
Vadamadurai||IN|1044|7810
Fundão|Fundao|BR|-1993|-4040
Tirumala||IN|1368|7935
Dudelange||LU|4948|609
Balmazújváros|Balmazujvaros|HU|4762|2135
Vincennes||US|3868|-8753
Campina Verde||BR|-1954|-4949
Castelnau-le-Lez||FR|4364|390
Izazi||TZ|-720|3573
Fuki||JP|3463|13570
Bhogpur||IN|3155|7564
Patiriyat||IN|1185|7551
Amsterdam||US|4294|-7419
Groot-Brakrivier||ZA|-3404|2223
Durango||US|3728|-10788
San Andrés Cuexcontitlán|San Andres Cuexcontitlan|MX|1936|-9963
Povorino||RU|5120|4225
Carmópolis de Minas|Carmopolis de Minas|BR|-2054|-4464
Capalaba||AU|-2754|15320
Guangpu||CN|2934|10615
Satyāmangala|Satyamangala|IN|1302|7612
Bhattiprolu||IN|1610|8078
Sakchu-ŭp|Sakchu-up|KP|4039|12505
Dumont||US|4094|-7400
Nharêa|Nharea|AO|-1148|1696
Tubize||BE|5069|420
Blankenberge||BE|5131|313
Kahandhale||ET|575|4565
Budva||ME|4229|1884
Chichén-Itzá|Chichen-Itza|MX|2067|-8857
Musa Banda/Musa khan kallay||PK|3403|7248
Chegem||RU|4357|4359
Izluchinsk||RU|6098|7692
Lubata||TZ|-610|3745
Tarakea||TZ|-300|3756
Madizini||TZ|-614|3764
Barjala||IN|2362|9136
Amvrosiyivka||UA|4779|3848
Batié|Batie|BF|988|-292
Changuinola||PA|943|-8252
Belaya Glina||RU|4608|4087
Hanahan||US|3292|-8002
Serra Preta||BR|-1216|-3933
Leça da Palmeira|Leca da Palmeira|PT|4119|-870
Central Point||US|4238|-12292
Stony Plain||CA|5353|-11400
Son Rapinya||ES|3959|262
Sint-Genesius-Rode||BE|5075|436
Nalloor||IN|831|7722
Carlos A. Carrillo||MX|1837|-9575
Highland||US|4043|-11179|Utah
Sir Muttra||IN|2652|7737
Mahīshādal|Mahishadal|IN|2219|8798
Elizabeth City||US|3629|-7625
Azaguié|Azaguie|CI|563|-408
Dalserf||GB|5573|-392
Ptuj||SI|4642|1587
Itaberá|Itabera|BR|-2386|-4914
Dongchuan||CN|3737|10184
Newburyport||US|4281|-7088
Rockland||US|4213|-7092
Lagoa do Carro||BR|-784|-3532
Regeneração|Regeneracao|BR|-623|-4269
Cartagena||CL|-3355|-7161
Hedge End||GB|5091|-130
Yegorlykskaya||RU|4657|4066
Westbrook||US|4368|-7037
Sandbach||GB|5315|-236
Kirsanov||RU|5265|4273
Kızılcahamam|Kizilcahamam|TR|4047|3265
Palazzolo sull'Oglio||IT|4560|989
Delta del Tigre||UY|-3476|-5636
Dumjor||IN|2262|8825
Teloi Kanan||MY|572|10066
Rano||NG|1156|858
Tsuha||JP|2666|12809
Kishaba||JP|2630|12779
New Mills||GB|5337|-200
St. Marys||US|3073|-8155
Rangiro||RW|-240|2916
Tres de Mayo||MX|1887|-9921
Konaklı|Konakli|TR|3659|3190
Cary||US|4221|-8824|Illinois
Lackawanna||US|4283|-7882
Santo Anastácio|Santo Anastacio|BR|-2198|-5165
Heng Fa Chuen||HK|2228|11424
Kegalle||LK|725|8034
Ourém|Ourem|BR|-155|-4711
Aljaraque||ES|3727|-702
Jadcherla||IN|1677|7814
Noāmundi|Noamundi|IN|2216|8550
Montecatini-Terme||IT|4388|1077
Hedehusene||DK|5565|1220
Barwala||IN|2222|7207|Gujarat
Rio Claro||BR|-2272|-4414|Rio de Janeiro
Breaza||RO|4518|2567
Kawage||JP|3480|13655
Kabala||SL|959|-1155
Kireka||UG|35|3265
Warrenton||ZA|-2811|2485
Narauli||IN|2849|7871
Dehāqān|Dehaqan|IR|3194|5165
Guéssabo|Guessabo|CI|674|-695
Arukutti||IN|987|7635
Arix||CN|3676|8161
Arele||CN|3681|8167|Xinjiang
Kolbermoor||DE|4785|1207
Tiquisio||CO|856|-7426
Nīlokheri|Nilokheri|IN|2984|7693
Murudeshwara||IN|1409|7448
Querência|Querencia|BR|-1260|-5220
Miracema do Tocantins||BR|-957|-4839
Kurtamysh||RU|5491|6443
Westerly||US|4138|-7183
Primero de Enero||CU|2195|-7843
Anori||BR|-377|-6164
Mapastepec||MX|1543|-9290
Hang Dong||TH|1869|9892
Maumelle||US|3487|-9240
Nāteputa|Nateputa|IN|1790|7475
Loulé|Loule|PT|3714|-802
Goulmima||MA|3169|-495
Honnāli|Honnali|IN|1424|7565
Wangyao||CN|3488|10554
Aldrich Bay||HK|2228|11422
Callosa de Segura||ES|3812|-88
Leland||US|3426|-7804
Lívingston|Livingston|GT|1583|-8875
Uetersen||DE|5369|966
Karlsfeld||DE|4823|1148
Titabor Town||IN|2659|9419
Olho d’Água das Cunhãs|Olho d'Agua das Cunhas|BR|-414|-4512
Amos||CA|4857|-7812
Jocotenango||GT|1458|-9074
Samdari||IN|2581|7258
Oborniki||PL|5265|1681
Skadovsk||UA|4611|3291
Ituaçu|Ituacu|BR|-1381|-4130
Saiyad-ul-ajaib||IN|2852|7720
Bang Len||TH|1402|10017
Bad Saulgau||DE|4802|950
Kasli||RU|5589|6075
Hranice||CZ|4955|1773
Montigny-lès-Cormeilles|Montigny-les-Cormeilles|FR|4898|220
Józefów|Jozefow|PL|5214|2124
Taiping||CN|2990|10604|Chongqing
Cartaya||ES|3728|-715
La Crau||FR|4315|607
Changtan||CN|3074|10860
Khasab||OM|2618|5625
Firminy||FR|4539|429
Dobrush||BY|5241|3131
Māsāl|Masal|IR|3736|4913
Maganja||MZ|-1731|3751
Ascot||GB|5141|-67
Não-Me-Toque|Nao-Me-Toque|BR|-2846|-5282
Palamós|Palamos|ES|4185|313
Filadélfia|Filadelfia|BR|-1074|-4013
Wisconsin Rapids||US|4438|-8982
Fátima|Fatima|BR|-1060|-3822
Sanniquellie||LR|736|-871
Outat Oulad Al Haj||MA|3334|-370
Kleinmachnow||DE|5241|1323
Pudunagaram||IN|1068|7668
Visoko||BA|4399|1818
Barrhead||GB|5580|-439
San Lorenzo de El Escorial||ES|4059|-415
Ranzan||JP|3606|13932
Lenoir||US|3591|-8154
Wittlich||DE|4999|689
Zhirnovsk||RU|5098|4478
Bayad||IN|2322|7321
North Massapequa||US|4070|-7346
Remígio|Remigio|BR|-697|-3580
Scarsdale||US|4101|-7378
Nanuet||US|4109|-7401
Vadlapūdi|Vadlapudi|IN|1431|7980
Kanjari||IN|2261|7292
Sinzig||DE|5054|725
Gretna||US|2991|-9005
Grumo Nevano||IT|4094|1426
Bhindār|Bhindar|IN|2450|7419
Fushë-Krujë|Fushe-Kruje|AL|4148|1972
Pelahiivka||UA|4811|3861
Luz||BR|-1980|-4569
la Nucia||ES|3861|-13
Piranvādi|Piranvadi|IN|1580|7448
Sheridan||US|4480|-10696
Tizi Rached||DZ|3667|419
Del Remedio||PH|1409|12131
Zuhres||UA|4801|3827
Sovetsk||RU|5759|4896|Kirov Oblast
Vordingborg||DK|5501|1191
V.S.K.Valasai (Dindigul-Dist.)||IN|1032|7815
Privolzhsk||RU|5738|4129
Chortiátis|Chortiatis|GR|4061|2310
North Amityville||US|4070|-7343
Handiā|Handia|IN|2536|8219
Msowero||TZ|-653|3720
Pontalina||BR|-1752|-4945
Bondo||CD|381|2369
Avalēpalli|Avalepalli|IN|1277|7786
Narasimhanaickenpalayam||IN|1112|7694
Shibetsu||JP|4417|14240|Hokkaido
Rozdilna||UA|4685|3007
Osuna||ES|3724|-510
Adiyanuthu||IN|1033|7798
Dormentes||BR|-845|-4077
Pailin||KH|1285|10261
Sarāi Mīr|Sarai Mir|IN|2603|8292
Thị Trấn Trùng Khánh|Thi Tran Trung Khanh|VN|2284|10652
Curionópolis|Curionopolis|BR|-610|-4960
Tekwane||ZA|-2548|3115
Wao||PH|768|12467
Trāl|Tral|IN|3393|7512
Arcata||US|4087|-12408
Oria||ES|4326|-202
Amorebieta||ES|4322|-273
Reinheim||DE|4983|884
Akalkuva||IN|2155|7402
Anamizu||JP|3723|13690
Belterra||BR|-264|-5494
Hannibal||US|3971|-9136
Kurayyimah||JO|3228|3560
Major Isidoro||BR|-953|-3698
Libiąż|Libiaz|PL|5010|1932
Cerro Azul||BR|-2482|-4926
Porciúncula|Porciuncula|BR|-2096|-4204
Nishinoomote||JP|3073|13100
Nevel’|Nevel'|RU|5602|2993
Bastia umbra||IT|4306|1255
Pilar||PH|1466|12057
São José dos Quatro Marcos|Sao Jose dos Quatro Marcos|BR|-1562|-5818
Zemio||CF|503|2514
Acqui Terme||IT|4468|847
Leer||SS|830|3014
Salaspils||LV|5686|2437
Glossop||GB|5344|-195
Bhīkhi|Bhikhi|IN|3006|7554
Sīlappādi|Silappadi|IN|1039|7801
Holzwickede||DE|5150|763
Cercola||IT|4086|1436
Wahiawā|Wahiawa|US|2150|-15802
Nima||CN|3400|10207
Colonial Heights||US|3727|-7741
Kulattuppālaiyam|Kulattuppalaiyam|IN|1076|7758
Bambous||MU|-2026|5741
Bohodukhiv||UA|5016|3552
Orsay||FR|4870|219
Choi Hung Estate||HK|2234|11421
Itanhém|Itanhem|BR|-1717|-4033
Okpo||MM|1697|9609
Didam||NL|5194|613
Raduzhnyy||RU|5600|4034
Rāmachettipālaiyam|Ramachettipalaiyam|IN|1096|7692
Brakel||DE|5172|919
Saint-Amand-les-Eaux||FR|5045|343
Hlybokaye||BY|5514|2769
Teo||ES|4280|-855
Jobabo||CU|2097|-7630|Holguín Province
Seyah Cheshmeh||IR|3907|4438
Marion||US|3773|-8893|Illinois
Weesp||NL|5231|504
Çerkeş|Cerkes|TR|4081|3289
Vobkent Shahri||UZ|4000|6450
Qo’shko’pir|Qo'shko'pir|UZ|4153|6035
Tshiame||ZA|-2833|2899
Moita||PT|3865|-899
Colonia||US|4057|-7430
Jucurutu||BR|-603|-3702
Bexbach||DE|4935|726
Logansport||US|4075|-8636
Bilgi||IN|1635|7562
Taufkirchen||DE|4805|1162
Krämpfervorstadt|Kraempfervorstadt|DE|5098|1106
Middelkerke||BE|5119|282
Zapolyarnyy||RU|6943|3081
Aporá|Apora|BR|-1166|-3808
Aïn Beni Mathar|Ain Beni Mathar|MA|3401|-203
Oswego||US|4346|-7651|New York
Capistrano||BR|-447|-3890
Le Pré-Saint-Gervais|Le Pre-Saint-Gervais|FR|4889|240
Santa Rosa||AR|-2339|-6443|Salta
Santa María Ajoloapan|Santa Maria Ajoloapan|MX|1976|-9896
Lasarte||ES|4327|-202
Mendefera||ER|1489|3882
Lucé|Luce|FR|4844|146
Otahuhu||NZ|-3694|17484
Aprelevka||RU|5555|3708
Domodossola||IT|4612|829
Maïné Soroa|Maine Soroa|NE|1321|1202
Kostrzyn nad Odrą|Kostrzyn nad Odra|PL|5259|1465
Monthey||CH|4625|695
Braník|Branik|CZ|5003|1442
Les Clayes-sous-Bois||FR|4882|199
Nāgamangala|Nagamangala|IN|1282|7675
El Doncello||CO|168|-7528
La Baule-Escoublac||FR|4729|-236
Dastgerd||IR|3280|5166
Dęblin|Deblin|PL|5156|2185
Sa‘īr|Sa'ir|PS|3158|3514
Ipinda||TZ|-948|3390
Kortenberg||BE|5089|454
San Pa Tong||TH|1863|9890
Linda||US|3913|-12155
Tinton Falls||US|4030|-7410
Rawa Mazowiecka||PL|5176|2025
Tartarugalzinho||BR|151|-5091
Shāhpur|Shahpur|IN|2560|8440|Bihar
Spennymoor||GB|5470|-160
Dāmnagar|Damnagar|IN|2169|7152
Kasterlee||BE|5124|497
Laguilayan||PH|667|12452
Youchou||CN|2896|10914
Arroyo de la Miel||ES|3660|-454
Yae||JP|3468|13253
Korsun-Shevchenkivskyi||UA|4942|3125
Saýat|Sayat|TM|3878|6388
Cairu||BR|-1349|-3904
Arpino||IT|4089|1432
Shiraoi||JP|4255|14135
Godfrey||US|3896|-9019
Tunapuna||TT|1065|-6139
Manalur||IN|1049|7610
Markova||RU|5221|10422
Portsmouth||US|4160|-7125|Rhode Island
Māḩiş|Mahis|JO|3199|3577
Mto wa Mbu||TZ|-335|3585
Ambaji||IN|2433|7285
Naaldwijk||NL|5199|421
Los Toldos||AR|-3500|-6104
Kedrovka||RU|5552|8610
Dorking||GB|5123|-33
Munster||DE|5299|1009
Heinola||FI|6121|2604
Lugu||TW|2375|12075
Kannod||IN|2267|7674
Uchiza||PE|-846|-7646
Usevia||TZ|-710|3123
Toba||JP|3448|13684
Carmo||BR|-2193|-4261
Jagiroad||IN|2612|9220
Labattoir||YT|-1278|4528
La Unión|La Union|ES|3762|-88
Willimantic||US|4171|-7221
Piazza Armerina||IT|3738|1437
Don Antonio||MX|1987|-9893
Dniprorudne||UA|4739|3500
Kampung Jeli||MY|570|10183
Quipapá|Quipapa|BR|-883|-3601
Liulin||CN|3459|10350
Kronberg||DE|5018|851
Chaguaramas||VE|934|-6625
Patdi||IN|2320|7179
Calverton||US|3906|-7694
Santuario||CO|614|-7526
Mahudha||IN|2282|7294
Oxon Hill||US|3880|-7699
Formosa da Serra Negra||BR|-644|-4619
Amersham on the Hill||GB|5167|-61
Nässjö|Naessjoe|SE|5765|1470
Luganville||VU|-1552|16716
Sacavém|Sacavem|PT|3879|-911
Vrouo||CI|770|-655
Pirapemas||BR|-373|-4422
Takoma Park||US|3898|-7701
Santana do Cariri||BR|-719|-3974
Baoutifla||CI|723|-647
Wallingford||US|4146|-7282
Sycamore||US|4199|-8869
Makinsk||KZ|5263|7042
Cocoa||US|2839|-8074
Centre de Flacq||MU|-2019|5771
Salpêtrière|Salpetriere|FR|4884|236
Arsanjān|Arsanjan|IR|2991|5331
Belém|Belem|BR|-669|-3553|Paraíba
Jiuchi||CN|3080|10837
Kiyawa||NG|1178|961
Bolotnoye||RU|5567|8439
Mezőkövesd|Mezokovesd|HU|4782|2058
Chettināyakkanpatti|Chettinayakkanpatti|IN|1039|7798
Abbey Wood||GB|5149|11
Gotan||IN|2666|7374
Volgorechensk||RU|5744|4116
Ngora||UG|143|3378
Kisoro||UG|-129|2968
Martinsburg||US|3946|-7796
Diepenbeek||BE|5091|542
Elias Fausto||BR|-2304|-4737
Gbabam||CI|547|-559
Mangalam||IN|1110|7727|Tamil Nadu
La Concepción|La Concepcion|PA|852|-8262
Tharu Shah||PK|2694|6812
Berezhany||UA|4945|2494
Babenhausen||DE|4997|895
Quisqueya||DO|1856|-6941
La Breita||PE|-426|-8089
Ingá|Inga|BR|-728|-3560
Marco Island||US|2594|-8172
Lessines||BE|5071|384
Tiffin||US|4111|-8318
Flórina|Florina|GR|4078|2141
Myślenice|Myslenice|PL|4983|1994
Banté|Bante|BJ|841|189
Sin-le-Noble||FR|5036|313
Azamino||JP|3557|13954
Toul||FR|4868|589
Killarney||BS|2505|-7742
Peddanāyakkanpālaiyam|Peddanayakkanpalaiyam|IN|1165|7851
Zimovniki||RU|4715|4247
Utebo||ES|4171|-100
Rutigliano||IT|4101|1701
Albert Lea||US|4365|-9337
Golden Triangle||US|3891|-7704
Reftinskiy||RU|5709|6168
Bad Aibling||DE|4786|1201
Deba||NG|1021|1139
Zwaag||NL|5267|508
Moreton||GB|5340|-312
Pozoblanco||ES|3838|-485
Biddulph||GB|5312|-218
Velp||NL|5200|597
Hohenems||AT|4736|969
Fresno||CO|515|-7504
Baybay||PH|1068|12480
Paraibuna||BR|-2339|-4566
Bishopstoke||GB|5097|-133
Kongsberg||NO|5967|965
Bairnsdale||AU|-3782|14761
Igbor||NG|745|861
Bhuwāna|Bhuwana|IN|2462|7371
Enem||RU|4493|3891
Ribera||IT|3750|1327
Eshowe||ZA|-2889|3147
Güimar|Guimar|ES|2831|-1641
Kothanallur||IN|828|7731
Svobody||RU|4403|4305
Correntes||BR|-913|-3633
Dolný Kubín|Dolny Kubin|SK|4921|1930
Wakimachi||JP|3407|13415
Kobyłka|Kobylka|PL|5234|2120
Sint-Gillis-Waas||BE|5122|412
Alto Araguaia||BR|-1731|-5322
Garching||DE|4825|1165
Esquimalt||CA|4844|-12341
Jona||CH|4723|884
Yumurtalık|Yumurtalik|TR|3677|3579
‘Eyn-e Do|'Eyn-e Do|IR|3135|4860
Terenos||BR|-2044|-5486
South Hadley||US|4226|-7257
Goražde|Gorazde|BA|4367|1898
Halver||DE|5119|750
Ferndown||GB|5081|-190
Atima||HN|1493|-8849
Estreito||BR|-578|-4325|Maranhão
Tai Shui Hang||HK|2241|11422
Huercal-Overa||ES|3739|-194
Bālugān|Balugan|IN|1973|8522
Hazorasp||UZ|4132|6107
Yachi||JP|3842|14031
Ixtapan de la Sal||MX|1884|-9968
Pleszew||PL|5190|1779
São Miguel do Tapuio|Sao Miguel do Tapuio|BR|-550|-4132
Shaw||US|3891|-7702
El Carmen de Chucurí|El Carmen de Chucuri|CO|670|-7351
Ebino||JP|3205|13084
Ocean Springs||US|3041|-8883
Frankenberg||DE|5106|880
Bellaria-Igea Marina||IT|4414|1247
Yongcheng||CN|2902|10682
Templin||DE|5312|1350
Kherli||IN|2727|7699
‘Anjarah|'Anjarah|JO|3231|3575
Rahimatpur||IN|1759|7420
Cariré|Carire|BR|-395|-4047
Parets del Vallès|Parets del Valles|ES|4157|223
Naushahro Firoz||PK|2684|6812
Candelaria||PR|1840|-6621
Marseille 16||FR|4336|533
Nangavaram||IN|1087|7854
Hinsdale||US|4180|-8794
Padmapur||IN|2100|8307
Yangjiaying||CN|3948|11169
Brightwood||US|3896|-7703
Ciénaga de Oro|Cienaga de Oro|CO|887|-7562
Pipili||IN|2011|8583
Kotsyubynske||UA|5049|3033
Mühldorf|Muehldorf|DE|4825|1252
Sigatoka||FJ|-1814|17751
Santiago Momoxpan||MX|1907|-9827
Tijucas do Sul||BR|-2593|-4918
New Castle||US|3993|-8537|Indiana
Colbún|Colbun|CL|-3569|-7141
Vittal||IN|1276|7510
Koratti||IN|1027|7635
Winthrop||US|4238|-7098
San Vito dei Normanni||IT|4066|1771
Altai||MN|4637|9626
Babana||NG|1043|381
Äänekoski|AEaenekoski|FI|6260|2573
Pio IX||BR|-684|-4061
Chaita||IN|2577|8588
Lindenwold||US|3982|-7500
Jiayi||CN|3685|8164
Egbe||NG|822|551
Negotin||RS|4423|2253
Restrepo||CO|426|-7356
Shirhatti||IN|1523|7558
Covilhã|Covilha|PT|4028|-751
Iati||BR|-905|-3685
Devgarh||IN|2553|7391
Stowbtsy||BY|5348|2674
Muroto-misakicho||JP|3329|13417
Ashtarak||AM|4030|4436
Gobu||AZ|4040|4971
Zaysan||KZ|4747|8487
Istiqlol||TJ|4057|6964
Butunduzi||UG|55|3085
Abejorral||CO|579|-7543
Ararat||AM|3985|4469
Boqueirão|Boqueirao|BR|-748|-3613
Tapolca||HU|4688|1744
Bay City||US|2898|-9597|Texas
Yondó|Yondo|CO|701|-7391
Ubaitaba||BR|-1431|-3932
Schmelz||DE|4943|685
Gjøvik|Gjovik|NO|6080|1069
Goris||AM|3951|4634
Alumínio|Aluminio|BR|-2354|-4726
Baoding||CN|2975|10576|Chongqing
Hopkins||US|4492|-9346
Bargi||IN|2299|7988
Aci Castello||IT|3756|1515
Ad Dasmah||KW|2936|4800
Gameleira||BR|-858|-3539
Dunbage||CN|3886|7750
Mölnlycke|Moelnlycke|SE|5766|1212
Allendale||US|4297|-8595
Maharda||SY|3525|3657
Paipu||CN|1964|10916
Ovrīn|Ovrin|IR|3555|5113
Back Bay||US|4235|-7109
Ware||GB|5181|-3
Jarwal||IN|2716|8154
Villeneuve-le-Roi||FR|4874|240
Água Branca|Agua Branca|BR|-589|-4264|Piauí
Compostela||MX|2124|-10490
Wo Che||HK|2239|11419
Menasha||US|4420|-8845
Sagrada Familia||CL|-3500|-7138
Nichlaul||IN|2731|8373
Słubice|Slubice|PL|5235|1456
Chon Daen||TH|1619|10086
Százhalombatta|Szazhalombatta|HU|4733|1894
Alipur||PK|3365|7318|Islamabad
Palos Hills||US|4170|-8782
Zeralda||DZ|3671|284
Bianouan||CI|601|-319
Salonta||RO|4680|2165
Haar||DE|4811|1173
Kānke|Kanke|IN|2343|8532
Prunedale||US|3678|-12167
Vazhapadi||IN|1166|7840
Arroio Grande||BR|-3224|-5309
Chinde||MZ|-1858|3646
Culpeper||US|3847|-7800
Stevenson Ranch||US|3439|-11857
Achhībal|Achhibal|IN|3368|7522
Baffa||PK|3444|7322
La Paz||HN|1432|-8768
Middelharnis||NL|5176|417
Kronberg Tal||DE|5018|850
Romano di Lombardia||IT|4552|975
Papanasam||IN|1093|7927
Tai Mei Tuk||HK|2247|11423
Pangtara||MM|2094|9666
South Houston||US|2966|-9524
Heroica Ciudad de Tlaxiaco||MX|1727|-9768
Gadani||PK|2512|6673
Tebela||ET|671|3777
Kobuleti||GE|4183|4178
Miramichi||CA|4703|-6550
Raipur||IN|2604|7402|Rajasthan
Kodoli||IN|1688|7419|Maharashtra
Ramada||PT|3880|-919
Chaves||PT|4174|-747
Palo||PH|1116|12499
Esperanza||PH|1174|12404
Dursunbey||TR|3959|2863
Tājpur|Tajpur|IN|2916|7848
Kampung Simpang Renggam||MY|183|10330
Anadia||BR|-968|-3630
Kadogawa||JP|3247|13165
Nyborg||DK|5531|1079
Saint-Jean-de-la-Ruelle||FR|4791|186
Bānki|Banki|IN|2038|8553
Settiyārpatti|Settiyarpatti|IN|939|7749
Kirksville||US|4019|-9258
Batemans Bay||AU|-3571|15018
Apicum-Açu|Apicum-Acu|BR|-153|-4508
Hopa||TR|4139|4142
Negotino||MK|4188|2088|Vrapchishte
Zielonka||PL|5230|2116
Malacacheta||BR|-1784|-4208
Morlaix||FR|4858|-383
North Guwāhāti|North Guwahati|IN|2620|9172
Vredefort||ZA|-2701|2736
Maltby||GB|5342|-120
Ivanovka||KG|4289|7508
Tallmadge||US|4110|-8144
Presidente Sarney||BR|-259|-4536
Niagara-on-the-Lake||CA|4326|-7909
Madhuban||IN|2644|8514|Bihar
North Babylon||US|4072|-7332
Axochiapan||MX|1850|-9875
Lat Yao||TH|1575|9979
Liuyin||CN|2996|10661
Piratini||BR|-3145|-5310
Sigli||ID|538|9596
Boujniba||MA|3290|-677
Thị Trấn Ba Chẽ|Thi Tran Ba Che|VN|2127|10728
Kamigotō|Kamigoto|JP|3298|12908
Montemurlo||IT|4393|1104
Walcourt||BE|5025|444
Laflèche|Lafleche|CA|4550|-7347
Jatāra|Jatara|IN|2501|7905
Bānapur|Banapur|IN|1978|8517
Villa del Rosario||AR|-3155|-6354
Brasnorte||BR|-1212|-5800
Aginskoye||RU|5111|11454
Mesquite||US|3681|-11407|Nevada
Bendorf||DE|5042|758
Carigara||PH|1130|12468
Denizciler||TR|3664|3621
Kholmskiy||RU|4485|3838
Palera||IN|2502|7923
Baymak||RU|5259|5831
Puerto Rico||AR|-2681|-5502
Ilām|Ilam|NP|2691|8793
Taşköprü|Taskoeprue|TR|4151|3421
Warminster||GB|5120|-218
Indri||IN|2988|7706
Ariccia||IT|4172|1267
Xiaba||CN|2912|10651
Progreso de Obregón|Progreso de Obregon|MX|2025|-9919
Gwadabawa||NG|1336|524
Kalmthout||BE|5138|448
Quillón|Quillon|CL|-3675|-7247
Karukh||AF|3448|6259
Tuantian||CN|2471|9865
New Philadelphia||US|4049|-8145
Villa Sarmiento||AR|-3463|-5857
Arbatache||DZ|3664|337
Bodrī|Bodri|IN|2202|8211
Pennāgaram|Pennagaram|IN|1213|7790
Kallūr Tekkumuri|Kallur Tekkumuri|IN|1024|7632
Urucuia||BR|-1613|-4574
Radlin||PL|5005|1848
Sylvan Lake||CA|5231|-11408
Arta||DJ|1153|4285
Dharmapuram||IN|812|7739
Porriño|Porrino|ES|4216|-862
Ciudad de Huitzuco||MX|1831|-9933
Bu’aale|Bu'aale|SO|108|4258
Depālpur|Depalpur|IN|2285|7554
Nizhnyaya Salda||RU|5808|6072
Saint Matthews||US|3825|-8566
Miharu||JP|3743|14048
Yovon||TJ|3831|6904
Nueva Granada||CO|980|-7439
Al-Minyā al-Jadīdah|Al-Minya al-Jadidah|EG|2809|3081
Portogruaro||IT|4578|1284
Nanganga||TZ|-1038|3915
Beli||NG|786|1097
Vysočany|Vysocany|CZ|5011|1452
Mūndwa|Mundwa|IN|2706|7382
Tembedgha||MR|1624|-817
Wijk bij Duurstede||NL|5197|534
Saint-Lin-Laurentides||CA|4585|-7377
Maitland||US|2863|-8136
Auhammadpur Mājri|Auhammadpur Majri|IN|2873|7704
Tādigadapa|Tadigadapa|IN|1647|8070
Cruz do Espírito Santo|Cruz do Espirito Santo|BR|-714|-3509
Illela||NG|1373|530
Vovchansk||UA|5029|3694
Walton-on-the-Naze||GB|5185|127
Montargis||FR|4800|273
Tzaneen||ZA|-2383|3016
Broken Hill||AU|-3197|14145
Atuntaqui||EC|33|-7822
North Aurora||US|4181|-8833
Al ‘Ayzarīyah|Al 'Ayzariyah|PS|3177|3527
Safety Harbor||US|2799|-8269
Fīrūzkūh|Firuzkuh|IR|3576|5277
Skvyra||UA|4973|2966
Valley East||CA|4664|-8100
Maliu||CN|3143|10824
Murcia||PH|1061|12304
Yorosso||ML|1236|-478
Peçanha|Pecanha|BR|-1855|-4256
Calangute||IN|1554|7376
Akhaltsikhe||GE|4164|4299
Panórama|Panorama|GR|4059|2303
Andahuaylas||PE|-1366|-7339
Rio Pomba||BR|-2127|-4318
Sarāi Ākil|Sarai Akil|IN|2538|8151
Garba Tula||KE|53|3852
Renningen||DE|4877|894
Tanji||GM|1335|-1679
Parit Raja||MY|187|10311
North Canton||US|4088|-8140
Rosana||BR|-2258|-5306
Nalerigu||GH|1053|-37
Obispos||VE|861|-7010
Ciriè|Cirie|IT|4523|760
Nova Era||BR|-1975|-4304
Nīsang|Nisang|IN|2969|7675
Panoor||IN|1176|7558
Soisy-sous-Montmorency||FR|4899|230
Bad Tölz|Bad Toelz|DE|4776|1156
Bischheim||FR|4862|775
Amet||IN|2531|7393
Matões do Norte|Matoes do Norte|BR|-363|-4456
Bareta||IN|2986|7570
Le Roux||ZA|-3389|1910
Flers||FR|4874|-57
Puthūr|Puthur|IN|1049|7628
Kavisuryanagar||IN|1958|8476
San Pedro||BZ|1792|-8797
Nordstadt||DE|5239|972
Nümbrecht|Nuembrecht|DE|5090|754
Pedregal||PA|838|-8243
Kadoorie||HK|2232|11418
Aoi||JP|3577|13982
Hāt Piplia|Hat Piplia|IN|2277|7630
East Hemet||US|3374|-11694
Delcevo||MK|4197|2277
Viradouro||BR|-2087|-4830
Ban Phe||TH|1263|10144
Saraktash||RU|5179|5636
Ban Selaphum||TH|1602|10395
Bhundsi||IN|2835|7706
Sapeaçu|Sapeacu|BR|-1273|-3918
Hongguang Qidui||CN|3873|10629
Viljandi||EE|5836|2559
Oi Man Estate||HK|2231|11418
Zaïbo|Zaibo|CI|699|-667
Ranst||BE|5119|457
Borda da Mata||BR|-2227|-4617
Marly-le-Roi||FR|4887|208
Oerlinghausen||DE|5195|866
Naregal||IN|1557|7581
White Oak||US|3904|-7699|Maryland
Radford||US|3713|-8058
Deux-Montagnes||CA|4553|-7390
San Rafael de Onoto||VE|968|-6897
Bermo||IN|2379|8594
Shioiri||JP|3416|13385
Lyepyel’|Lyepyel'|BY|5488|2870
Khongapani||IN|2319|8216
Huilango||MX|1968|-9926
Arele||CN|3838|7731|Xinjiang
Tillmans Corner||US|3059|-8818
Les Coteaux||CA|4528|-7423
Pādegān-e Manjīl|Padegan-e Manjil|IR|3674|4942
Ducos||MQ|1458|-6097
Maganoy||PH|686|12444
São Domingos do Prata|Sao Domingos do Prata|BR|-1986|-4297
Abelardo Luz||BR|-2656|-5233
Bukit Rambai||MY|226|10218
Lattes||FR|4357|390
El Asintal||GT|1460|-9173
Joaquim Gomes||BR|-913|-3575
Central Saanich||CA|4857|-12342
Mareth||TN|3362|1029
Vila Bela da Santíssima Trindade|Vila Bela da Santissima Trindade|BR|-1501|-5995
Louth||GB|5337|0
Detroit-Shoreway||US|4148|-8173
Mirandola||IT|4489|1107
Bukit Gemuroh||MY|530|10021
Chudovo||RU|5912|3168
Gelligaer||GB|5166|-326
Wamba||CD|215|2799
Kralupy nad Vltavou||CZ|5024|1431
Lebbeke||BE|5100|413
Bagdogra||IN|2670|8831
Indergarh||IN|2694|7967
Boksitogorsk||RU|5948|3385
Moosburg||DE|4847|1194
Kantyshevo||RU|4323|4463
Wittstock||DE|5316|1248
Wilton||US|4318|-7374|New York
Lāsalgaon|Lasalgaon|IN|2014|7424
Sleaford||GB|5300|-41
Yasnyy||RU|5104|5987
Houba||CN|3121|10851
San Giovanni in Fiore||IT|3925|1670
Kommunar||RU|5962|3039
Aileu||TL|-873|12557
Pombal||PT|3992|-863
Mers El Kheir||MA|3386|-693
Huoshilafu||CN|3787|7670
Gavrilov-Yam||RU|5730|3985
Qarqūzah|Qarquzah|LY|3275|1284
Anoka||US|4520|-9339
Bulgan||MN|4881|10353
Ezzouhour||TN|3579|1058
San Bonifacio||IT|4540|1127
Mehtar Lām|Mehtar Lam|AF|3467|7021
Al Hilāliyya|Al Hilaliyya|SD|1494|3323
East Cleveland||US|4153|-8158
Sudbury||US|4238|-7142
Ilongero||TZ|-467|3487
Bhopalwala||PK|3243|7436
Wervik||BE|5078|304
Tonj||SS|727|2868
Saint-Cyr-sur-Loire||FR|4740|67
Sanhe||CN|3004|10818|Chongqing
Phirangipuram||IN|1629|8026
Edakkazhiyūr|Edakkazhiyur|IN|1062|7600
Agropoli||IT|4035|1499
Padre Paraíso|Padre Paraiso|BR|-1707|-4148
Jianshan||CN|3143|10890
Haydock||GB|5347|-268
Rathfarnham||IE|5330|-628
Polyarnyy||RU|6920|3344
Ejea de los Caballeros||ES|4213|-114
Riva del Garda||IT|4589|1084
Nārsala|Narsala|IN|2109|7914
Paolo VI||IT|4052|1727
Plainville||US|4167|-7286
Keezhkulam||IN|823|7719
Germasógeia|Germasogeia|CY|3472|3308
Meerane||DE|5085|1246
Discovery Park||HK|2238|11411
Jalalpore||IN|2095|7290
Sidi Allal El Bahraoui||MA|3401|-653
Kawasaki||JP|3360|13081|Fukuoka
Chhala||IN|2331|7277
Poptún|Poptun|GT|1633|-8942
Eman||CN|1986|10926
Fos-sur-Mer||FR|4344|494
Mae Ramat||TH|1698|9852
Castelfranco Emilia||IT|4459|1105
Říčany|Ricany|CZ|4999|1465
Cham||DE|4923|1266
Otacílio Costa|Otacilio Costa|BR|-2748|-5012
La Cruz||CL|-3283|-7123
Lom Sak||TH|1678|10124
Arcueil||FR|4880|233
Oberasbach||DE|4942|1096
Sivagirippatti||IN|1045|7753
La Pineda||ES|4108|118
Valenza||IT|4501|864
Āthagarh|Athagarh|IN|2052|8563
Huimin||CN|2226|10008|Yunnan
Ada||US|3477|-9668
Middletown||US|4155|-7129|Rhode Island
Onex||CH|4618|610
Lakhnādon|Lakhnadon|IN|2260|7960
Hokmali||AZ|4043|4974
Kemer||TR|3660|3056
Namavundu||UG|36|3382
Tres Valles||MX|1824|-9614
Haukipudas||FI|6518|2535
Mountsorrel||GB|5272|-115
Lewes||GB|5087|1
Erlang||CN|3036|10599
Thorne||GB|5361|-96
Tiszaújváros|Tiszaujvaros|HU|4793|2108
Glassmanor||US|3882|-7700
South Orange||US|4075|-7426
Stabroek||BE|5133|437
Loikaw||MM|1968|9721
Fuyong||CN|2267|11382
Fomboni||KM|-1229|4374
Zolder||BE|5102|531
Idylwood||US|3890|-7721
Yabuki||JP|3720|14032
Seabrook||US|3897|-7685
Kouka||BF|1343|-161
Calceta||EC|-85|-8016
Durant||US|3399|-9637
Santo Antônio do Amparo|Santo Antonio do Amparo|BR|-2095|-4492
Talwandi Bhai||IN|3086|7493
Takhatgarh||IN|2532|7300
Benoy||TD|898|1632
Lingolsheim||FR|4856|768
Préveza|Preveza|GR|3896|2075
Adam||OM|2238|5753
Killingly Center||US|4184|-7187
Kings Park||US|4089|-7326
Saint-Augustin-de-Desmaures||CA|4674|-7145
Moïssala|Moissala|TD|834|1777
Michelstadt||DE|4968|900
Haslemere||GB|5109|-71
Fornacelle||IT|4392|1104
Dadhar||PK|2947|6765
Calne||GB|5144|-201
Mūlki|Mulki|IN|1309|7479
Arinos||BR|-1592|-4611
Wörth am Rhein|Woerth am Rhein|DE|4905|826
Kāttatturai|Kattatturai|IN|828|7728
Canby||US|4526|-12269
Chiquinquirá|Chiquinquira|VE|1044|-7165
Bhānpurī|Bhanpuri|IN|2109|8093
Evington||GB|5260|-107
Kulasegaram||IN|836|7730
Khabarābād|Khabarabad|IR|3554|5115
Cassano d'Adda||IT|4553|952
Vitré|Vitre|FR|4812|-121
Poplar Bluff||US|3676|-9039
Deori||IN|2210|8227
Nilagiri||IN|2146|8677
Nhà Bè|Nha Be|VN|1070|10674
San Salvador El Seco||MX|1913|-9764
Tui||ES|4205|-864
Casa Blanca||MX|1904|-9812
Mannarai||IN|1112|7737
Suvorovskaya||RU|4419|4266
Schlüchtern|Schluechtern|DE|5035|953
Pollença|Pollenca|ES|3988|302
Glanerbrug||NL|5222|697
Mala||PE|-1266|-7663
Ouaké|Ouake|BJ|966|138
Maynooth||IE|5338|-659
Jagalūr|Jagalur|IN|1452|7634
Ajara||IN|1612|7421
Bhikshāndārkovil|Bhikshandarkovil|IN|1088|7870
Moraga||US|3783|-12213
Quelfes||PT|3706|-782
Venturosa||BR|-857|-3687
Vitry-le-François|Vitry-le-Francois|FR|4872|458
Friern Barnet||GB|5161|-16
Sonobe||JP|3342|13050
Kretinga||LT|5589|2124
Gongtan||CN|2891|10835
Palangarai||IN|1120|7731
Chenini Nahal||TN|3387|1006
Slaný|Slany|CZ|5023|1409
Virajpet||IN|1220|7581
Pieksämäki|Pieksaemaeki|FI|6230|2713
Arsk||RU|5609|4988
Əhmədbəyli|Ahmadbayli|AZ|3988|4839
Nārnaund|Narnaund|IN|2922|7614
Tak Bai||TH|626|10205
Cocal do Sul||BR|-2860|-4932
Pudūr|Pudur|IN|1144|7768
Krommenie||NL|5250|476
Fada||TD|1719|2158
Otrokovice||CZ|4921|1754
Rožnov pod Radhoštěm|Roznov pod Radhostem|CZ|4946|1814
Bālugaon|Balugaon|IN|2018|8511
Ílhavo|Ilhavo|PT|4060|-867
Torvaianica||IT|4162|1246
Amarante||BR|-624|-4285
Kangaba||ML|1193|-842
Massapequa Park||US|4068|-7346
Puerto Triunfo||CO|587|-7464
Elbeuf||FR|4929|100
Irivēri|Iriveri|IN|1186|7547
Cipó|Cipo|BR|-1110|-3851
Heilbad Heiligenstadt||DE|5138|1014
Navalmoral de la Mata||ES|3989|-554
Bilthra||IN|2613|8389
Alnāvar|Alnavar|IN|1543|7474
Resplendor||BR|-1933|-4126
Nantwich||GB|5307|-252
Tekkeköy|Tekkekoey|TR|4121|3646
Kuna||US|4349|-11642
Khowa||ZA|-3133|2785
Lima Duarte||BR|-2184|-4379
Tuchang||CN|2993|10649
Passagem Franca||BR|-618|-4378
Iyesi||NG|666|318
Gribanovskiy||RU|5145|4196
Foley||US|3041|-8768
Lalla Mimouna||MA|3485|-607
Bahé-Blaon|Bahe-Blaon|CI|667|-734
Promyshlennaya||RU|5491|8564
Palmarito Tochapan||MX|1890|-9764
Cambundi Catembo||AO|-1008|1755
Cambundi||AO|-747|1704|Malanje
Cambundi||AO|-1089|1776|Malanje
Sanxenxo||ES|4240|-881
Parede||PT|3869|-935
Kibara||TZ|-215|3345
Carnaubal||BR|-417|-4094
Buritama||BR|-2107|-5015
Itacarambi||BR|-1510|-4409
Anaimalai||IN|1058|7693
Ruskin||US|2772|-8243
Sīmīn Shahr|Simin Shahr|IR|3701|5423
Jamay||MX|2029|-10271
Bossembélé|Bossembele|CF|527|1765
Hermiston||US|4584|-11929
Nehram||AZ|3912|4546
Terra Boa||BR|-2377|-5244
Siwei||CN|3802|11415
Sitangkai||PH|466|11940
Laem Ngop||TH|1217|10239
Lérida|Lerida|CO|486|-7491
Nederland||US|2997|-9399
Banabuiú|Banabuiu|BR|-531|-3892
Bramhall||GB|5336|-217
Guru Har Sahāi|Guru Har Sahai|IN|3071|7440
Wolfratshausen||DE|4791|1142
Wudong||CN|3021|10734
Araruna||BR|-656|-3574
Glen Parva||GB|5259|-117
Tsuiki||JP|3367|13104
Breyten||ZA|-2630|2999
Petawawa||CA|4589|-7728
Lospalos||TL|-852|12700
Greenfield||US|3632|-12124|California
Blomberg||DE|5194|909
Tangla||IN|2666|9191
Ngerengere||TZ|-675|3812
Heishui||CN|2906|10880
Cacimba de Dentro||BR|-664|-3579
Condeúba|Condeuba|BR|-1490|-4197
Kochkor-Ata||KG|4104|7248
Korsholm||FI|6311|2168
Ashwaubenon||US|4448|-8807
Dolores||UY|-3353|-5822
Tena||EC|-100|-7781
Santa Bárbara|Santa Barbara|GT|1444|-9123
Yirkā|Yirka|IL|3295|3521
Falköping|Falkoeping|SE|5817|1355
Barrett Town||JM|1851|-7780
Serinhisar||TR|3758|2927
Chisasa||ZM|-1211|2550
Jirāba|Jiraba|BD|2391|9032
Pebane||MZ|-1726|3814
Radzionków|Radzionkow|PL|5040|1890
Châtelineau|Chatelineau|BE|5041|452
Zaslawye||BY|5401|2727
Mendarda||IN|2132|7044
Luduş|Ludus|RO|4648|2410
Traiguén|Traiguen|CL|-3825|-7267
Longshe||CN|2953|10821
Massaranduba||BR|-2661|-4901
Harlesden||GB|5154|-25
Poção de Pedras|Pocao de Pedras|BR|-475|-4494
Romsey||GB|5099|-150
Primrose Place||GB|5256|-11
Berga||ES|4210|185
Kanifing||GM|1345|-1667
Tanque Novo||BR|-1355|-4249
Playa del Ingles||ES|2776|-1558
Międzyrzec Podlaski|Miedzyrzec Podlaski|PL|5199|2278
Live Oak||US|3698|-12198|California
Altinópolis|Altinopolis|BR|-2103|-4737
Brockley||GB|5146|-4
Cássia|Cassia|BR|-2058|-4692
Tejuçuoca|Tejucuoca|BR|-399|-3958
Juquiá|Juquia|BR|-2432|-4763
Tradate||IT|4571|891
São Paulo de Frades|Sao Paulo de Frades|PT|4025|-839
Eiras||PT|4025|-842
Morocelí|Moroceli|HN|1412|-8687
Devínska Nová Ves|Devinska Nova Ves|SK|4821|1698
Toay||AR|-3667|-6438
Perdizes||BR|-1935|-4729
Bom Sucesso||BR|-2103|-4476
Sake||CD|-157|2904
Castilleja de la Cuesta||ES|3739|-605
Monsenhor Tabosa||BR|-479|-4006
Taleigao||IN|1547|7383
Albadéria|Albaderia|GN|955|-1010
Balāţah|Balatah|PS|3221|3529
Veracruz||PA|889|-7962
Mahayag||PH|812|12345
Itaquitinga||BR|-767|-3510
Wanshui||CN|2674|10799
Bristol||US|3660|-8219|Virginia
Pallasovka||RU|5005|4689
Novoul’yanovsk|Novoul'yanovsk|RU|5415|4839
Derhachi||UA|5011|3612
Zossen||DE|5222|1345
Terzigno||IT|4080|1449
Steenwijk||NL|5279|612
Ipaba||BR|-1941|-4242
Okolona||US|3814|-8569
Selb||DE|5017|1213
Mboursou Léré|Mboursou Lere|TD|976|1415
Bayside||US|4084|-12406
Sa‘ādat Shahr|Sa'adat Shahr|IR|3008|5313
Kepala Batas||MY|552|10043
Haaltert||BE|5091|400
Jāwad|Jawad|IN|2460|7486
Dutse||NG|1176|934
Adustina||BR|-1053|-3810
San Salvador Atenco||MX|1955|-9892
Tirebolu||TR|4101|3881
Wyckoff||US|4101|-7417
Pouso Redondo||BR|-2726|-4993
Uttarkāshi|Uttarkashi|IN|3073|7844
Basukinath||IN|2439|8709
San Salvo||IT|4204|1473
Gualaceo||EC|-289|-7878
Al-'Alūaṣ|Al-'Aluas|LY|3271|1397
Rožňava|Roznava|SK|4866|2054
Phu Khiao||TH|1638|10213
Woodmere||US|4063|-7371
Wenjī|Wenji|ET|845|3928
Ciudad Guadalupe Victoria||MX|3229|-11510
Kampung Bertam Ulu||MY|229|10219
Bom Jesus do Tocantins||BR|-505|-4861
Gubadag||TM|4208|5995
Corbélia|Corbelia|BR|-2480|-5331
Gescher||DE|5195|700
Rājgarh|Rajgarh|IN|2268|7494|Madhya Pradesh
Ipueiras||BR|-703|-4045|Piauí
La Azulita||VE|871|-7144
Belo Campo||BR|-1504|-4126
Albenga||IT|4405|822
Caconde||BR|-2153|-4664
Sashiōgi|Sashiogi|JP|3591|13958
Ayyalur||IN|1048|7816
Hexing||CN|3074|10782
Elmschenhagen||DE|5429|1019
Kolaccheri||IN|1198|7542
Busko-Zdrój|Busko-Zdroj|PL|5047|2072
Huntington||US|4088|-8550|Indiana
Imperial||US|3285|-11557
Nāranammālpuram|Naranammalpuram|IN|876|7774
Sakassou||CI|745|-529
Puma||TZ|-500|3473
Boumia||MA|3272|-510
Mata Roma||BR|-362|-4311
San Esteban||CL|-3280|-7058
Blantyre||GB|5580|-409
Albolote||ES|3723|-366
Chālakilakākara|Chalakilakakara|IN|1185|7544
Shaktinagar||IN|1636|7736
Piquet Carneiro||BR|-580|-3942
Pokachi||RU|6172|7537
Amroli||IN|2125|7284
Chalāla|Chalala|IN|2141|7117
Wayne||US|4228|-8339|Michigan
Ibititá|Ibitita|BR|-1155|-4198
Banaz||TR|3874|2975
Pradópolis|Pradopolis|BR|-2136|-4807
Ardea||IT|4161|1254
Condeixa-a-Nova||PT|4011|-850
White Settlement||US|3276|-9746
Jenipapo dos Vieiras||BR|-537|-4564
Samālka|Samalka|IN|2853|7709
Kozienice||PL|5158|2155
Sítio Novo|Sitio Novo|BR|-588|-4670
Vimodrone||IT|4551|929
Guapiara||BR|-2418|-4853
Cidreira||BR|-3018|-5021
Xiulin||TW|2412|12163
Svalyava||UA|4855|2299
Pedra Branca do Amapari||BR|78|-5194
Ramsbottom||GB|5365|-232
Mēppādam|Meppadam|IN|932|7649
Horasan||TR|4004|4216
Serra Dourada||BR|-1276|-4395
Crixás|Crixas|BR|-1455|-4997
Tangfang||CN|3139|10931
Minaminagareyama||JP|3584|13990
Mariakerke||BE|5107|368
Indiara||BR|-1714|-4999
Mémót|Memot|KH|1183|10618
Lutuhyne||UA|4840|3921
Takanini||NZ|-3704|17493
Kaouéni|Kaoueni|YT|-1277|4522
Grand Gosier||HT|1819|-7192
Eloy||US|3276|-11155
Madambakkam||IN|1285|8005
Paulino Neves||BR|-272|-4253
Trentola-Ducenta||IT|4098|1417
Beckley||US|3778|-8119
Nongpoh||IN|2590|9188
Visé|Vise|BE|5074|570
Conglin||CN|2903|10697
Mahiari||IN|2259|8824
Porteiras||BR|-753|-3912
Souto Soares||BR|-1209|-4164
Plast||RU|5437|6081
Naraina||IN|2679|7521
Kokōtamangalam South|Kokotamangalam South|IN|968|7636
Mentana||IT|4204|1264
Ilhota||BR|-2690|-4883
Alfragide||PT|3873|-922
Ouinhi||BJ|708|248
Gossau||CH|4742|925
Monzón|Monzon|ES|4191|19
Mahébourg|Mahebourg|MU|-2041|5770
Broad Ripple||US|3987|-8614
Bredbury||GB|5342|-212
Teonthar||IN|2498|8164
Kiruna||SE|6786|2023
El Segundo||US|3392|-11842
Jigani||IN|1279|7764
Ribeirópolis|Ribeiropolis|BR|-1054|-3742
Wakaf Baharu||MY|612|10220
Sumé|Sume|BR|-767|-3688
Solânea|Solanea|BR|-675|-3566
Nayāgarh|Nayagarh|IN|2013|8510
Nerviano||IT|4555|898
Kusum Pur||IN|2855|7716
Hochheim am Main||DE|5001|835
Benešov|Benesov|CZ|4978|1469
Mwingi||KE|-94|3806
São Sepé|Sao Sepe|BR|-3016|-5357
Den Chai||TH|1798|10005
Piranga||BR|-2068|-4330
Poio||ES|4245|-869
Chisec||GT|1581|-9029
Takatsukadai||JP|3458|13573
Río Blanco|Rio Blanco|NI|1293|-8522
Heysham||GB|5404|-289
Eravattūr|Eravattur|IN|1158|7574
Holden||US|4235|-7186
Tapauá|Tapaua|BR|-563|-6318
Taxkowrük|Taxkowruek|CN|4389|8131
Nawābganj|Nawabganj|IN|2686|8214|Uttar Pradesh
Karratha||AU|-2074|11685
Villaquilambre||ES|4265|-556
Maghar||IN|2676|8313
São Pedro da Cova|Sao Pedro da Cova|PT|4114|-850
Avenel||US|4058|-7429
Manaquiri||BR|-343|-6046
Ting Kau||HK|2237|11408
Maféré|Mafere|CI|542|-303
Varam||IN|1190|7541
Ryl’sk|Ryl'sk|RU|5157|3468
East Setauket||US|4094|-7310
San Fernando de Monte Cristi||DO|1985|-7165
Vila Real||PT|4130|-774
Nong Kung Si||TH|1665|10330
Londuimbali||AO|-1224|1532
Parvomay||BG|4210|2522
Kalodzishchy||BY|5394|2778
Vanier||CA|4544|-7566
Tadó|Tado|CO|526|-7656
Duayaw-Nkwanta||GH|717|-210
Bechem||GH|709|-202
Nīkshahr|Nikshahr|IR|2623|6021
Banlung||KH|1374|10699
Sadabe||MG|-1863|4770
Ambohitrolomahitsy||MG|-1870|4768
Amboanjo||MG|-2200|4785
Kudepsta||RU|4350|3989
Nevel’sk|Nevel'sk|RU|4668|14186
Scarborough||TT|1118|-6074
Kasanda||UG|56|3180
Yangirabot||UZ|4003|6596
Bến Thủy|Ben Thuy|VN|1865|10570
Zvečan|Zvecan|XK|4291|2084
Ongallur-I||IN|1080|7622
Trung Phụng|Trung Phung|VN|2100|10583
Pamiers||FR|4312|161
Kaset Sombun||TH|1628|10195
Púchov|Puchov|SK|4912|1833
Goodlettsville||US|3632|-8671
Montereau-Fault-Yonne||FR|4838|295
San Diego||CR|990|-8400
Hilvan||TR|3759|3896
Fayetteville||US|3345|-8445|Georgia
Stekene||BE|5121|404
Itajobi||BR|-2132|-4905
Westbury||GB|5126|-219
Chuk Yuen North Estate||HK|2235|11419
Miyazu||JP|3554|13520
Bicholim||IN|1559|7395
Ermenek||TR|3664|3289
Colchester||US|4454|-7315
Horsham||AU|-3671|14220
Hukumpeta||IN|1699|8180
Piatã|Piata|BR|-1315|-4177
Eutin||DE|5414|1061
Altoona||US|4164|-9346|Iowa
Mabubas||AO|-852|1369
Piñas|Pinas|EC|-368|-7968
Terrell||US|3274|-9628
Ubrique||ES|3668|-545
Guisborough||GB|5453|-106
Coronda||AR|-3197|-6092
Arai||JP|3468|13757|Shizuoka
Tapiramutá|Tapiramuta|BR|-1185|-4079
Saint-Joseph||MQ|1467|-6104
Ayer Itam||MY|540|10028
Dunaharaszti||HU|4735|1910
Palaú|Palau|MX|2789|-10142
Denderleeuw||BE|5089|408
Tulle||FR|4527|177
Bārah|Barah|SD|1370|3037
L'Isle-sur-la-Sorgue||FR|4392|505
El Quisco||CL|-3340|-7169
San Antonio Oeste||AR|-4073|-6495
Bacabeira||BR|-297|-4432
Valvachatottam||IN|828|7726
Wath upon Dearne||GB|5350|-135
Bijaipur||IN|2605|7737
Sestri Levante||IT|4427|940
Este||IT|4522|1166
Serafina Corrêa|Serafina Correa|BR|-2871|-5194
Dukku||NG|1082|1077
Bhan||PK|2656|6772
Artesia||US|3387|-11808
Svilengrad||BG|4177|2620
Iwai||JP|3575|13923|Tokyo
Garhshankar||IN|3122|7614
Torremaggiore||IT|4169|1529
Žiar nad Hronom|Ziar nad Hronom|SK|4859|1885
South Ogden||US|4119|-11197
Dzuunmod||MN|4771|10695
Zuunmod||MN|4771|10695
Kushk||AF|3330|6195
Dirba||IN|3007|7600
Huwei||CN|2991|10764
Bage'awati||CN|3849|7754
Octeville||FR|4963|-164
Realeza||BR|-2577|-5353
Katerynivka||UA|4856|3918
Isernia||IT|4160|1423
Kavalerovo||RU|4427|13505
Mostyska||UA|4979|2315
Rānpur|Ranpur|IN|2235|7171
Mula||ES|3804|-149
Frinton-on-Sea||GB|5183|124
Dukli||IN|2380|9130
Medvedovskaya||RU|4545|3902
Manjhanpur||IN|2553|8138
Bato||PH|1335|12337
Carmópolis|Carmopolis|BR|-1065|-3699
Guajará|Guajara|BR|-755|-7258
La Sierpe||CU|2177|-7927
Bermeo||ES|4342|-272
Puerto Aysén|Puerto Aysen|CL|-4540|-7269
Wang Tau Hom||HK|2234|11419
Mihona||IN|2628|7898
Palmela||PT|3857|-890
Gothara||IN|2807|7582
Tezoyuca||MX|1959|-9891
Novouzensk||RU|5046|4814
Sint-Oedenrode||NL|5157|546
Teboulbou||TN|3385|1011
Tibau do Sul||BR|-619|-3509
Long’e|Long'e|CN|2581|10921
Buulobarde||SO|385|4557
Muttenz||CH|4752|765
Dalain Hob||CN|4197|10106
Katsuura||JP|3515|14032
Jattial||PK|3388|7244
Terra Rica||BR|-2273|-5262
Barbastro||ES|4204|13
Mākum|Makum|IN|2749|9544
Okromodou||CI|535|-568
Shenzhenwan||CN|2249|11394
La Vista||US|4118|-9603
Tassin-la-Demi-Lune||FR|4575|479
Kamenz||DE|5127|1409
Kalghatgi||IN|1518|7497
Gemerek||TR|3918|3607
Malampaka||TZ|-313|3353
Governador Celso Ramos||BR|-2731|-4856
Glace Bay||CA|4620|-5996
Ntungamo||UG|-88|2965|Western Region
Trzcianka||PL|5304|1646
Tobré|Tobre|BJ|1019|213
Samobor||HR|4580|1572
Bad Reichenhall||DE|4773|1288
Owase||JP|3407|13620
Bodmin||GB|5047|-472
Zarumilla||PE|-350|-8027
Al Khabrā’|Al Khabra'|SA|2607|4362
Hanover||US|4211|-7081|Massachusetts
Tanakpur||IN|2907|8011
Eruvatti||IN|1181|7553
Merta Road||IN|2672|7392
Piossasco||IT|4499|746
Zé|Ze|BJ|678|230
Undera||IN|2235|7313
Lugoba||TZ|-645|3833
Mifune||JP|3272|13082
Tanque Verde||US|3225|-11074
San Miniato||IT|4368|1085
Hînceşti|Hincesti|MD|4683|2859
Qalansuwa||IL|3228|3498
Glenvar Heights||US|2571|-8033
Altınova|Altinova|TR|3922|2679
Pridonskoy||RU|5168|3907
Krasnoobsk||RU|5492|8299
Tupungato||AR|-3337|-6915
Khed||IN|1772|7340
Eğirdir|Egirdir|TR|3787|3085
Ga-Malakhe||ZA|-3081|3033
Torrox||ES|3676|-395
Ngara||TZ|-251|3066
São João do Soter|Sao Joao do Soter|BR|-511|-4381
Xiangshui||CN|3066|10819
Hayling Island||GB|5078|-97
Caldes de Montbui||ES|4163|217
Pendleton||US|4567|-11879
Dorchester||GB|5072|-243
Pozo Almonte||CL|-2026|-6979
Sultanpur||IN|3121|7520|Punjab
Kutiyāna|Kutiyana|IN|2162|6998
Centerville||US|4092|-11187|Utah
Đakovo|GJakovo|HR|4531|1841
San Jorge||AR|-3190|-6186
Boa Vista do Tupim||BR|-1266|-4061
Bonny||NG|445|717
Fafe||PT|4145|-817
Požega|Pozega|HR|4534|1769
Ahor||IN|2537|7278
Monkey Bay||MW|-1408|3492
Brzesko||PL|4997|2061
Sirālkoppa|Siralkoppa|IN|1438|7525
Cariamanga||EC|-433|-7956
Ra-ngae||TH|630|10173
Bakhmach||UA|5118|3283
Winburg||ZA|-2852|2701
Dour||BE|5040|378
Malhada||BR|-1434|-4377
Sant Celoni||ES|4169|249
Sithurajapuram||IN|942|7779
Colwood||CA|4843|-12349
Zhouxi||CN|2648|10792
Gilching||DE|4811|1129
Menzelinsk||RU|5573|5310
Marche-en-Famenne||BE|5023|534
Sibanicú|Sibanicu|CU|2124|-7753
Linnei||TW|2376|12062
La Libertad||SV|1349|-8932
Nova Ipixuna||BR|-492|-4908
Bad Arolsen||DE|5138|901
Destelbergen||BE|5106|380
Janeng||BW|-2542|2555
Sayville||US|4074|-7308
Vandalūr|Vandalur|IN|1289|8008
Frederikssund||DK|5584|1207
Braunstone||GB|5262|-118
Bayındır|Bayindir|TR|3822|2765
Moreh||IN|2425|9430
Clarksdale||US|3420|-9057
Springfield||US|4070|-7433|New Jersey
Eltville||DE|5003|812
Stockach||DE|4785|901
Chelamartam||IN|1014|7646
Pak Tin Estate||HK|2234|11417
Balaguer||ES|4179|81
Challapalle||IN|1612|8093
Bang Rakam||TH|1676|10012
Cafayate||AR|-2607|-6598
Sabana Grande de Boyá|Sabana Grande de Boya|DO|1894|-6979
Devizes||GB|5135|-199
Konārka|Konarka|IN|1989|8610
La Magdalena Tlaltelulco||MX|1928|-9820
Northallerton||GB|5434|-143
Bua Yai||TH|1559|10243
Boden||SE|6583|2169
Macatuba||BR|-2250|-4871
Gandevi||IN|2081|7300
Fairview Heights||US|3859|-8999
Norwalk||US|4124|-8262|Ohio
Tiwi||PH|1346|12368
Tuchkovo||RU|5560|3647
Sawang Daen Din||TH|1748|10346
Bouguenais||FR|4718|-162
San Carlos Park||US|2647|-8180
Āchāripallam Vāniyakudi|Acharipallam Vaniyakudi|IN|817|7738
Mwandiga||TZ|-483|2966
Peralassery||IN|1183|7548
Salinas de Hidalgo||MX|2263|-10171
Obrenovac||RS|4465|2020
Dongjiang||CN|3338|10495
Saint Ives||GB|5233|-8
Bara Uchāna|Bara Uchana|IN|2947|7618
Awendo||KE|-91|3453|Migori County
Awendo||KE|-50|3440|Homa Bay County
Lede||BE|5097|399
Liang||BN|468|11450
Saoula||DZ|3670|302
Tin Wan||HK|2225|11415
Yecapixtla||MX|1888|-9886
Kāmākhyānagar|Kamakhyanagar|IN|2093|8554
Arkalgūd|Arkalgud|IN|1276|7606
Concord||US|4246|-7135|Massachusetts
Nanaku||JP|4040|14127
Longfield||GB|5140|30
Budhni||IN|2279|7768
Danilov||RU|5819|4017
Springfield||US|3651|-8688|Tennessee
Zeramedine||TN|3558|1073
Oshmyany||BY|5442|2594
Villanueva de la Cañada|Villanueva de la Canada|ES|4045|-400
Pinarāyi|Pinarayi|IN|1180|7548
Qormi||MT|3588|1447
New Milford||US|4094|-7402
Zhuzilin||CN|2254|11402
Pailitas||CO|896|-7362
Savigliano||IT|4465|766
Vasil’yevo|Vasil'yevo|RU|5583|4872
Busolwe||UG|85|3393
Nyamunuka||UG|-83|3009
Druzhba||UZ|4122|6131
Ehen Hudag||CN|3921|10167
Nyon||CH|4638|624
North Attleborough Center||US|4197|-7132
Santo Antônio do Leverger|Santo Antonio do Leverger|BR|-1587|-5608
Kukmor||RU|5619|5089
Country Club Hills||US|4157|-8772
Liangping||CN|3112|10997|Chongqing
Wang Tau Hom Estate||HK|2234|11419
Ma'rib||YE|1546|4533
Mocha||YE|1332|4325
Jędrzejów|Jedrzejow|PL|5064|2030
Sierre||CH|4629|754
Baitu||CN|3060|10881
Verneuil-sur-Seine||FR|4897|196
Verrières-le-Buisson|Verrieres-le-Buisson|FR|4875|227
Pāchchal|Pachchal|IN|1251|7856
Navalpattu||IN|1075|7878
Lemont||US|4167|-8800
Sartell||US|4562|-9421
São Paulo do Potengi|Sao Paulo do Potengi|BR|-590|-3576
Goth Radhan||PK|2720|6795
Bo Phloi||TH|1433|9951
Schneeberg||DE|5059|1264
Vathirairuppu||IN|964|7764
Diepholz||DE|5261|837
Dyersburg||US|3603|-8939
Sivagiri||IN|1112|7779|Tamil Nadu
Achkhoy-Martan||RU|4319|4528
Solothurn||CH|4721|754
Bāwal|Bawal|IN|2807|7658
Defiance||US|4128|-8436
Shuangjiang||CN|2597|10892|Guizhou
Akkol’|Akkol'|KZ|5330|6960
El Harhoura||MA|3394|-693
Belyy Yar||RU|6126|7324
Beltsville||US|3903|-7691
Hanumana||IN|2478|8210
Vatomandry||MG|-1933|4898
Holzkirchen||DE|4788|1170
Fót|Fot|HU|4762|1919
Urziceni||RO|4472|2663
Porathissery||IN|1038|7620
Kwun Tong||HK|2231|11422
Thaba-Tseka||LS|-2952|2861
Amaliáda|Amaliada|GR|3780|2135
Plavsk||RU|5371|3729
Sainte-Catherine||CA|4540|-7358|Quebec
Floreşti|Floresti|MD|4789|2829
Vallam||IN|1072|7906
Santa Maria||PH|655|12547|Davao Region
Adelfia||IT|4100|1687
Young||UY|-3270|-5763
Fudong||CN|2312|10000
Lixin||CN|3491|10508
Āmta|Amta|IN|2258|8801
Serinyol||TR|3636|3621
Centralia||US|4672|-12295
Pontivy||FR|4807|-297
Zaragoza||MX|1977|-9756
Caledon||ZA|-3423|1943
Pitimbu||BR|-747|-3481
Chalmette||US|2994|-8997
Vāda|Vada|IN|1965|7315
Puerto Deseado||AR|-4775|-6590
Kadod||IN|2122|7322
La Providencia Siglo XXI||MX|2006|-9872
Shorewood||US|4152|-8820
Wādī 'Utbah|Wadi 'Utbah|LY|2610|1356
Baia Sprie||RO|4766|2369
Ferndale||US|3918|-7664|Maryland
Valavanur||IN|1192|7958
Khapat||IN|2165|6961
Mount Vernon||US|4039|-8249|Ohio
Água Clara|Agua Clara|BR|-2045|-5288
Lillerød|Lillerod|DK|5587|1235
Bābai|Babai|IN|2270|7793
Le Vésinet|Le Vesinet|FR|4889|213
Rochford||GB|5158|71
High Blantyre||GB|5578|-410
Zhaoxing||CN|2591|10918
Plumstead||GB|5148|8
Segev Shalom||IL|3120|3484
Barra de Santo Antônio|Barra de Santo Antonio|BR|-940|-3551
Mizdah||LY|3145|1299
Greenfield Park||CA|4549|-7346
Korgan||TR|4082|3735
Bousso||TD|1048|1671
Andada||IN|2166|7302
Westchester||US|4185|-8788|Illinois
Shimobuchi||JP|3439|13579
Bluffton||US|3224|-8086
Beri Khās|Beri Khas|IN|2870|7658
Chelak||UZ|3992|6686
Boguszów-Gorce|Boguszow-Gorce|PL|5076|1620
Sallanches||FR|4594|663
Moussadou||GN|877|-862
Dera Māndi|Dera Mandi|IN|2844|7718
Laoang||PH|1257|12501
Tifton||US|3145|-8351
Cobham||GB|5133|-41
Bytów|Bytow|PL|5417|1749
Auburn||US|4219|-7184|Massachusetts
Linhe||CN|3832|10637
Gryfice||PL|5392|1520
Cham||CH|4718|846
Przasnysz||PL|5302|2088
Bad Langensalza||DE|5111|1065
Vári|Vari|GR|3783|2380
Marienberg||DE|5065|1316
Hale||GB|5338|-233
Ellinikó|Elliniko|GR|3789|2374
Mungaa||TZ|-497|3488
Chanaje||IN|1886|7295
Nipomo||US|3504|-12048
Media Luna||CU|2014|-7744
Laurel||US|3764|-7751|Virginia
Abreus||CU|2228|-8057
Cabeceiras de Basto||PT|4151|-799
Bản Na Hỷ|Ban Na Hy|VN|1956|10453
Sāmbūrvadakara|Samburvadakara|IN|900|7739
Qaşr Khiyār|Qasr Khiyar|LY|3270|1385
Cucuyagua||HN|1465|-8887
Melegnano||IT|4536|932
Montivilliers||FR|4955|19
Isogo||JP|3541|13962
Lakinsk||RU|5602|3995
Saint Pierre||MU|-2022|5753
Nowogard||PL|5367|1512
San Felipe||MX|3103|-11484|Baja California
Taylor||US|3057|-9741|Texas
Penrith||GB|5467|-276
Thorapadi||IN|1289|7912
Ozumba de Alzate||MX|1904|-9880
Atalaya||PE|-1073|-7376
Pacho||CO|513|-7416
North Decatur||US|3379|-8431
Türkmengala|Tuerkmengala|TM|3742|6234
Vilshofen||DE|4863|1319
Tōbetsu|Tobetsu|JP|4322|14152
Brixham||GB|5039|-352
Morganton||US|3575|-8168
Kam Ying||HK|2242|11424
Karingal||IN|824|7724
Santa Rosa Treinta||MX|1870|-9918
Nal Khera||IN|2384|7624
Arcore||IT|4563|932
Danville||US|3765|-8477|Kentucky
Az Zuwāydah|Az Zuwaydah|PS|3144|3438
Heidenau||DE|5097|1387
Buckingham||CA|4559|-7542
Piriyāpatna|Piriyapatna|IN|1233|7610
Merelbeke||BE|5099|375
Touagui||CI|543|-656
Domont||FR|4903|233
Los Reyes de Juárez|Los Reyes de Juarez|MX|1895|-9780
Bobingen||DE|4827|1083
Nohsa||IN|2557|8506
Jask||IR|2565|5778
Puerto López|Puerto Lopez|CO|410|-7296
São Vicente Férrer|Sao Vicente Ferrer|BR|-759|-3549|Pernambuco
Nambingué|Nambingue|CI|1005|-534
Orta Nova||IT|4133|1571
Poronaysk||RU|4922|14309
Phaphūnd|Phaphund|IN|2660|7946
Shpola||UA|4901|3139
Mulanje||MW|-1603|3550
Kampung Teluk Kemang||MY|246|10186
Sarangpore||IN|2164|7305
Nabunturan||PH|761|12597
Alvarães|Alvaraes|BR|-322|-6480
Babrāla|Babrala|IN|2826|7841
Denville||US|4089|-7448
Barrington||US|4174|-7131
Ilanskiy||RU|5624|9607
Ushibukamachi||JP|3220|13002
Diourouzon||CI|689|-752
Vīrnūr|Virnur|IN|1184|7785
Washington||US|4070|-8941|Illinois
Kumla||SE|5913|1514
Losheim||DE|4951|675
Phoenixville||US|4013|-7551
Mercedes||US|2615|-9791
Ajaigarh||IN|2490|8026
Center Point||US|3365|-8668
Cafelândia|Cafelandia|BR|-2180|-4961|São Paulo
San Lorenzo||CO|150|-7722
Camoapa||NI|1238|-8551
Islamgarh||PK|3319|7384
Baihar||IN|2210|8055
Navarro||AR|-3501|-5928
Malīhābād|Malihabad|IN|2692|8071
Péruwelz|Peruwelz|BE|5051|359
Araçagi|Aracagi|BR|-685|-3538
Scordia||IT|3730|1484
Lemay||US|3853|-9028
Mangueirinha||BR|-2594|-5218
Jhūsi|Jhusi|IN|2544|8191
Gennep||NL|5170|597
Ürgüp|UErguep|TR|3863|3491
Fartura||BR|-2339|-4951
Wassenberg||DE|5110|615
Natiaboani||BF|1170|51
Wolcott||US|4160|-7299
Itapiranga||BR|-2717|-5371
Trajpar||IN|2282|7087
Suchiapa||MX|1662|-9310
Blanquefort||FR|4491|-64
Vammala||FI|6133|2290
Norcross||US|3394|-8421
Salitre||BR|-728|-4046
Fortim||BR|-445|-3780
Troutdale||US|4554|-12239
Maardu||EE|5947|2498
Santa Clara del Mar||AR|-3783|-5751
Pudusseri||IN|1076|7679
Gubin||PL|5195|1473
Oak Grove||US|4542|-12264
San Tin||HK|2237|11418|Sha Tin
Sun Tin Wai||HK|2237|11419
Anáhuac|Anahuac|MX|2724|-10013
North Valley Stream||US|4069|-7370
Añisoc|Anisoc|GQ|187|1077
Sacile||IT|4595|1250
Aimogasta||AR|-2856|-6681
Whickham||GB|5495|-168
Pattamadai||IN|867|7758
Colle di Val d'Elsa||IT|4342|1113
Cuncolim||IN|1518|7399
Yajalón|Yajalon|MX|1717|-9233
Gadouan||CI|666|-617
Mittweida||DE|5099|1298
Bode Saadu||NG|894|478
Roxas||PH|1712|12162|Cagayan Valley
Balezino||RU|5798|5301
Minamichita||JP|3468|13701
Easton||US|3877|-7608|Maryland
Thap Than||TH|1546|9989
Kranzadougou||CI|648|-720
Pathalgaon||IN|2256|8346
Rijau||NG|1110|526
Baliguda||IN|2020|8391
Āsind|Asind|IN|2573|7433
Easthampton||US|4227|-7267
Saffron Walden||GB|5202|24
Osimo||IT|4349|1348
Ifanadiana||MG|-2130|4763
Bothell West||US|4781|-12224
Al Baţţālīyah|Al Battaliyah|SA|2543|4963
Changlong||CN|3031|10741
Swift Current||CA|5028|-10780
Vāghodia|Vaghodia|IN|2231|7340
Getúlio Vargas|Getulio Vargas|BR|-2789|-5223
Venezuela||CU|2174|-7879
Nauen||DE|5261|1287
Kanungu||UG|-96|2979
Gombe||UG|20|3209
Kiryandongo Refugee Camp||UG|194|3217
Yanqul||OM|2359|5654
Alpignano||IT|4509|752
Kashin||RU|5736|3761
Tahlequah||US|3592|-9497
Yujing||TW|2312|12046
Sudak||UA|4485|3497
Hazel Park||US|4246|-8310
Cardedeu||ES|4164|236
Ario de Rosales||MX|1921|-10171
San Juan Bautista||PY|-2667|-5714
Muhe||CN|3502|10613
Sigmaringen||DE|4809|923
Douglas||US|3134|-10955
Opelousas||US|3053|-9208
Douarnenez||FR|4810|-433
Dabas||HU|4719|1931
Rypin||PL|5307|1941
Bang Ban||TH|1437|10049
Elmalı|Elmali|TR|3674|2992
Huai Yot||TH|779|9963
Nazareth||IN|856|7797
Grafton||US|4221|-7169
Samurou||IN|2470|9390
Sandalfoot Cove||US|2634|-8019
Peqin||AL|4105|1975
Edmundston||CA|4737|-6833
Madhuban||IN|2378|9129|Tripura
Bergschenhoek||NL|5199|450
Brenham||US|3017|-9640
Tessenderlo||BE|5107|509
Īlkhchī|Ilkhchi|IR|3794|4598
Porto Empedocle||IT|3729|1352
Pelileo||EC|-133|-7855
Cacahoatán|Cacahoatan|MX|1499|-9217
Popovo||BG|4335|2623
Roseau||DM|1530|-6139
Suzzara||IT|4499|1074
San Felice A Cancello||IT|4102|1449
Severo-Zadonsk||RU|5403|3840
Hille||DE|5233|875
Tadaoka-higashi||JP|3449|13540
Tanauan||PH|1111|12502|Eastern Visayas
Opa-locka||US|2590|-8025
Shintomi||JP|3206|13149
Beaver Dam||US|4346|-8884
Coalinga||US|3614|-12036
Stockelsdorf||DE|5389|1065
Nochistlán de Mejía|Nochistlan de Mejia|MX|2136|-10285
Seymour||US|4140|-7308|Connecticut
Arfa Moussaïa|Arfa Moussaia|GN|1077|-1137
Lālpettai|Lalpettai|IN|1130|7956
Plácido de Castro|Placido de Castro|BR|-1034|-6719
Kiminini||KE|89|3492
Bagh||PK|3119|7235|Punjab
Sālūmbar|Salumbar|IN|2414|7404
Kumagunnam||NG|1315|1063
Savanna-la-Mar||JM|1822|-7813
Biggleswade||GB|5209|-26
Medvezh’yegorsk|Medvezh'yegorsk|RU|6291|3446
Xigaoshan||CN|3373|10539
Malahide||IE|5345|-615
Coaraci||BR|-1464|-3955
Bad Säckingen|Bad Sackingen|DE|4755|795
Guane||CU|2220|-8409
’Aïn el Berd|'Ain el Berd|DZ|3536|-51
Konstancin-Jeziorna||PL|5209|2112
Bareggio||IT|4548|900
Belém|Belem|PT|3870|-919
Santa María|Santa Maria|AR|-2669|-6605
As Sallūm|As Sallum|EG|3155|2516
Osny||FR|4907|206
Sonkach||IN|2297|7635
Herve||BE|5064|579
Filingué|Filingue|NE|1435|332
Aconibe||GQ|130|1094
Hohenstein-Ernstthal||DE|5080|1271
Bovisio-Masciago||IT|4561|915
Hitoto||JP|3699|13690
Lidzbark Warmiński|Lidzbark Warminski|PL|5413|2058
Stockerau||AT|4838|1622
Eilenburg||DE|5146|1263
Tàrrega|Tarrega|ES|4165|114
Resen||MK|4109|2101
Cabayangan||PH|741|12573
Roseto degli Abruzzi||IT|4267|1401
Madarounfa||NE|1331|716
Jenison||US|4291|-8579
Cohoes||US|4277|-7370
Saluzzo||IT|4465|749
Koppies||ZA|-2724|2757
Ceglie Messapica||IT|4065|1752
Le Pecq||FR|4889|210
Manzanares||CO|525|-7515
Segbwema||SL|799|-1095
Bonito||BR|-136|-4731|Pará
Zhongling||CN|2830|10896
Ijoko||NG|674|326
Anak Bukit||MY|618|10038
Swansea||US|4175|-7119
Hidalgo||MX|2597|-10045
Herzele||BE|5089|389
Guérande|Guerande|FR|4733|-243
Donna||US|2617|-9805
Illertissen||DE|4822|1010
Jāmbai|Jambai|IN|1147|7764
Mucur||TR|3906|3438
Vienna||US|3890|-7727
Pinewood||US|2587|-8022
Jiangjia||CN|2939|10682
San Estanislao||CO|1040|-7515
L'Ancienne-Lorette||CA|4679|-7135
Vallensbæk|Vallensbaek|DK|5562|1239
Cổ Lóa|Co Loa|VN|2112|10587
Lansdale||US|4024|-7528
Maranhãozinho|Maranhaozinho|BR|-224|-4586
Blanchardstown||IE|5339|-638
San Francisco Tlalcilalcalpan||MX|1929|-9977
Vostryakovo||RU|5540|3781
Nyamuswa||TZ|-190|3402
Guadalupe Victoria||MX|2445|-10412
Langru||CN|3689|7962
Kōtekāra|Kotekara|IN|1279|7487
Tolentino||IT|4321|1329
Sekimachi-minami||JP|3572|13958
Cowley||GB|5173|-121
Harringay||GB|5158|-10
Desa Parkcity||MY|319|10163
Floirac||FR|4483|-53
Chāndāmeta|Chandameta|IN|2219|7873
Tafresh||IR|3469|5002
Eibergen||NL|5210|665
Seka||TH|1793|10396
Turgutreis||TR|3702|2727
Zvenyhorodka||UA|4908|3096
Sevierville||US|3587|-8356
Saint Peter Port||GG|4946|-254
Chickasha||US|3505|-9794
Kiphire||IN|2587|9479
Kingsland||US|3080|-8169
Bobangui||CF|405|1812
Bánovce nad Bebravou|Banovce nad Bebravou|SK|4872|1826
Khātra|Khatra|IN|2298|8685
Uthal||PK|2581|6662
Phum Ânlŭng Vĭl|Phum Anlung Vil|KH|1308|10324
Novoukrayinka||UA|4832|3152
Gunzenhausen||DE|4912|1076
Albignasego||IT|4535|1187
Uvalde||US|2921|-9979
Snuol||KH|1207|10642
Enfield Lock||GB|5167|-3
El Crucero||NI|1199|-8631
Hillcrest Heights||US|3883|-7696
Hilchenbach||DE|5100|811
Xangri-lá|Xangri-la|BR|-2980|-5004
Yuxi||CN|3032|10578|Chongqing
Gorāya|Goraya|IN|3112|7577
Stuart||US|2720|-8025
Ersheng||CN|2947|10677
La Esperanza||GT|1487|-9156
Bogatynia||PL|5091|1496
Loma Plata||PY|-2238|-5984
Sundakkāmpālaiyam|Sundakkampalaiyam|IN|1057|7721
Hondarribia|Fuenterrabia|ES|4337|-180
Petitgoa I||CI|612|-671
Tasbuget||KZ|4477|6555
Wadern||DE|4954|689
Fairhaven||US|4164|-7090
Avon||US|3976|-8640|Indiana
Tita||BF|1192|-252
Clevelândia|Clevelandia|BR|-2640|-5235
La Maná|La Mana|EC|-94|-7923
Lukut||MY|257|10183
Tostado||AR|-2923|-6177
Zachary||US|3065|-9116
Morretes||BR|-2548|-4883
Wendelstein||DE|4935|1115
Kochenëvo|Kochenevo|RU|5501|8221
Red Wing||US|4456|-9253
Bohnice||CZ|5013|1442
Hofgeismar||DE|5150|938
San Antonio Acahualco||MX|1928|-9977
Lapai||NG|904|657
Piancó|Pianco|BR|-720|-3793
Proletar||TJ|4017|6950
Santa Lucía|Santa Lucia|UY|-3445|-5639
Sikeston||US|3688|-8959
Jasaan||PH|865|12476
Sindkhed Raja||IN|1995|7613
Camaná|Camana|PE|-1662|-7271
Łapy|Lapy|PL|5299|2288
Gargždai|Gargzdai|LT|5571|2139
Susner||IN|2395|7609
Pupiales||CO|87|-7764
Erba||IT|4581|923
Bethpage||US|4074|-7348
Toyota||JP|4075|14125|Aomori
Bilohirsk||UA|4506|3460
Erenhot||CN|4365|11198
Neópolis|Neopolis|BR|-1032|-3658
Boshrūyeh|Boshruyeh|IR|3387|5743
Kindi||BF|1244|-203
Zafra||ES|3843|-642
Namponkoré|Namponkore|BF|1174|178
Sam Shing||HK|2238|11398
Concord||US|3852|-9036|Missouri
Burgdorf||CH|4706|763
Andes||CO|566|-7588
Königslutter am Elm|Koenigslutter am Elm|DE|5225|1082
Flowing Wells||US|3229|-11101
‘Ewa Beach|'Ewa Beach|US|2132|-15801
Sertanópolis|Sertanopolis|BR|-2306|-5104
Kuoshi'airike||CN|3862|7728
Cajari||BR|-332|-4501
Bharwāri|Bharwari|IN|2556|8149
Petersberg||DE|5056|971
Bad Salzungen||DE|5081|1024
Burutu||NG|535|551
Bridgeview||US|4175|-8780
Fairview Park||US|4144|-8186
Ilinden||MK|4199|2158
Laguna Woods||US|3361|-11773
Aveiro||BR|-361|-5533
Chendrappini||IN|1036|7613
Yemva||RU|6259|5086
Ibitiara||BR|-1265|-4222
Rāni Khera|Rani Khera|IN|2871|7703
Midar||MA|3494|-353
Tønder|Tonder|DK|5493|887
Aabenraa||DK|5504|942
Bituruna||BR|-2616|-5155
Wu'erqi||CN|3732|7956
Bhainsdehi||IN|2164|7763
Bukomero||UG|70|3203
Mount Clemens||US|4260|-8288
Cañon City|Canon City|US|3844|-10524
Saint Michael||US|4521|-9366
South River||US|4045|-7439
Dajabón|Dajabon|DO|1955|-7171
Kankauli||IN|1627|7371
Fort Thomas||US|3908|-8445
Tlaltenango de Sánchez Román|Tlaltenango de Sanchez Roman|MX|2178|-10330
Nampundwe||ZM|-1551|2792
Santa Margarida||BR|-2038|-4225
Seeheim-Jugenheim||DE|4976|865
Zvenigorod||RU|5573|3686
Kampung Tanjung Karang||MY|342|10118
Alcañiz|Alcaniz|ES|4105|-13
Klosterneuburg||AT|4831|1633
Poço Fundo|Poco Fundo|BR|-2178|-4596
Jutou||CN|3482|10503
Faxinal||BR|-2400|-5132
Gokavaram||IN|1726|8185
Sunset||US|2571|-8035
Nova Resende||BR|-2113|-4642
Padampur||IN|2100|8306|Odisha
Prospect Heights||US|4210|-8794
Bou Hadjar||DZ|3650|811
Curti||IN|1542|7402
Loxstedt||DE|5347|865
Kirchhain||DE|5083|893
San Ignacio de Sabaneta||DO|1948|-7134
Las Cabezas de San Juan||ES|3698|-594
Nambiyūr|Nambiyur|IN|1136|7732
Griffith||US|4153|-8742
Caridade||BR|-423|-3919
Lochapada||IN|1933|8480
Caronno Pertusella||IT|4560|905
Estelle||US|2985|-9011
Sulzbach||DE|4930|706
Namysłów|Namyslow|PL|5108|1772
Feira||PT|4093|-854
Butiama||TZ|-177|3397
Fazakerley||GB|5346|-293
Kishapu||TZ|-362|3387
Aki||JP|3350|13390
Schofield Barracks||US|2150|-15807
Hückeswagen|Hueckeswagen|DE|5115|734
Las Gabias||ES|3714|-367
Búzi|Buzi|MZ|-1986|3447
Kamuhanda / Ruyenzi||RW|-197|2998
Tianjia||CN|3009|10586
Forssa||FI|6081|2362
Bargūr|Bargur|IN|1254|7836
Bon Air||US|3752|-7756
Saint-Cyr-l'École|Saint-Cyr-l'Ecole|FR|4880|207
Yabase||JP|3550|13368
Xiaojia||CN|3029|10647
Ripon||GB|5414|-153
Dharampuri||IN|2215|7534
Matsushima||JP|3837|14106
Curundú|Curundu|PA|897|-7955
Kaleke Mandi||PK|3198|7360
Shopian||IN|3372|7483
Oconomowoc||US|4311|-8850
Taree||AU|-3191|15245
Ryōtsu-minato|Ryotsu-minato|JP|3808|13844
Hough||US|4151|-8164
Vero Beach||US|2764|-8040
Mūllānpur|Mullanpur|IN|3085|7566
Moi‘s Bridge|Moi's Bridge|KE|87|3512
Jussara||BR|-1104|-4197|Bahia
Ūttukuli|Uttukuli|IN|1065|7698
San Pedro Carchá|San Pedro Carcha|GT|1548|-9031
Kandāri|Kandari|IN|2106|7581
Demerval Lobão|Demerval Lobao|BR|-536|-4268
Ghedi||IT|4540|1028
Khada||IN|2718|8388
Bocşa|Bocsa|RO|4537|2171
Central||BR|-1114|-4211
Großostheim|Grossostheim|DE|4992|908
Tapejara||BR|-2373|-5287|Paraná
Radviliskis||LT|5582|2353
Yorkton||CA|5122|-10247
Nyangao||TZ|-1033|3928
Abony||HU|4719|2000
Andé|Ande|CI|678|-409
Kirchlengern||DE|5220|863
Kargil||IN|3456|7613
Jasidih||IN|2451|8665
Nzianouan||CI|601|-482
Xinhua||CN|2475|9848
Lice||TR|3846|4064
Mazkeret Batya||IL|3185|3485
Federal||AR|-3096|-5878
Kupino||RU|5437|7731
Zhushan||CN|3073|10827
Toukountouna||BJ|1050|137
Guardamar del Segura||ES|3809|-66
Jataúba|Jatauba|BR|-799|-3650
Sananduva||BR|-2795|-5181
Shuzenji||JP|3497|13892
Kot Khaira||PK|3119|7225
Kotapārh|Kotaparh|IN|1914|8233
Zandvoort||NL|5237|453
Sunnyside||US|4632|-12001
Lebanon||US|4454|-12291|Oregon
Hünfeld|Huenfeld|DE|5068|977
Laxou||FR|4868|615
Ishinari||JP|3336|13040
Bayshore Gardens||US|2743|-8259
Gbolouville||CI|579|-466
Weilerswist||DE|5075|685
Alto Paraíso|Alto Paraiso|BR|-972|-6331
Belpasso||IT|3759|1498
Tamuín|Tamuin|MX|2201|-9878
Pantai Remis||MY|446|10063
Fontenay-le-Comte||FR|4647|-81
Wong Chuk Hang||HK|2224|11417
Tingi||TZ|-1130|3503
Nova Olímpia|Nova Olimpia|BR|-1480|-5729
Loboc||PH|964|12403
Streetsboro||US|4124|-8135
Lutes Mountain||CA|4615|-6491
Johi||PK|2669|6761
Calhoun||US|3450|-8495
Chākuliā|Chakulia|IN|2248|8672
Morton||US|4061|-8946
Lędziny|Ledziny|PL|5014|1913
Menomonie||US|4488|-9192
Longxi||CN|3130|10964
Atsabe||TL|-893|12540
Gwarzo||NG|1192|793
Hartley||GB|5139|30
La Algaba||ES|3746|-601
Shāhgarh|Shahgarh|IN|2431|7912
Maubara||TL|-861|12521
Moroto||UG|253|3467
Lyantonde||UG|-40|3116
Kyarusozi||UG|78|3053
Wang Nam Yen||TH|1350|10218
Truckee||US|3933|-12018
Bayota||CI|646|-595
Fremont||US|4135|-8312|Ohio
Bykhov||BY|5352|3023
Al Munayzilah||SA|2538|4967
Kadamakudi||IN|1006|7625
Lázaro Cárdenas|Lazaro Cardenas|MX|3053|-11593
Buckhall||US|3873|-7743
Gainesville||US|3363|-9713|Texas
Kloten||CH|4745|858
Yaiza||ES|2896|-1377
Annāmalainagar|Annamalainagar|IN|1140|7973
São Francisco do Guaporé|Sao Francisco do Guapore|BR|-1205|-6357
Pindaí|Pindai|BR|-1449|-4269
Āmbāsa|Ambasa|IN|2394|9185
Arumanai||IN|837|7724
Anandpur||IN|3124|7650|Punjab
Uherský Brod|Uhersky Brod|CZ|4903|1765
Remagen||DE|5058|723
Raposos||BR|-1997|-4380
Kabo||CF|770|1863
Neratovice||CZ|5026|1452
Omalur||IN|1174|7805
Zumarraga||PH|1164|12484
Hatti||IN|1620|7666
Fiorano||IT|4454|1081
Damiao||CN|2964|10607|Chongqing
Middelfart||DK|5551|973
Aberdeen||US|4698|-12382|Washington
Puerto Santander||CO|836|-7241
Jifeng||CN|3366|10566
Puchi||CN|3353|10481
Chennimalai||IN|1116|7760
Centro Novo do Maranhão|Centro Novo do Maranhao|BR|-214|-4612
Brvenica||MK|4197|2098
Hopatcong Hills||US|4094|-7467
Madukkūr|Madukkur|IN|1048|7940
Uliastay||MN|4774|9684
Momil||CO|924|-7567
Bahula||IN|2365|8716
Mangla||PK|3189|7238
Kandıra|Kandira|TR|4107|3015
Pully||CH|4651|666
Ayyampettāi|Ayyampettai|IN|1090|7918
Shizukuishi||JP|3969|14098
Dhulikhel||NP|2762|8554
San Martín de Pangoa|San Martin de Pangoa|PE|-1143|-7449
Waterville||US|4455|-6963
Nūh|Nuh|IN|2810|7700
Naroli||IN|2027|7294
Oroville||US|3951|-12156
Moissy-Cramayel||FR|4863|260
Roosevelt||US|4068|-7359
Mazeras||KE|-396|3955
Baeza||ES|3799|-347
Cumaru||BR|-801|-3570
Ermua||ES|4319|-250
Ampliación San Mateo|Ampliacion San Mateo|MX|1962|-9915
Penonomé|Penonome|PA|852|-8036
San Pedro de Lloc||PE|-743|-7950
Ustka||PL|5458|1686
Llanquihue||CL|-4126|-7301
Baiersbronn||DE|4850|838
Bikou||CN|3275|10524
Thimiri||IN|1283|7931
Ransiki||ID|-151|13417
Gernika-Lumo||ES|4332|-268
Ellakkudi||IN|1081|7875
Progreso||UY|-3467|-5622
Saran||FR|4795|188
Kushimoto||JP|3347|13578
Teopisca||MX|1654|-9247
Teolocholco||MX|1924|-9819
Sparta||GR|3707|2243
Viveiro||ES|4366|-759
Stepney||GB|5152|-4
Montijo||ES|3891|-662
Yeung Uk Tsuen||HK|2245|11402
Minturno||IT|4126|1375
Padang Besar||MY|638|10030
Pelhřimov|Pelhrimov|CZ|4943|1522
San Mateo||PH|1688|12159|Cagayan Valley
Kumano||JP|3390|13612|Mie
Kitama||TZ|-1072|3973
Seseña|Sesena|ES|4010|-370
Ibicuí|Ibicui|BR|-1484|-3999
Rijen||NL|5159|492
Palagonia||IT|3733|1474
Laconia||US|4353|-7147
Bry-sur-Marne||FR|4884|252
Cesson-Sévigné|Cesson-Sevigne|FR|4812|-160
Kamalganj||IN|2726|7963
Bétou|Betou|CG|306|1852
Orestiáda|Orestiada|GR|4150|2653
Yunshan||CN|3476|10579|Gansu
Vechelde||DE|5226|1036
Leopoldshöhe|Leopoldshohe|DE|5201|870
Bellmore||US|4067|-7353
Bhikangaon||IN|2187|7596
Stara Pazova||RS|4498|2016
Arhavi||TR|4135|4130
Cotorra||CO|904|-7579
Boppard||DE|5023|759
Surkhakhi||RU|4319|4490
Đại Lộc|GJai Loc|VN|1588|10812
Magdalena||MX|2091|-10398
Halstenbek||DE|5363|984
Sa‘īdābād|Sa'idabad|IR|3567|5119
Sainte-Catherine||CA|4632|-7257|Quebec
Kalundborg||DK|5568|1109
Glinde||DE|5354|1021
Mungia||ES|4335|-285
Beerse||BE|5132|485
Pantelimon||RO|4445|2620
Hibbing||US|4743|-9294
Sudley||US|3879|-7750
Berezan||UA|5031|3147
Piaçabuçu|Piacabucu|BR|-1041|-3643
Brak||LY|2755|1427
Svyatopetrivske||UA|5038|3032
Chunskiy||RU|5609|9964
Qingyang||CN|2953|10720|Chongqing
Neelagiri||IN|1076|7909
Dublin||US|3254|-8290|Georgia
Izamal||MX|2093|-8902
Kuliouou - Kalani Iki||US|2130|-15774
Frischgewaagd||ZA|-2739|3095
Bassum||DE|5285|873
Zīr Āb|Zir Ab|IR|3618|5297
Kamyzyak||RU|4611|4808
Ar Radīsīyah Qiblī|Ar Radisiyah Qibli|EG|2491|3289
Tremedal||BR|-1498|-4141
Cattolica||IT|4396|1274
Tocantins||BR|-2118|-4302
Jalakandapuram||IN|1170|7787
Mullānwāla|Mullanwala|IN|3106|7482
Bayt Jālā|Bayt Jala|PS|3172|3519
Stadt Winterthur (Kreis 1)||CH|4749|872
Le Pontet||FR|4396|486
Tukums||LV|5697|2316
Coos Bay||US|4337|-12422
Mujia||CN|2299|9963
Thenia||DZ|3673|356
San Miguel De Abona||ES|2810|-1662
Kamabi||GN|1240|-1342
Aurora||PH|1335|12252
Yeang||KH|1355|10361
Banbridge||GB|5435|-628
Huarmey||PE|-1007|-7815
Braemar Hill||HK|2228|11420
Neuenhagen||DE|5253|1369
Krasnogvardeyskoye||RU|4584|4152
Pujilí|Pujili|EC|-96|-7870
Medina||MX|2115|-10162
Shahr Sultan||PK|2958|7102
Pandaria||IN|2222|8141
Montbrison||FR|4561|407
Thiruvaiyaru||IN|1088|7910
Al Yāmūn|Al Yamun|PS|3249|3523
Faches-Thumesnil||FR|5058|307
Hope Mills||US|3497|-7895
Iziaslav||UA|5012|2682
Bucerías|Bucerias|MX|2076|-10534
Zhongba||CN|3404|10503
Elandakuttai||IN|1141|7778
Shilovo||RU|5432|4088
Katy||US|2979|-9582
Brunswick||US|3115|-8149|Georgia
Dazhuang||CN|3496|10534
Bačka Topola|Backa Topola|RS|4582|1963
Kosovo Polje||XK|4266|2110
Ít Ong|It Ong|VN|2152|10403
San Francisco||SV|1369|-8810
Clarksburg||US|3928|-8034
Ginosa||IT|4058|1676
Caldera||CL|-2707|-7082
Brake (Unterweser)||DE|5333|848
Penicuik||GB|5583|-323
Sānwer|Sanwer|IN|2297|7583
Highland Village||US|3309|-9705
Itirapina||BR|-2225|-4782
Arsin||TR|4095|3993
Košíře|Kosire|CZ|5007|1436
Svatove||UA|4941|3816
Schrobenhausen||DE|4856|1126
Lang Suan||TH|995|9908
Ocean Acres||US|3974|-7428
Rahden||DE|5243|861
Nallavila||IN|821|7734
Viroflay||FR|4880|216
Staszów|Staszow|PL|5056|2117
Kāmayakkavundanpatti|Kamayakkavundanpatti|IN|974|7732
Gryazovets||RU|5888|4025
Ugie||ZA|-3120|2823
Río Colorado|Rio Colorado|AR|-3899|-6410
Wolf Trap||US|3894|-7729
Urucará|Urucara|BR|-254|-5776
Bījāpur|Bijapur|IN|1879|8082
Yeni Suraxanı|Yeni Suraxani|AZ|4043|5004
Lohr am Main||DE|4999|957
Madison||US|4076|-7442|New Jersey
Kuthalam||IN|1107|7956
Nagasu||JP|3293|13044
Santa Ana Xalmimilulco||MX|1921|-9838
Künzell|Kunzell|DE|5054|972
San Francisco de los Romo||MX|2207|-10227
Bumpe||SL|789|-1191
Neerpelt||BE|5123|544
Mariestad||SE|5871|1382
Littau||CH|4705|826
Maying||CN|3360|10485
Grangemouth||GB|5601|-372
Harlingen||NL|5317|542
Al Quţayfah|Al Qutayfah|SY|3374|3660
Morong||PH|1468|12027|Central Luzon
San Vicente||PH|1529|12065
Katir||PK|3034|6692
Portland||US|2788|-9732|Texas
Midway||US|3041|-8701
Ambarakaraka||MG|-1350|4887
Cherukunnu||IN|1200|7529
Chengalam||IN|960|7647
Itaeté|Itaete|BR|-1299|-4097
Phumĭ Âmpĭl Leu|Phumi Ampil Leu|KH|1201|10543
Calatagan||PH|1383|12063
Scicli||IT|3679|1470
Tarqui||CO|211|-7582
Kuda||IN|2589|9374
Logoualé|Logouale|CI|711|-755
Strzegom||PL|5096|1635
Canudos||BR|-990|-3903
Brüggen|Bruggen|DE|5124|618
Les Sables-d'Olonne||FR|4650|-178
Shahrak-e Mohandesī-ye Zerā‘ī|Shahrak-e Mohandesi-ye Zera'i|IR|3577|5096
Ayang-ni||KP|3825|12579
Hualin||CN|3483|10475
Shiwan||CN|2961|10589|Chongqing
Leça do Bailio|Leca do Bailio|PT|4121|-863
Valenzano||IT|4104|1688
Kilwinning||GB|5565|-471
Trubchevsk||RU|5258|3377
Sukhinichi||RU|5410|3534
El Dorado||VE|672|-6164
Nkhata Bay||MW|-1161|3429
Sulphur Springs||US|3314|-9560
Jacupiranga||BR|-2469|-4800
Driouch||MA|3498|-338
Novaliches Proper||PH|1472|12105
Concordia||CO|605|-7591
Cage Mazumbo||AO|-830|1434
Ryton||GB|5262|-235
Maryland City||US|3909|-7682
Manatí|Manati|PR|1843|-6649
Vialonga||PT|3887|-908
Pavlovsk||RU|5968|3043|St. Petersburg
Bagale||ZA|-2607|2765
Chevvoor||IN|1046|7621
Vāniyamkulam|Vaniyamkulam|IN|1078|7633
Tepatlaxco de Hidalgo||MX|1908|-9797
Erwitte||DE|5161|834
Buraca||PT|3873|-920
Hudiksvall||SE|6173|1711
Siloam Springs||US|3619|-9454
Pango Aluquém|Pango Aluquem|AO|-871|1446
Drochia||MD|4804|2781
Penzberg||DE|4775|1138
Tevāram|Tevaram|IN|990|7728
Phu Kradueng||TH|1688|10188
Santiago Tulantepec||MX|2004|-9836
Belidzhi||RU|4189|4841
Bembla et Mnara||TN|3570|1080
Kukawa||NG|1292|1357
Mwansabombwe||ZM|-982|2876
Saint-Leu-la-Forêt|Saint-Leu-la-Foret|FR|4902|225
Bhiloda||IN|2377|7325
Fraccionamiento Ciudad Olmeca||MX|1815|-9455
Svitavy||CZ|4976|1647
Aguadilla||PR|1843|-6715
Yulong||CN|2955|10581|Chongqing
Thị Trấn Việt Quang|Thi Tran Viet Quang|VN|2242|10481
Xiaochangshan||CN|3924|12272
Hoi Lai Estate||HK|2233|11415
Sezze||IT|4150|1306
Radzyń Podlaski|Radzyn Podlaski|PL|5178|2262
San Juan de Flores||HN|1427|-8703
Castel Maggiore||IT|4458|1136
São Lourenço da Serra|Sao Lourenco da Serra|BR|-2385|-4694
Laem Sing||TH|1248|10207
Paropo||ID|287|9852
Shāhi|Shahi|IN|2855|7932
Kasumi||JP|3563|13463
Ham Lake||US|4525|-9325
Chongoyape||PE|-664|-7939
Fonte Boa||BR|-251|-6609
La Roda||ES|3921|-216
West Columbia||US|3399|-8107
Frankfort||US|4028|-8651|Indiana
Ardestān|Ardestan|IR|3338|5237
Phanom Sarakham||TH|1375|10135
Siuna||NI|1373|-8478
Golitsyno||RU|5561|3698
Witzenhausen||DE|5134|986
Matsuzaki||JP|3547|13390
Petit Grabo||CI|527|-731
Kedia||IN|2379|8559
Vatra Dornei||RO|4735|2537
Saint-Fons||FR|4571|485
Jičín|Jicin|CZ|5044|1535
Bad Segeberg||DE|5394|1031
Landerneau||FR|4845|-425
Mount Pleasant||US|3316|-9497|Texas
Dyer||US|4149|-8752
Horodok||UA|4917|2656|Khmelnytskyi
Rye||US|4098|-7368
Fort Hunt||US|3873|-7706
Nikolayevsk||RU|5003|4546
Ginsheim-Gustavsburg||DE|4997|835
Hakurōmachi|Hakuromachi|JP|4052|14131
Bulolo||PG|-720|14664
Leeudoringstad||ZA|-2724|2624
Agudo||BR|-2965|-5324
Ora-dong||KR|3348|12651
Tonga||CM|497|1070
Đinh Văn|GJinh Van|VN|1179|10824
Ea Pốc|Ea Poc|VN|1278|10807
Worcester Park||GB|5138|-24
Mount Davis||HK|2228|11412
Americus||US|3207|-8423
Hermitage||US|4123|-8045|Pennsylvania
Simga||IN|2163|8170
Tô|To|BF|1144|-223
El Grao||ES|3997|1
Ângk Tasaôm|Angk Tasaom|KH|1101|10467
Buffalo||US|4517|-9387|Minnesota
Kandamkunnu||IN|1187|7558
Ahal||TM|3822|5802
Cajueiro||BR|-940|-3615|Alagoas
Damme||DE|5252|820
Crawfordsville||US|4004|-8687
Canovelles||ES|4162|228
Qusar||AZ|4143|4843
Juchitepec de Mariano Rivapalacio||MX|1910|-9888
Osowa||PL|5443|1847
Lake Mary||US|2876|-8132
Viewpark||GB|5583|-406
Wardenburg||DE|5306|820
Zherdevka||RU|5185|4145
Baibli||CI|718|-730
Grefrath||DE|5134|634
Kudāl|Kudal|IN|1601|7369
Giruá|Girua|BR|-2803|-5435
Duffel||BE|5110|451
Pīshīn|Pishin|IR|2608|6175
Bracebridge||CA|4503|-7932
Sátiro Dias|Satiro Dias|BR|-1160|-3858
Lembeni||TZ|-378|3762
Monte Negro||BR|-1029|-6333
Saint-Avertin||FR|4736|74
Loboville||CI|614|-684
Châteaudun|Chateaudun|FR|4807|134
Utnūr|Utnur|IN|1937|7878
Republic||US|3712|-9348
Albemarle||US|3535|-8020
San Giovanni Valdarno||IT|4357|1153
Hindoria||IN|2390|7957
El Rosario||MX|2299|-10585
Patos||AL|4068|1962
Muswellbrook||AU|-3226|15089
Sint-Kruis||BE|5121|325
Oschatz||DE|5130|1311
Basford||GB|5297|-118
Tongging||ID|290|9852
Ankazondandy||MG|-1870|4778
Alarobia||MG|-1897|4773
Kampung Machap Baru||MY|238|10233
Karimabad||PK|3633|7466
Tullinge||SE|5920|1790
Kafia Kingi||SS|927|2442
Baukau||TL|-848|12646
Venilale||TL|-864|12638
Sarigerme||TR|3672|2870
Kyazanga||UG|-38|3135
Buhesi||UG|58|3021
Manafwa||UG|95|3427
Cherry Hill||US|3857|-7727|Virginia
Betma||IN|2269|7561
Vellakkinar||IN|1107|7696
Kappiyara||IN|825|7726
San Rafael Tlanalapan||MX|1929|-9847
Country Walk||US|2563|-8043
Makwassie||ZA|-2732|2599
Janakkala||FI|6090|2460
Gemert||NL|5156|569
Fléron|Fleron|BE|5062|568
Dianga||CN|3406|10321
Horodok||UA|4978|2365|Lviv
Pasaia||ES|4333|-193
Püspökladány|Puspokladany|HU|4732|2112
Riverdale||US|3357|-8441
Torodi||NE|1312|180
Brad||RO|4613|2278
Akwanga||NG|891|841
Abington||US|4210|-7095|Massachusetts
Issoire||FR|4554|325
Beckingen||DE|4940|670
Belén Gualcho|Belen Gualcho|HN|1448|-8880
Phú Đô|Phu GJo|VN|2102|10577
Balaungi||IN|3073|7669
Vicente Guerrero||MX|2373|-10398
Balneário Rincão|Balneario Rincao|BR|-2883|-4924
Dashan||CN|2300|10011
Hājo|Hajo|IN|2625|9153
Sodhri||PK|3246|7418
Biliri||NG|987|1123
Kalabagh||PK|3296|7155
Thulamahashi||ZA|-2472|3120
Broxburn||GB|5593|-347
Tsotsin-Yurt||RU|4324|4600
Forio||IT|4074|1386
Floral Park||US|4072|-7370
Sangre Grande||TT|1059|-6113
Shahrak||AF|3411|6431
Chertsey||GB|5139|-51
Nakaiburi||JP|3430|13553
Prosper||US|3324|-9680
Gien||FR|4769|263
Walnut Park||US|3397|-11823
Kunda dya Baze||AO|-891|1705
Kippax||GB|5377|-137
Zola Predosa||IT|4449|1122
Karusi||BI|-310|3016
Māliya|Maliya|IN|2309|7076
Gurun||MY|582|10047
Ashton||ZA|-3383|2006
Blankenburg||DE|5179|1096
Bayeux||FR|4928|-70
Pecan Grove||US|2963|-9573
Hövelhof|Hovelhof|DE|5182|865
Cordenons||IT|4598|1270
Machipanda||MZ|-1899|3274
Kombai||IN|985|7730
Asāra|Asara|IN|2925|7731
Ban Mo||TH|1462|10073
Overland||US|3870|-9036
Gansbaai||ZA|-3458|1935
Ferreiros||BR|-745|-3524
Corvera de Asturias||ES|4354|-589
Oyamazaki||JP|3489|13568
Grandville||US|4291|-8576
Uslar||DE|5166|964
Konjic||BA|4365|1796
Colônia Leopoldina|Colonia Leopoldina|BR|-892|-3572
Hettstedt||DE|5165|1151
Candiac||CA|4538|-7352
Starobilsk||UA|4928|3891
Four Corners||US|4493|-12298|Oregon
Alsfeld||DE|5075|927
Puurs||BE|5107|429
Koothappar||IN|1080|7879
Sunland Park||US|3180|-10658
Gentilly||FR|4881|234
Mangalmé|Mangalme|TD|1235|1961
Château-Thierry|Chateau-Thierry|FR|4905|340
Barrio de Peral||ES|3763|-99
Kōge|Koge|JP|3541|13425
River Atuwara||NG|668|314
Pangkham||MM|2218|9917
Campanha||BR|-2184|-4540
Udalguri||IN|2675|9210
Iperu||NG|691|367
Port-de-Bouc||FR|4341|498
Conisbrough||GB|5348|-123
Vaso||IN|2266|7276
Merke||KZ|4287|7320
Shan Chaung||MM|1686|9609
Bodaybo||RU|5785|11420
Chānasma|Chanasma|IN|2371|7211
Boothapandi||IN|827|7745
North Liberty||US|4175|-9160
Neustadt in Holstein||DE|5411|1081
Johnstone||GB|5583|-452
Keflavík|Keflavik|IS|6400|-2256
Pèrèrè|Perere|BJ|980|298
Grenchen||CH|4719|740
Burlington||US|3903|-8472|Kentucky
Västra Frölunda|Vaestra Froelunda|SE|5765|1193
Lijia||CN|2968|10649
Ciudad de Armería|Ciudad de Armeria|MX|1894|-10396
Olecko||PL|5403|2251
Bharanikāvu Tekku|Bharanikavu Tekku|IN|918|7656
Baskil||TR|3857|3882
Parole||US|3898|-7654
Vincent||US|3450|-11812|California
Vincent||US|3410|-11792|California
Ratekau||DE|5395|1073
Southchase||US|2839|-8138
Ebersbach an der Fils||DE|4872|952
Senirkent||TR|3810|3055
Mirante do Paranapanema||BR|-2229|-5191
Ukiah||US|3915|-12321
Telfs||AT|4731|1107
Trento||PH|805|12606
Dilijan||AM|4074|4486
Guadalupe||CO|202|-7576
Garwolin||PL|5190|2161
Tecámac de Felipe Villanueva|Tecamac de Felipe Villanueva|MX|1971|-9897
Quixelô|Quixelo|BR|-625|-3920
Gagny||CI|505|-674
Assa||MA|2861|-943
Pestovo||RU|5859|3580
Pont-à-Celles|Pont-a-Celles|BE|5051|437
Freilassing||DE|4784|1298
Hayes||GB|5138|2|England
Rura||IN|2649|7990
La Marque||US|2937|-9497
Messica||MZ|-1899|3308
L'Assomption||CA|4582|-7343
Pigüé|Piguee|AR|-3760|-6241
Saint-Égrève|Saint-Egreve|FR|4523|568
North Arlington||US|4079|-7413
La Palma||US|3385|-11805
Melenki||RU|5534|4163
Carmen de Areco||AR|-3438|-5982
Embalse||AR|-3221|-6440
Mário Campos|Mario Campos|BR|-2006|-4419
Kazo||UG|-7|3079
Kakumiro||UG|78|3132
Villers-lès-Nancy|Villers-les-Nancy|FR|4867|615
Bunjwah||IN|3315|7595
Sava||IT|4040|1755
Nesvizh||BY|5322|2668
Isabela||PH|1020|12299
Villafranca di Verona||IT|4535|1084
Seagoville||US|3264|-9654
Atalaia do Norte||BR|-437|-7019
Greater Napanee||CA|4425|-7695
Brie-Comte-Robert||FR|4869|261
Lebanon||US|4005|-8647|Indiana
Barentu||ER|1511|3759
Chandia||IN|2366|8071
Cerejeiras||BR|-1319|-6081
Busembatia||UG|78|3362
Vijayapuri North||IN|1659|7932
Mankayan||PH|1686|12078
Gentbrugge||BE|5104|377
Karnapāra|Karnapara|BD|2383|9026
Clayton||US|3864|-9032|Missouri
Tlokoeng||ZA|-3069|2851
Cerveteri||IT|4199|1209
Ţāqah|Taqah|OM|1705|5439
Mahires||TN|3453|1050
Boissy-Saint-Léger|Boissy-Saint-Leger|FR|4875|251
Khaniādhāna|Khaniadhana|IN|2503|7813
Pearl River||US|4106|-7402
Thubelihle||ZA|-2622|2929
Zinapécuaro de Figueroa|Zinapecuaro de Figueroa|MX|1986|-10083
Conyers||US|3367|-8402
Göd|God|HU|4768|1913
Zéaglo|Zeaglo|CI|656|-782
Mozarlândia|Mozarlandia|BR|-1474|-5057
Rosso||MR|1651|-1581
Myrtle Grove||US|3042|-8731
Linxi||CN|3041|10835|Chongqing
Kannampālaiyam|Kannampalaiyam|IN|1100|7710
Bressanone||IT|4672|1166
Bar||ME|4209|1910
Narragansett||US|4145|-7145
Einsiedeln||CH|4713|875
Pokrov||RU|5592|3917
Petushki||RU|5593|3946
Wang Noi||TH|1423|10072
Sayō|Sayo|JP|3500|13436
Mezgor'e||RU|5405|5782
Pipraich||IN|2683|8353
Beaufort||MY|535|11575
Tupi Paulista||BR|-2138|-5157
Carmarthen||GB|5186|-431
Kaukauna||US|4428|-8827
les Escaldes||AD|4251|153
Guéret|Gueret|FR|4617|187
Santiago Tlacotepec||MX|1922|-9967
Okrouyo||CI|576|-641
Toma||BF|1276|-290
Bruckmühl|Bruckmuhl|DE|4788|1191
Akjoujt||MR|1974|-1439
Albufeira||PT|3709|-825
Baguim do Monte||PT|4119|-854
Binyamina-Giv'at Ada||IL|3252|3495
Srivaikuntam||IN|863|7791
Abhayāpuri|Abhayapuri|IN|2632|9069
Azhatebage||CN|3866|7747
Port Washington||US|4083|-7370
Bonito||BR|-1197|-4127|Bahia
Sanarate||GT|1479|-9020
El Escorial||ES|4058|-413
Hoyland Nether||GB|5350|-145
New Port Richey||US|2824|-8272
Bédiondo|Bediondo|TD|863|1719
Sunel||IN|2437|7596
Arzgir||RU|4537|4422
Aurora||US|4132|-8135|Ohio
Unhel||IN|2334|7556
Sisauli||IN|2941|7747|Uttar Pradesh
Tadley||GB|5135|-113
Gnépasso|Gnepasso|CI|498|-706
Ivanovo||BY|5215|2553
Sagalo||ML|1220|-1070
Adams Morgan||US|3892|-7704
Steinbach||CA|4953|-9668
Apostolove||UA|4766|3372
Yakumo||JP|4225|14027
Slobozhanske||UA|4959|3652
Locarno||CH|4617|880
Jisr ez Zarqā|Jisr ez Zarqa|IL|3254|3491
Rutland||US|4361|-7297
Balneário Arroio do Silva|Balneario Arroio do Silva|BR|-2899|-4942
Ulongué|Ulongue|MZ|-1472|3436
Blerick||NL|5137|615
Asbury Park||US|4022|-7401
Lake Country||CA|5001|-11940
Pok Hong||HK|2238|11420
Marattakara||IN|1047|7626
Kutchan||JP|4290|14074
Flakièdougou|Flakiedougou|CI|848|-313
San Nicandro Garganico||IT|4184|1557
San Clemente||PE|-1367|-7615
Olsberg||DE|5136|849
Lutherville-Timonium||US|3944|-7661
Sant Just Desvern||ES|4138|207
Vadakkēkkād|Vadakkekkad|IN|1066|7600
Boom||BE|5109|437
Riemst||BE|5081|560
Domchānch|Domchanch|IN|2447|8569
Canutama||BR|-653|-6438
Gwaram||NG|1128|988
Przeworsk||PL|5006|2249
Haftkel||IR|3145|4953
Ashland||US|4226|-7146|Massachusetts
Swanscombe||GB|5145|31
Hybla Valley||US|3875|-7708
Kallar Kahar||PK|3278|7270
Alcobaça|Alcobaca|PT|3955|-898
Kyamahungu||UG|-45|3011
Lianhu||CN|2970|10844
Molakālumuru|Molakalumuru|IN|1472|7675
Minamiminowa||JP|3587|13798
Nymburk||CZ|5019|1504
Conceição do Almeida|Conceicao do Almeida|BR|-1278|-3917
Gaoulou||CI|503|-615
Daggakraal||ZA|-2713|2998
Chenôve|Chenove|FR|4729|500
Sinnai||IT|3930|920
Jalda||IN|2219|8484
Bohuslav||UA|4955|3087
Žytkavičy|Zytkavicy|BY|5222|2786
Jodiya Bandar||IN|2272|7028
Dera Colliery Township||IN|2095|8517
Ōarai|Oarai|JP|3631|14058
Lourdes||FR|4309|-5
Ljungby||SE|5683|1394
Milanówek|Milanowek|PL|5212|2067
Longmeadow||US|4205|-7258
Holalkere||IN|1404|7618
San Giovanni in Persiceto||IT|4464|1118
Rakovski||BG|4229|2497
Salgar||CO|597|-7597
Elkton||US|3961|-7583
Royston||GB|5205|-2
Schiffweiler||DE|4937|713
Lubnjow||DE|5186|1395
Dumra||IN|2657|8552
Benito Juárez|Benito Juarez|AR|-3767|-5981
Yoro||HN|1514|-8713
Kamiigusa||JP|3572|13961
Lagoa Real||BR|-1403|-4214
Pudukkottai||IN|994|7805|Tamil Nadu
Preetz||DE|5424|1028
Mennānyam|Mennanyam|IN|1156|7576
Sonpet||IN|1903|7647
Binika||IN|2103|8381
Staphorst||NL|5264|621
Oderzo||IT|4578|1249
Vermoim||PT|4124|-861
Cala||ZA|-3152|2770
Darien||CO|393|-7648
Wakuya||JP|3854|14113
Bahacheve||UA|4901|3105
Grosse Pointe Woods||US|4244|-8291
Dhārni|Dharni|IN|2155|7689
Bāngarda|Bangarda|IN|2276|7580
Santa Lucía|Santa Lucia|CO|1032|-7496
Warichaphum||TH|1729|10364
Alton||US|2629|-9831|Texas
Gračanica|Gracanica|BA|4470|1831
Fort William||GB|5682|-511
Thandla||IN|2301|7458
Salsomaggiore Terme||IT|4482|999
Nobres||BR|-1472|-5633
Pinehurst||US|3520|-7947
Ké-Macina|Ke-Macina|ML|1396|-536
Groves||US|2995|-9392
Khuldābād|Khuldabad|IN|2001|7519
Wittenheim||FR|4781|733
Wang Saphung||TH|1730|10177
Iporã|Ipora|BR|-2400|-5370|Paraná
Elumalai||IN|987|7770
Herisau||CH|4739|928
Khetia||IN|2167|7459
Xinsheng||CN|2996|10575|Chongqing
Canteleu||FR|4944|102
General Pinedo||AR|-2733|-6128
Ujar||AZ|4052|4765
Orient Heights||US|4239|-7100
Bhudgaon||IN|1691|7460
Daigo||JP|3677|14035
Santa Juliana||BR|-1931|-4753
Ōgi|Ogi|JP|3577|13977|Tokyo
Choszczno||PL|5317|1542
Svetogorsk||RU|6111|2886
Bad Essen||DE|5232|833
Bugaragara||RW|-129|3041
Khusropur||IN|2548|8538
Wilkinsburg||US|4044|-7988
Persianovka||RU|4753|3942
Wendlingen am Neckar||DE|4867|938
Gura Humorului||RO|4755|2590
Correia Pinto||BR|-2758|-5036
Yerkhera||IN|2122|7919
Manassas Park||US|3878|-7747
Willow Grove||US|4014|-7512
Orizona||BR|-1703|-4830
Świdwin|Swidwin|PL|5377|1578
Wadi Halfa||SD|2180|3137
Gatesville||US|3144|-9774
Avon Center||US|4146|-8202
Kelheim||DE|4892|1189
Koumpentoum||SN|1398|-1457
La Grange||US|4181|-8787
Şimleu Silvaniei|Simleu Silvaniei|RO|4723|2280
Mont-Saint-Hilaire||CA|4557|-7319
Maruim||BR|-1074|-3708
Lido||IT|4541|1237
Weener||DE|5317|735
Coronel João Sá|Coronel Joao Sa|BR|-1028|-3793
Great Bend||US|3836|-9876
Kolia||CI|977|-646
Kinarut||MY|582|11605
Soba||NG|1098|806
Khatīma|Khatima|IN|2892|7997
Campinápolis|Campinapolis|BR|-1454|-5280
Dāpoli|Dapoli|IN|1776|7319
Bari Sādri|Bari Sadri|IN|2441|7447
Shively||US|3820|-8582
Coelemu||CL|-3649|-7270
Highland Springs||US|3755|-7733
Baildon||GB|5385|-179
Hueytown||US|3345|-8700
Steffisburg||CH|4678|763
Talladega||US|3344|-8611
New Haven||US|4107|-8501|Indiana
Mill Creek East||US|4784|-12219
Āsmār|Asmar|AF|3503|7136
Osmaneli||TR|4036|3001
Marte||NG|1237|1383
Dunayivtsi||UA|4889|2685
Kumārapālaiyam|Kumarapalaiyam|IN|1150|7726
Morges||CH|4651|650
Střížkov|Strizkov|CZ|5013|1449
Estrela de Alagoas||BR|-939|-3676
Kamachumu||TZ|-162|3162
Venëv|Venev|RU|5435|3826
Divnoye||RU|4591|4335
Kasambya||UG|43|3123
Kabilpor||IN|2095|7296
Galliate||IT|4548|870
Kanō|Kano|JP|3449|13564
Koolauloa||US|2161|-15793
Middleburg Heights||US|4136|-8181
Jalpa de Méndez|Jalpa de Mendez|MX|1818|-9306
Mukingo||RW|-154|2956
Haubourdin||FR|5061|299
Crépy-en-Valois|Crepy-en-Valois|FR|4923|289
Handlová|Handlova|SK|4873|1876
Sinanju||KP|3960|12561
Stjørdalshalsen|Stjordalshalsen|NO|6347|1093
Fernie||ZA|-2639|3079
Semender||RU|4299|4740
Sumidouro||BR|-2205|-4267
Periyapatti||IN|1121|7815
Yamjāl|Yamjal|IN|1727|7858
Dureji||PK|2588|6730
Ushitsu||JP|3731|13715
Amizmiz||MA|3122|-823
Ṭinṭâne|Tintane|MR|1639|-1017
Rakovník|Rakovnik|CZ|5010|1373
Sashiki||JP|3230|13050
Carterton||GB|5176|-159
Zeulenroda-Triebes||DE|5065|1198
Ezine||TR|3979|2634
Rāhon|Rahon|IN|3105|7612
Berck-Plage||FR|5041|156
Santa Cruz de la Palma||ES|2868|-1776
Los Alcázares|Los Alcazares|ES|3774|-85
Vadakāncheri|Vadakancheri|IN|1066|7625
Pacific Grove||US|3662|-12192
Porthcawl||GB|5148|-370
Dhanot||PK|2958|7175
Bagar||IN|2819|7550
Kodinsk||RU|5861|9917
Balneário Gaivota|Balneario Gaivota|BR|-2916|-4958
Tieshan||CN|2969|10550
Aguazul||CO|517|-7255
Harnoli||PK|3228|7155
Mitchell||US|4371|-9803
Gornyak||RU|5100|8147
Stará Ľubovňa|Stara Lubovna|SK|4930|2069
Manaveli||IN|1189|7981
Humble||US|3000|-9526
Les Herbiers||FR|4687|-102
Ponders End||GB|5164|-5
Colorado do Oeste||BR|-1312|-6054
Greenwood Village||US|3962|-10495
Le Hochet||MU|-2014|5753
Peniche||PT|3936|-938
Königstein im Taunus|Koenigstein im Taunus|DE|5018|847
Manthani||IN|1865|7967
Yumare||VE|1060|-6867
Gradačac|Gradacac|BA|4488|1843
Yutz||FR|4936|619
Malamulele||ZA|-2297|3067
Ouessé|Ouesse|BJ|849|243
Ban Kèngkok|Ban Kengkok|LA|1644|10520
La Cruz||MX|2392|-10689
Fu Cheong Estate||HK|2233|11415
Al Bawīţī|Al Bawiti|EG|2835|2887
Tarancón|Tarancon|ES|4001|-301
Siderno||IT|3827|1630
Igaporã|Igapora|BR|-1377|-4271
Mount Eden||NZ|-3688|17476
Outreau||FR|5071|159
Żabbar|Zabbar|MT|3588|1454
Riegelsberg||DE|4930|693
To Kwa Wan||HK|2232|11419
Mvurwi||ZW|-1703|3085
Bryn Mawr-Skyway||US|4749|-12224
Vidyavihar||IN|2837|7558
Zelenogradsk||RU|5496|2048
Klingenstein||DE|4842|991
Neb Sarai||IN|2851|7720
El Tejar||GT|1465|-9079
Ustroń|Ustron|PL|4972|1880
Uzhur||RU|5532|8983
Manūjān|Manujan|IR|2740|5750
Erandique||HN|1424|-8846
Lakhipur||IN|2603|9031
Bina||IN|2608|8663|Bihar
San Antonio||PE|-1722|-7093
Abuyog||PH|1075|12501
Sarai Sidhu||PK|3059|7197
Sim||RU|5499|5770
Candelaria||CO|1046|-7488|Atlántico
Amstetten||AT|4812|1487
Panangad||IN|1027|7617
Manjīl|Manjil|IR|3674|4940
Karabash||RU|5549|6021
Gossas Village||SN|1448|-1611
Cunco||CL|-3893|-7203
Orimattila||FI|6080|2573
Aboka||CI|654|-682
Palmitos||BR|-2707|-5316
Spenge||DE|5214|848
Elland||GB|5369|-184
Chokkanāthapuram|Chokkanathapuram|IN|999|7736
Badhoevedorp||NL|5234|479
Eberbach||DE|4947|899
Vohipeno||MG|-2235|4783
Dignago||CI|629|-628
Lee On||HK|2243|11424
Rakhiv||UA|4805|2420
Kamatgi||IN|1608|7581
Carcarañá|Carcarana|AR|-3286|-6115
Odenthal||DE|5103|712
Kataysk||RU|5629|6258
‘Uyūn al Jiwā’|'Uyun al Jiwa'|SA|2650|4363
Khūtār|Khutar|IN|2820|8027
Tilst||DK|5619|1011
Sātalkheri|Satalkheri|IN|2465|7600
Bradley||US|4114|-8786
Kara-Kulja||KG|4063|7359
Bang Mun Nak||TH|1603|10038
Ostrov||CZ|5031|1294
Karabanovo||RU|5631|3870
Namwala||ZM|-1575|2644
Toyoyama||JP|3525|13691
Yùmén|Yumen|CN|4029|9705
Maval||IN|1876|7344
Kasāra|Kasara|IN|1965|7347
Nārāyankher|Narayankher|IN|1803|7777
Agaram||IN|1044|7795
Baben||IN|2114|7310
Berck||FR|5040|160
Salangaippālaiyam|Salangaippalaiyam|IN|1143|7757
Füssen|Fuessen|DE|4757|1070
Vitória do Xingu|Vitoria do Xingu|BR|-288|-5201
Baberu||IN|2555|8070
Pa Sang||TH|1853|9894
San Javier||AR|-3058|-5993
Terra Preta||BR|-2263|-4705
Saint-Basile-le-Grand||CA|4553|-7328
Marbach am Neckar||DE|4894|926
Anadyr||RU|6473|17751
Calumpang||PH|1462|12109
Ikalamavony||MG|-2115|4658
Govlar||AZ|4095|4573
Chislehurst||GB|5142|7
Baykal’sk|Baykal'sk|RU|5152|10414
Bilopillia||UA|5115|3431
Beylagan||AZ|3978|4762
Tullamore||IE|5327|-749
Northam||ZA|-2496|2727
Old Swan||GB|5341|-291
Nikel||RU|6941|3022
Espumoso||BR|-2872|-5285
Désarmes|Desarmes|HT|1899|-7239
Danta||IN|2730|7519
Bādshāhpur|Badshahpur|IN|2839|7705
Elkridge||US|3921|-7671
Zinacatepec||MX|1834|-9725
Ţūbās|Tubas|PS|3232|3537
Haripād|Haripad|IN|928|7646
Chengala||IN|1250|7505
Gulgam||IN|3455|7422
Kbombole||SN|1477|-1670
Khánh Hải|Khanh Hai|VN|1159|10904
Santa María Tulantongo|Santa Maria Tulantongo|MX|1953|-9888
Mayenne||FR|4830|-61
Shimo’ochiai|Shimo'ochiai|JP|3572|13970
Malaba||KE|64|3428
Talacogon||PH|846|12578
Maullín|Maullin|CL|-4162|-7360
Kanegasaki||JP|3920|14112
Dan Khun Thot||TH|1521|10177
Aberdeen||US|3951|-7616|Maryland
Puerto Esperanza||AR|-2602|-5461
North Myrtle Beach||US|3382|-7868
São Pedro do Sul|Sao Pedro do Sul|BR|-2962|-5418
Audincourt||FR|4748|685
Sabanitas||PA|935|-7981
Kuchinda||IN|2174|8435
Mlalo||TZ|-493|3893
Esparza||CR|999|-8467
Kompalli||IN|1754|7849
Husainpur||IN|3131|7532
Chamgordān|Chamgordan|IR|3239|5134
Lagoa Nova||BR|-609|-3647
Kalher||IN|1925|7302
Nisko||PL|5052|2214
Correggio||IT|4477|1078
Nakanojō|Nakanojo|JP|3659|13884
Ait Yazza||MA|3050|-880
Ben Taieb||MA|3504|-345
Fortuna||BR|-573|-4416
Hude||DE|5311|847
Tachiarai||JP|3340|13062
Diadi||PH|1673|12136
Williamstown||US|3969|-7500
Saltash||GB|5041|-423
Binyamina-Giv‘at ‘Ada|Binyamina-Giv'at 'Ada|IL|3252|3494
Ibeto||NG|1049|515
Złotoryja|Zlotoryja|PL|5113|1592
Prakhon Chai||TH|1461|10312
Earlsfield||GB|5144|-19
Miyota||JP|3634|13851
Leduc||CA|5327|-11355
Malango||SB|-942|16005
Canapi||BR|-912|-3760
Toshām|Tosham|IN|2887|7592
Porto San Giorgio||IT|4318|1379
Çat|Cat|TR|3961|4098
Harare Western Suburbs||ZW|-1784|3088
Baituo||CN|3485|10600
Long Beach||US|3035|-8915|Mississippi
Ponmana||IN|836|7733|Tamil Nadu
Balma||FR|4361|150
Wimborne Minster||GB|5078|-198
Pimentel||PE|-684|-7993
Peer||BE|5113|546
West Ham||GB|5153|2
Otsego||US|4527|-9359
Boulder City||US|3598|-11483
Natividade||BR|-2104|-4197
Magog||CA|4527|-7215
Wujia||CN|2177|10903|Guangxi
Fillmore||US|3440|-11892
Montalvo||EC|-179|-7929
Santa Cecília|Santa Cecilia|BR|-2696|-5043
Sanjan||IN|2019|7282
Fouriesburg||ZA|-2862|2821
El Torno||BO|-1800|-6339
Logoysk||BY|5421|2785
Chiari||IT|4554|993
Lake Wales||US|2790|-8159
Hautmont||FR|5025|392
Allerton||GB|5337|-289
Bukuru||NG|979|886
Bilsanda||IN|2824|7995
Venceremos||MX|2055|-10040
Anchau||NG|1096|839
Bou Izakarn||MA|2918|-971
Libres||MX|1947|-9769
Charqueada||BR|-2251|-4778
Monte Plata||DO|1881|-6978
Anār|Anar|IR|3087|5527
Satipo||PE|-1125|-7464
Mizil||RO|4502|2645
Erskine||GB|5590|-445
Çağlayancerit|Caglayancerit|TR|3775|3729
Colonia Wanda||AR|-2597|-5456
Itariri||BR|-2429|-4717
Łęczyca|Leczyca|PL|5206|1920
Thap Khlo||TH|1616|10060
Zengfu||CN|2951|10699
Carlet||ES|3923|-52
Pedregulho||BR|-2026|-4748
La Solana||ES|3894|-324
Gaogu||CN|2940|10807
Lognes||FR|4884|263
Leteri||IN|2406|7741
Wombwell||GB|5352|-140
Addison||US|3296|-9683|Texas
Fengling||CN|3132|10955
Makuyuni||TZ|-473|3810|Tanga
Diksmuide||BE|5103|286
Diapaga||BF|1207|179
Passa Quatro||BR|-2239|-4497
Campo Grande||PT|3875|-917
Usagara||TZ|-268|3300
Ahualulco de Mercado||MX|2070|-10397
Kirundo||BI|-258|3010
Sant Carles de la Ràpita|Sant Carles de la Rapita|ES|4062|60
Sassenheim||NL|5222|452
Montornès del Vallès|Montornes del Valles|ES|4154|227
Bin Jawwād|Bin Jawwad|LY|3080|1808
East Riverdale||US|3896|-7691
Bad Bentheim||DE|5230|716
San Pablo Oztotepec||MX|1919|-9907
Laurinburg||US|3477|-7946
Nova Timboteua||BR|-121|-4739
Vettavalam||IN|1211|7925
Morteẕá Gerd|Morteza Gerd|IR|3560|5135
Teodoro Schmidt||CL|-3899|-7309
Leixlip||IE|5337|-650
Shushary||RU|5981|3038
Hernando||US|3482|-8999
Hayange||FR|4933|606
Kellabine||TN|3471|1121
Hurricane||US|3718|-11329
Ban Houakhoua||LA|2025|10045
Bortnychi||UA|5038|3070
Väståboland|Vaestaboland|FI|6030|2230
Plainfield||US|4168|-7192|Connecticut
Barra de Santa Rosa||BR|-672|-3606
Fengping||CN|3083|10950|Chongqing
Kampung Ayer Molek||MY|221|10233
Venustiano Carranza||MX|1634|-9256
Hanover||US|3980|-7698|Pennsylvania
Pengerang||MY|137|10411
Huanuni||BO|-1829|-6684
Oulad Tayeb||MA|3395|-500
Mile 91||SL|847|-1221
Lithia Springs||US|3379|-8466
Boroon||PH|818|12418
Mani Mājra|Mani Majra|IN|3071|7684
Butterfly||HK|2238|11396
Nova Pazova||RS|4494|2022
Dom Feliciano||BR|-3070|-5211
Niederkrüchten|Niederkruchten|DE|5120|622
Kurwai||IN|2412|7804
Frattaminore||IT|4096|1427
Maale Iron||IL|3255|3518
Las Delicias||MX|3241|-11694
Aleksandrovsk||RU|5916|5757
South Hayling||GB|5079|-98
Fazhanhe||CN|2233|10017
Strunino||RU|5637|3858
Prince Edward||HK|2232|11418
Taranagar||IN|2397|9137|Tripura
Farmingville||US|4083|-7303
Mastic||US|4080|-7284
Aguelmous||MA|3316|-585
Elghabra||MR|1665|-1267
Bilicenii Vechi||MD|4766|2805
Minas de Marcona||PE|-1521|-7511
Verkhnodniprovsk||UA|4866|3433
Setauket-East Setauket||US|4093|-7310
Blackwood||GB|5167|-321
Schwarzenberg||DE|5054|1279
Tergnier||FR|4966|330
Karankasso||BF|1122|-464
Harrison||US|4075|-7416|New Jersey
Martha Lake||US|4785|-12224
Çaşgyn|Casgyn|TM|3780|6155
San Juan de Dios||CR|988|-8408
Cárdenas|Cardenas|MX|2200|-9964|San Luis Potosí
Donskoye||RU|4545|4197
Chai Nat||TH|1519|10012
Indianola||US|4136|-9356
Lille||BE|5124|482
Daxie||CN|3007|10811
Malnate||IT|4579|888
Skalica||SK|4884|1723
Carrières-sous-Poissy|Carrieres-sous-Poissy|FR|4895|204
Mid Levels||HK|2228|11415
Fortress Hill||HK|2229|11419
Pakan||MY|188|11168
Aşkale|Askale|TR|3992|4070
Santiago Tuxtla||MX|1847|-9530
Illzach||FR|4777|735
Perry||US|3246|-8373
Marsella||CO|494|-7574
Kosigi||IN|1586|7724
Winnie Mandela||ZA|-2870|2646
Angermünde|Angermuende|DE|5301|1400
Stapleford||GB|5292|-127
Brāhmanān di Bāri|Brahmanan di Bari|IN|3264|7491
Zhen’an|Zhen'an|CN|3115|10832
Wangjia||CN|2977|10670
Jasper||US|3839|-8693
Rio do Antônio|Rio do Antonio|BR|-1441|-4208
Kamigōri|Kamigori|JP|3487|13436
Kuala Lipis||MY|418|10205
Madera||MX|2919|-10814
Ilovays’k|Ilovays'k|UA|4792|3820
Winder||US|3399|-8372
Clive||US|4160|-9372
Mamafubedu||ZA|-2767|2813
Magṭa‘ Laḥjar|Magta' Lahjar|MR|1751|-1309
Sonzacate||SV|1373|-8971
Clemson||US|3468|-8284
Santa Barbara||PH|1600|12040
Kestel||TR|3651|3208|Antalya
Amlash||IR|3710|5019
Albal||ES|3940|-42
Ado-Odo||NG|660|294
Coremas||BR|-701|-3795
Condado||BR|-759|-3511
Tung Tau Estate||HK|2233|11419
Tindal||IN|1132|7767
Beni Khalled||TN|3665|1059
Capua||IT|4111|1421
Moskovskiy||RU|5560|3736
Seen (Kreis 3)||CH|4748|877
Bad Neustadt an der Saale||DE|5032|1021
Peribán de Ramos|Periban de Ramos|MX|1952|-10242
Sarıkamış|Sarikamis|TR|4033|4259
Primeira Cruz||BR|-251|-4344
Juan Aldama||MX|2429|-10339|Zacatecas
Béré|Bere|TD|932|1616
Greenwood||US|3352|-9018|Mississippi
Santafé|Santafe|ES|3719|-372
Tavares||US|2880|-8173
Obock||DJ|1197|4329
Majd el Kurūm|Majd el Kurum|IL|3292|3525
Mayma||RU|5200|8590
Moorreesburg||ZA|-3315|1866
Awuliya||CN|4393|8169
Great Falls||US|3900|-7729|Virginia
Santa Luzia||BR|-687|-3692|Paraíba
Ala-Buka||KG|4141|7149
Kalugumalai||IN|915|7771
Tīrthahalli|Tirthahalli|IN|1369|7525
Jamestown||US|4691|-9871|North Dakota
Siemiatycze||PL|5243|2286
Heusy||BE|5057|587
Velserbroek||NL|5243|466
Phước Hòa|Phuoc Hoa|VN|1210|10712
Efkarpía|Efkarpia|GR|4069|2295
Ajeetgarh||IN|2742|7582
Turaru||BR|-360|-3943
Pont-à-Mousson|Pont-a-Mousson|FR|4891|606
Agios Ioannis Rentis||GR|3796|2367
Avocado Heights||US|3404|-11799
Dänew|Daenew|TM|3926|6318
Santa Cruz||PH|1491|12057|Central Luzon
Kapolei Villages||US|2134|-15807
Bo||VN|2067|10554
City One||HK|2239|11420
Borovskiy||RU|5704|6572
Messias||BR|-938|-3584
Parvatsar||IN|2689|7477
Carate Brianza||IT|4568|924
Chełmża|Chelmza|PL|5318|1860
Eden||US|3649|-7977
Bay Village||US|4148|-8192
Bijelo Polje||ME|4304|1975
Lake Butler||US|2850|-8157
Nova Olinda||BR|-709|-3968
Bela Vista do Paraíso|Bela Vista do Paraiso|BR|-2300|-5119
Atarfe||ES|3722|-369
Yulong||CN|3351|10518|Gansu
Ban Phra||TH|1409|10139
Ochër|Ocher|RU|5788|5472
Cugnaux||FR|4354|134
Paso de Carrasco||UY|-3486|-5605
San Mateo Huitzilzingo||MX|1923|-9893
Palagiano||IT|4058|1704
Naciria||DZ|3675|383
Magtymguly||TM|3844|5628
Éragny|Eragny|FR|4902|210
Somotillo||NI|1304|-8691
Noci||IT|4079|1713
Makakilo City||US|2135|-15809
Kachhwa||IN|2521|8271
Rāmachandrapuran|Ramachandrapuran|IN|1751|7829
Warwick||AU|-2822|15203
Donghui||CN|2244|9980
Julianadorp||NL|5289|474
Karori||NZ|-4128|17474
Rāmpur|Rampur|IN|2107|8434|Odisha
Westbury||US|4076|-7359
Bostonia||US|3281|-11694
Sang-e Chārak|Sang-e Charak|AF|3585|6644
Sāyla|Sayla|IN|2255|7148
Kamenjane||MK|4195|2093
Zoukougbeu||CI|676|-686
Ylivieska||FI|6408|2455
Mechelen-aan-de-Maas||BE|5097|569
Schwechat||AT|4814|1648
Staffanstorp||SE|5564|1321
Djambala||CG|-254|1475
Kawaminami||JP|3218|13152
Llandudno||GB|5332|-383
Seoni Chhapāra|Seoni Chhapara|IN|2239|7954
Even Yehuda||IL|3227|3489
Mikuriya||JP|3551|13350
Ayutla de los Libres||MX|1696|-9910
Unquillo||AR|-3124|-6431
Iona||US|2652|-8196
Carugate||IT|4555|934
Ober-Ramstadt||DE|4983|875
Purushottampur||IN|1952|8489
Suzun||RU|5378|8232
Cruzília|Cruzilia|BR|-2184|-4481
Piera||ES|4152|175
Noisiel||FR|4885|262
Putaendo||CL|-3263|-7072
Nerchinsk||RU|5198|11659
Bāh|Bah|IN|2687|7859
Dickson||US|3608|-8739
Slobozia||MD|4673|2970
Urandi||BR|-1477|-4266
Tocancipá|Tocancipa|CO|497|-7391
Newport||US|3909|-8450|Kentucky
Simití|Simiti|CO|796|-7394
Kanhirode||IN|1192|7546
Neston||GB|5141|-220|England
Ban Huai Thalaeng||TH|1498|10265
Ou Bei Choan||KH|1377|10274
Dornakal||IN|1744|8015
Davorlim||IN|1527|7399
Cullman||US|3417|-8684
Vişeu de Sus|Viseu de Sus|RO|4771|2443
Bürstadt|Buerstadt|DE|4964|846
San Luis del Palmar||AR|-2751|-5856
Morampudi||IN|1698|8184
Live Oak||US|2957|-9834|Texas
Clausthal-Zellerfeld||DE|5181|1034
Tordera||ES|4170|272
Todi||IT|4278|1241
Kulunda||RU|5256|7894
Roanoke Rapids||US|3646|-7765
Payson||US|3423|-11133|Arizona
Storrs||US|4181|-7225
Ấp Bình Châu|Ap Binh Chau|VN|1055|10755
Sárvár|Sarvar|HU|4725|1694
Penha de França|Penha de Franca|IN|1552|7384
Ea T’ling|Ea T'ling|VN|1259|10790
Kanchanpur||IN|2404|9220
Tsimlyansk||RU|4765|4209
Fukawa||JP|3585|14015
Velsen-Noord||NL|5247|465
Jelcz Laskowice||PL|5102|1732
Kampong Loyang||SG|138|10396
The Dalles||US|4559|-12118
Dzaoudzi||YT|-1278|4526
Magdalena||AR|-3508|-5751
Houshan||CN|3083|10803
Badgām|Badgam|IN|3402|7472
Bar||UA|4907|2767
Gomboussougou||BF|1143|-77
Rio Azul||BR|-2573|-5080
Pālaiyam|Palaiyam|IN|1073|7814
Pappinivattom||IN|1029|7616
Los Lunas||US|3481|-10673
Kouibly||CI|726|-724
Qinglong||CN|3078|10926
Mīrganj|Mirganj|IN|2854|7921|Uttar Pradesh
West Bay||KY|1938|-8139
Ribnitz-Damgarten||DE|5424|1246
Julau||MY|202|11192
Teolândia|Teolandia|BR|-1360|-3949
Ovruch||UA|5133|2880
Jupi||BR|-871|-3642
Kushālnagar|Kushalnagar|IN|1246|7596
Dārāsuram|Darasuram|IN|1095|7936
Straelen||DE|5144|627
Ḩattā|Hatta|AE|2480|5613
Sayan||IN|2132|7288
Pèkon|Pekon|MM|1987|9701
Uchiko||JP|3355|13265
Katangi||IN|2177|7981|Madhya Pradesh
Santo Cristo||BR|-2782|-5466
Bandar-e Khamīr|Bandar-e Khamir|IR|2695|5559
Junín|Junin|PE|-1116|-7599
Mabama||TZ|-513|3253
Inhuma||BR|-667|-4171
Santomera||ES|3806|-105
Dixon||US|4184|-8948|Illinois
Manor Park||GB|5155|5
Bellevue||US|4444|-8792|Wisconsin
Dvůr Králové nad Labem|Dvur Kralove nad Labem|CZ|5043|1581
Miguelturra||ES|3896|-389
Romblon||PH|1258|12227
Ocna Mureş|Ocna Mures|RO|4638|2385
São João Evangelista|Sao Joao Evangelista|BR|-1855|-4276
Łomianki|Lomianki|PL|5233|2089
São Martinho do Bispo|Sao Martinho do Bispo|PT|4021|-846
Ribeira de Frades||PT|4021|-848
Millbrook||US|3248|-8636
Nicoya||CR|1015|-8545
Benetússer|Benetusser|ES|3942|-40
Bang Racham||TH|1489|10032
Brownsville||US|2582|-8024|Florida
Wailuku||US|2089|-15651
Rockingham||AU|-3228|11573
Altdorf bei Nürnberg|Altdorf bei Nuernberg|DE|4939|1136
Bhauri||IN|2466|7291
Veys||IR|3149|4888
Bevere||BE|5085|359
Kāthor|Kathor|IN|2129|7294
Warren Township||US|4061|-7452
Arenys de Mar||ES|4158|255
La Carolina||ES|3828|-362
Villukuri||IN|822|7737
Solhan||TR|3897|4105
Tuzantla||MX|1920|-10057
Hizan||TR|3822|4242
Baie du Tombeau||MU|-2012|5749
Kadınhanı|Kadinhani|TR|3824|3221
Houhai||CN|2251|11393
Bāonlī|Baonli|IN|2633|7623
Belëv|Belev|RU|5381|3613
Bagayevskaya||RU|4732|4038
Port Hedland||AU|-2031|11861
Orange Walk||BZ|1808|-8856
Villa Independencia||MX|2006|-9705
Guamaré|Guamare|BR|-511|-3632
Degtyarsk||RU|5670|6009
Seaford||US|4067|-7349
Borotou-Koro||CI|849|-718
Tagas||PH|1317|12372
Bāntva|Bantva|IN|2149|7008
Nizahon II||CI|637|-740
Shāl|Shal|IR|3590|4977
Chimbel||IN|1549|7387
Washougal||US|4558|-12235
Changba||CN|2933|10747
Oyten||DE|5305|902
Sucre||EC|-128|-8042
Saint-Charles-Borromée|Saint-Charles-Borromee|CA|4605|-7347
Dalkola||IN|2588|8784
Saint-Pierre-des-Corps||FR|4739|75
Bognonzra||CI|694|-597
Srīvardhan|Srivardhan|IN|1805|7302
Ropczyce||PL|5005|2161
Popeşti-Leordeni|Popesti-Leordeni|RO|4438|2617
Uarini||BR|-299|-6511
Lauda-Königshofen|Lauda-Konigshofen|DE|4957|971
Bandar Tenggara||MY|187|10362
Vilattikulam||IN|913|7817
Galanta||SK|4819|1773
Dallas||US|4492|-12332|Oregon
Putte||BE|5105|463
Guochuan||CN|3468|10581
Neu-Anspach||DE|5032|850
Zamora||EC|-406|-7895
Bà Nà|Ba Na|VN|1598|10798
Alquízar|Alquizar|CU|2280|-8258
Leuwiliang||ID|-712|10750
Pereiro||BR|-604|-3846
Coulommiers||FR|4881|308
Tapurah||BR|-1274|-5651
Karlstadt||DE|4996|977
Torredembarra||ES|4115|140
Kežmarok|Kezmarok|SK|4914|2043
Henderson||US|3633|-7840|North Carolina
Pátapo|Patapo|PE|-673|-7964
Stallings||US|3509|-8069
Lucan||IE|5336|-645
River Falls||US|4486|-9262
Baraguá|Baragua|CU|2168|-7863
Berkley||US|4250|-8318
Mardakan||AZ|4049|5014
Corupá|Corupa|BR|-2643|-4924
Aykhal||RU|6593|11148
Beverungen||DE|5167|937
Udachny||RU|6643|11240
Astraviec||BY|5461|2596
Koratagere||IN|1352|7724
Lancenigo-Villorba||IT|4571|1226
Sofrino||RU|5615|3793
Kong||CI|915|-461
Tanjia||CN|3146|10850
Chernyanka||RU|5094|3782
Drensteinfurt||DE|5180|774
Thekkumkara||IN|1028|7621
Damascus||US|3929|-7720
Montesson||FR|4891|214
Saint John West||CA|4526|-6608
Bommasandra Industrial Area||IN|1282|7768
Moritake||JP|4010|14008
Diéhiba|Diehiba|CI|690|-741
Dure||CN|4651|8853
Râşnov|Rasnov|RO|4558|2545
Shelbyville||US|3821|-8522|Kentucky
Coscomatepec de Bravo||MX|1907|-9705
Radomyshl||UA|5050|2923
Kennedy Street||US|3896|-7702
Sayama||JP|3488|13575|Kyoto
Loimaa||FI|6085|2306
Orpington||GB|5137|10
Roxbury Crossing||US|4233|-7109
Vyazemskiy||RU|4753|13476
Susanville||US|4042|-12065
Lilio||PH|1413|12144
Ludvika||SE|6015|1519
Pataskala||US|4000|-8267
Tepeapulco||MX|1979|-9855
Kanel||SN|1549|-1318
Trairão|Trairao|BR|-457|-5594
Roxas||PH|1032|11935|Mimaropa
Yeşilova|Yesilova|TR|3816|3626
Bigadiç|Bigadic|TR|3939|2813
Novosilikatnyy||RU|5331|8362
Brusciano||IT|4092|1442
Soumagne||BE|5061|575
Aramil||RU|5670|6084
Santa Cruz||AW|1251|-6998
Rosário Oeste|Rosario Oeste|BR|-1484|-5643
Itanhandu||BR|-2230|-4493
Kudali||IN|1192|7547
Asso||JP|3370|13542
Freiberg am Neckar||DE|4893|920
Alborada Jaltenco||MX|1966|-9907
Glória|Gloria|BR|-934|-3825
Wurzen||DE|5137|1274
Zigon||MM|1834|9562
Conchas||BR|-2302|-4801
Poděbrady|Podebrady|CZ|5014|1512
Yadagirigutta||IN|1759|7894
Much||DE|5090|740
Bellavista||PE|-706|-7659
Adliswil||CH|4731|852
Mijdrecht||NL|5221|486
Zimnicea||RO|4366|2536
Sereď|Sereg|SK|4829|1773
Wickede||DE|5153|762
Saint-Maximin-la-Sainte-Baume||FR|4345|586
Pinhalzinho||BR|-2278|-4659|São Paulo
Salto do Lontra||BR|-2578|-5331
Mūlanūr|Mulanur|IN|1079|7771
Boskoop||NL|5208|466
Ichhāwar|Ichhawar|IN|2303|7702
Tepalcatepec||MX|1919|-10285
Wanmu||CN|2863|10850
Charām|Charam|IR|3076|5075
Voznesenivka||UA|4808|3979
Traverse City||US|4476|-8562
Muhoroni||KE|-16|3520
Dubovka||RU|4906|4483
South Yuba City||US|3912|-12164
Ogawa||JP|3675|14013|Tochigi
Vakhsh||TJ|3771|6883
Daru||PG|-908|14321
Santa Teresita||AR|-3654|-5669
Yongxi||CN|2974|10598
City Garden||HK|2229|11419
Sāram|Saram|IN|2376|8583
Merrifield||US|3887|-7723
Ledyard||US|4144|-7201
Alfena||PT|4124|-852
Massamagrell||ES|3957|-33
Soma||GM|1343|-1553
Jugiāl|Jugial|IN|3237|7568
Goniāna Mandi|Goniana Mandi|IN|3032|7491
Phon Charoen||TH|1803|10317
Shihui||CN|2957|10861
Magarao||PH|1366|12319
Haslingden||GB|5370|-232
Nizhnesortymskiy||RU|6244|7176
Barrocas||BR|-1153|-3908
Salesópolis|Salesopolis|BR|-2353|-4585
Virum||DK|5579|1245
Gangolli||IN|1365|7467
Safi||JO|3104|3547
Ahram||IR|2888|5127
Akhisar||TR|4012|2947|Bursa Province
R.S. Pora||IN|3261|7473
Yashkino||RU|5587|8543
Athiémé|Athieme|BJ|658|167
Yamada||JP|3947|14195
Punata||BO|-1754|-6583
São Félix do Coribe|Sao Felix do Coribe|BR|-1340|-4419
Saint-Vincent-de-Paul||CA|4562|-7365
Gyomaendrőd|Gyomaendrod|HU|4693|2083
Bosanska Krupa||BA|4488|1615
Cambridge||NZ|-3788|17544
Mangilao Village||GU|1345|14480
Sinazongwe||ZM|-1726|2746
Astara||AZ|3846|4887
Eggenstein-Leopoldshafen||DE|4909|840
Niz-Hajo||IN|2625|9152
Acajutiba||BR|-1166|-3802
Oymak||CN|4788|8699
Fords||US|4053|-7432
New Territory||US|2959|-9568
Kapolei||US|2134|-15806
Kīlattingal|Kilattingal|IN|869|7679
Bad Laasphe||DE|5093|843
Ascheberg||DE|5178|762
Khao Wong||TH|1670|10409
Taşucu|Tasucu|TR|3632|3388
Villa Hidalgo||MX|2168|-10259
Clearlake||US|3896|-12263
Schwyz||CH|4702|865
Pointe-à-Pitre|Pointe-a-Pitre|GP|1624|-6153
Yelan’|Yelan'|RU|5095|4374
Tipasa||DZ|3659|245
Nowy Tomyśl|Nowy Tomysl|PL|5232|1613
Ganye||NG|843|1205
Adjud||RO|4610|2718
Kangeyanallur||IN|1295|7915
McKinleyville||US|4095|-12410
Buguda||IN|1981|8479
Gwoza||NG|1108|1370
Bad Lippspringe||DE|5178|882
Khāpa|Khapa|IN|2142|7898
Novhorod-Siverskyi||UA|5201|3326
Brunswick||US|4391|-6997|Maine
Petlāwad|Petlawad|IN|2301|7480
Soalala||MG|-1610|4532
Belén|Belen|AR|-2765|-6703
Mahabalipuram||IN|1262|8019
Pa||BF|1267|-395
Gayéri|Gayeri|BF|1265|49
Bussolengo||IT|4547|1085
Catriel||AR|-3788|-6779
West Ealing||GB|5151|-32
Ghantapada||IN|2093|8519
Giaginskaya||RU|4486|4007
Dieburg||DE|4990|885
Puebla||MX|3257|-11535|Baja California
Mlangali||TZ|-978|3452
El Palmar||GT|1465|-9158
Leninsk||RU|4870|4520
Highview||US|3814|-8562
Bogovinje||MK|4192|2092
Xiping||CN|3461|10512
Chiengi||ZM|-866|2916
Gorjī-ye Soflá|Gorji-ye Sofla|IR|3636|5966
Trbovlje||SI|4615|1505
Palmers Green||GB|5162|-11
Ciénega de Flores|Cienega de Flores|MX|2595|-10017
Tetla||MX|1944|-9810
Sultan Pur||IN|2850|7716
Bennekom||NL|5200|568
Kenmore||US|4297|-7887|New York
Totteridge||GB|5163|-20
Rondebosch||ZA|-3396|1848
Meruoca||BR|-354|-4046
Rabinal||GT|1509|-9049
Lormi||IN|2227|8170
Blaydon-on-Tyne||GB|5496|-171
Marchienne-au-Pont||BE|5041|440
Ottakkadai||IN|996|7819
Belvedere Park||US|3375|-8427
Ripon||US|3774|-12112
Burwood||AU|-3785|14512
Rossville||US|3934|-7649
Biritinga||BR|-1162|-3880
Depew||US|4290|-7869
Ajaokuta||NG|756|665
Ad Dindar||SD|1320|3417
Seven Oaks||US|3405|-8115
Chom Bueng||TH|1362|9959
Triunfo||BR|-784|-3810|Pernambuco
Mirano||IT|4549|1211
Noyon||FR|4958|300
Wilmington Island||US|3200|-8097
Parlier||US|3661|-11953
Gates-North Gates||US|4317|-7770
América Dourada|America Dourada|BR|-1146|-4144
Cetinje||ME|4239|1891
Lüderitz|Luderitz|NA|-2665|1515
Erawan||TH|1730|10195
Sant Agustí|Sant Agusti|ES|3955|260
Korwai||IN|2412|7804
Corigliano Scalo||IT|3963|1651
East Rancho Dominguez||US|3390|-11820
Al Qawāsim|Al Qawasim|LY|3218|1306
Kora||RW|-161|2944
Bang Saphan||TH|1121|9951
Khāsh|Khash|AF|3153|6279
Tavira||PT|3713|-765
Sarykemer||KZ|4301|7151
Kenda||IN|2320|8651
Presidente Dutra||BR|-1130|-4199|Bahia
Crucecita||MX|1577|-9614
Pupri||IN|2647|8570
Āyikudi|Ayikudi|IN|900|7734
Karamuck||IN|1048|7610
Southwest Waterfront||US|3888|-7702
Sinfin||GB|5288|-149
Dologon||PH|784|12504
Natchez||US|3156|-9140
Shchuchyn||BY|5360|2475
Bella Vista||AR|-2703|-6530|Tucuman
Cloverly||US|3911|-7700
Kōzan|Kozan|JP|3458|13305
Solec Kujawski||PL|5308|1823
Newton||US|4170|-9305|Iowa
Shrivardhan||IN|1805|7300
Saligram||IN|1350|7471
Toyoda||JP|3502|13667
Garot||IN|2432|7565
Głuchołazy|Glucholazy|PL|5032|1738
Lamont||US|3526|-11891
Santa Bárbara|Santa Barbara|HN|1492|-8824
Técpan de Galeana|Tecpan de Galeana|MX|1722|-10063
Paraty||BR|-2322|-4471
Phek||IN|2567|9450
Uchkeken||RU|4395|4252
Sorada||IN|1976|8443
Villanova||IT|4196|1276
Kizhariyūr|Kizhariyur|IN|1150|7568
Paris 01 Louvre||FR|4886|234
East Brainerd||US|3500|-8515
La Falda||AR|-3109|-6448
Vidigal||BR|-2299|-4324
Setsan||MM|1681|9611
Shadwell||GB|5151|-6
Chirpan||BG|4220|2533
Piratininga||BR|-2241|-4913
Domalanoan||PH|1600|12021
Juruá|Jurua|BR|-348|-6607
Vandalia||US|3989|-8420
Rio Linda||US|3869|-12145
Krems an der Donau||AT|4841|1561
Głowno|Glowno|PL|5196|1972
Soledade||BR|-706|-3636|Paraíba
Pokola||CG|140|1632
East Longmeadow||US|4206|-7251
Ramsey||US|4106|-7414|New Jersey
General Acha||AR|-3738|-6460
Trindade||BR|-2759|-4852|Santa Catarina
Pochep||RU|5293|3345
Lwengo||UG|-42|3141
Phú Lộc|Phu Loc|VN|943|10574
Markaz-e Woluswalī-ye Āchīn|Markaz-e Woluswali-ye Achin|AF|3413|7071
Betulia||CO|611|-7598
Doma||NG|839|836
West Park||US|2598|-8020
Kenora||CA|4977|-9449
Imerimandroso||MG|-1743|4858
Holambra||BR|-2263|-4706
Alta||NO|6997|2327
Greeneville||US|3616|-8283
Kontiolahti||FI|6276|2985
Polyarnyye Zori||RU|6737|3250
Kiskőrös|Kiskoros|HU|4662|1929
Ōno|Ono|JP|4029|14163|Iwate
Sanyang||GM|1327|-1676
Villanueva del Pardillo||ES|4049|-396
Kharhiāl|Kharhial|IN|2029|8276
Isanlu-Itedoijowa||NG|827|584
Mount Vernon||US|3832|-8890|Illinois
Sooke||CA|4837|-12373
Rekhasim||IL|3275|3510
Adelphi||US|3900|-7697
Brackenheim||DE|4908|907
Coishco||PE|-902|-7862
Tirunāgeswaram|Tirunageswaram|IN|1096|7943
Guéyo|Gueyo|CI|569|-607
Inokura||JP|3380|13068
Mexborough||GB|5349|-129
Čakovec|Cakovec|HR|4638|1643
Naraini||IN|2519|8047
Lālpur|Lalpur|IN|2219|6996
Kocaali||TR|4105|3085
Kyzyl-Suu||KG|4234|7801
San Andrés Xecul|San Andres Xecul|GT|1490|-9148
Amīngarh|Amingarh|IN|1606|7595
Hatton||LK|689|8060
Cambuci||BR|-2158|-4191
Künzelsau|Kuenzelsau|DE|4928|968
Panth Pīplia|Panth Piplia|IN|2420|7501
Front Royal||US|3892|-7819
Weston||US|4489|-8955|Wisconsin
Kabompo||ZM|-1359|2420
Capela||BR|-941|-3607|Alagoas
Usehat||IN|2780|7924
Bange||JP|3756|13982
Tangancícuaro de Arista|Tangancicuaro de Arista|MX|1989|-10221
Newport Pagnell||GB|5209|-72
Paradise||TT|1065|-6136
Mani||BF|1326|-21
Kauhava||FI|6310|2307
Ramos||PH|1567|12064
Babo-Pangulo||PH|1508|12052
Neston||GB|5328|-305|England
Spanish Springs||US|3965|-11971
Ālūr|Alur|IN|819|7736
Cajueiro||BR|-971|-3645|Alagoas
La Unión|La Union|CO|160|-7713|Nariño
Yiu Tung Estate||HK|2228|11422
Fort Leonard Wood||US|3771|-9216
Sabou||BF|1207|-223
Alvinópolis|Alvinopolis|BR|-2011|-4305
Maşīrah|Masirah|OM|2065|5887
Duxbury||US|4204|-7067
Balassagyarmat||HU|4807|1930
Espiye||TR|4095|3870
Sterling||US|4179|-8970|Illinois
Echuca||AU|-3614|14475
Pachperwa||IN|2751|8264
Jebel||TM|3963|5424
Williamsburg||US|3727|-7671
San Rafael Arriba||CR|988|-8407
Boguchar||RU|4993|4055
Somerton||US|3260|-11471
Three Lakes||US|2564|-8040
Thilogne||SN|1592|-1366
Vilnyansk||UA|4795|3544
Bolhrad||UA|4568|2862
Baeiapur||IN|2647|8386
Xalatlaco||MX|1918|-9941
Cisnădie|Cisnadie|RO|4572|2415
Sumbal||IN|3423|7465
Tamaru||JP|3448|13663
Tamarana||BR|-2372|-5110
Trossingen||DE|4808|864
La Trinité|La Trinite|MQ|1474|-6096
Makindu||KE|-228|3782
Găeşti|Gaesti|RO|4472|2532
Rocca di Papa||IT|4177|1270
Berja||ES|3685|-295
Auburndale||US|2807|-8179
Frutillar||CL|-4112|-7306
Jabal os Saraj||AF|3512|6924
Santiago de María|Santiago de Maria|SV|1348|-8847
Ar Rayāyinah|Ar Rayayinah|LY|3203|1236
Engkilili||MY|114|11167
Tucumã|Tucuma|BR|-15|-5006|Pará
Ighram||DZ|3646|451
Larkhall||GB|5573|-397
Montichiari||IT|4541|1040
Dysselsdorp||ZA|-3358|2244
Berkovitsa||BG|4324|2313
Brignoles||FR|4341|606
Sakaki||JP|3647|13818
Kompienga||BF|1108|72
Gloversville||US|4305|-7434
Cehegín|Cehegin|ES|3809|-180
Hereford||US|3482|-10240
Brasilândia de Minas|Brasilandia de Minas|BR|-1701|-4601
Shanto||ET|702|3786
Cēsis|Cesis|LV|5731|2527
Puerto Salgar||CO|546|-7465
Suluktu||KG|3994|6957
Kinna||SE|5751|1269
Eggertsville||US|4296|-7880
Qarqīn|Qarqin|AF|3742|6604
Farato||GM|1340|-1422
Ocotlán de Morelos|Ocotlan de Morelos|MX|1679|-9668
Guareí|Guarei|BR|-2337|-4818
Andorinha||BR|-1034|-3984
Alto Lucero||MX|2095|-9744
Tulchyn||UA|4867|2887
Batavia||US|4300|-7819|New York
Avon||FR|4840|272
Mahanje||TZ|-993|3533
Dionísio Cerqueira|Dionisio Cerqueira|BR|-2626|-5364
Nakhon Luang||TH|1446|10061
Empuluzu||ZA|-2630|3077
Rotselaar||BE|5095|472
Béjar|Bejar|ES|4039|-576
Ūn|Un|IN|2958|7726|Uttar Pradesh
Misrikh||IN|2743|8053
Campo de Criptana||ES|3940|-312
Kāveripatnam|Kaveripatnam|IN|1242|7822
Wallan||AU|-3742|14498
Ahwa||IN|2076|7369
Ząbkowice Śląskie|Zabkowice Slaskie|PL|5059|1681
Weißwasser|Weisswasser|DE|5150|1464
Kartuzy||PL|5433|1820
Torres Novas||PT|3948|-854
Dumas||US|3587|-10197
Nuuk||GL|6418|-5172
Belmopan||BZ|1725|-8876
Avarua||CK|-2121|-15978
Tórshavn|Torshavn|FO|6201|-677
Basseterre||KN|1730|-6272
Pago Pago||AS|-1428|-17070
Basse-Terre||GP|1600|-6173
Mariehamn||AX|6010|1993
Kralendijk||BQ|1215|-6827
Harewood||CA|4915|-12395
Road Town||VG|1843|-6462
Saint George's||GD|1205|-6175
Palikir||FM|692|15816
Valletta||MT|3590|1451
Funafuti||TV|-852|17919
Saint-Pierre||PM|4678|-5618
Gustavia||BL|1790|-6285
Marigot||MF|1807|-6308
Vaduz||LI|4714|952
Lobamba||SZ|-2647|3120
San Marino||SM|4394|1245
Cockburn Town||TC|2146|-7114
Longyearbyen||SJ|7822|1565
Stanley||FK|-5169|-5786
The Valley||AI|1822|-6306
Ciudad de la Paz||GQ|159|1082
Philipsburg||SX|1803|-6305
Flying Fish Cove||CX|-1042|10568
Mata-Utu||WF|-1328|-17617
Yaren||NR|-55|16693
Hagåtña|Hagatna|GU|1348|14475
Brades||MS|1679|-6221
Hamilton||BM|3229|-6478
Kingston||NF|-2905|16797
Vatican City||VA|4190|1245
Jamestown||SH|-1592|-572
Alofi||NU|-1905|-16992
West Island||CC|-1216|9682
Liberpolis||HR|4577|1888
Adamstown||PN|-2507|-13010
Port-aux-Français|Port-aux-Francais|TF|-4935|7022
Grytviken||GS|-5428|-3651
Thomas Magena home||KE|-77|3475
Plymouth||MS|1671|-6221
Ngerulmud||PW|750|13462`;

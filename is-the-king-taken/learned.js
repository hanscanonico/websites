/* What experiment/tablut.c learned from its own games, and how those games ended.
   LEARNED: what each thing on the board is worth, for each reading (see the list at the top of the C program).
   GAMES: a thousand games for each pairing, [king out, no end, king taken]; GAMES.also[2][1] has the Muscovites looking 3 moves ahead and the king’s side 2.
   GAPS: games under other rules, each learned afresh: also 3 and 4 moves ahead, except 3 and 4 moves ahead, 500 of each. The first row is from GAMES. */
const LEARNED = {
  also: [-79,-141,-154,-106,-157,-183,-132,-137,-182,-166,-137,-88,-136,-111,0,46,146,92,138,140,151,149,136,166,129,194,102,140,80,0,0,0,324,0,164,171,0,312,160,172,0,237,130,81,142,1097,120,230,1008,51,82,55,74,74,45,42,-6,-19,-37,-4,69,-19,-5,-88,-239,-249,40,54,6,-3],
  except: [49,-143,-125,-4,-127,-202,-106,-132,-150,-217,-84,-64,-142,-63,0,10,235,201,121,182,122,195,217,207,243,159,186,131,153,0,0,0,170,0,51,37,0,119,132,129,0,213,76,219,237,1203,196,412,562,16,237,0,2,-33,33,209,75,8,-46,-46,-78,-298,-671,61,-46,-354,-28,26,36,-22],
};
const GAMES = {
  also: [[[869, 0, 131], [945, 0, 55], [998, 0, 2], [999, 0, 1]], [[116, 0, 884], [197, 179, 624], [924, 19, 57], [803, 4, 193]], [[122, 0, 878], [79, 0, 921], [598, 1, 401], [797, 2, 201]], [[10, 0, 990], [93, 0, 907], [117, 0, 883], [247, 27, 726]]],
  except: [[[995, 0, 5], [1000, 0, 0], [1000, 0, 0], [1000, 0, 0]], [[744, 0, 256], [887, 19, 94], [1000, 0, 0], [1000, 0, 0]], [[616, 1, 383], [637, 19, 344], [996, 0, 4], [998, 0, 2]], [[496, 1, 503], [826, 0, 174], [831, 2, 167], [978, 2, 20]]],
};
const GAPS = [
  ['with the rules on this page', [598, 1, 401], [247, 27, 726], [996, 0, 4], [978, 2, 20]],
  ['when the king’s side starts', [254, 0, 246], [41, 0, 459], [500, 0, 0], [495, 0, 5]],
  ['when men may cross the empty castle', [387, 0, 113], [100, 4, 396], [499, 0, 1], [491, 0, 9]],
  ['when the king may go back into it', [451, 0, 49], [259, 0, 241], [497, 0, 3], [487, 0, 13]],
  ['when the empty castle doesn’t help to take a man', [376, 1, 123], [141, 1, 358], [500, 0, 0], [485, 0, 15]],
  ['when the king himself can’t take anyone', [188, 2, 310], [20, 0, 480], [420, 1, 79], [233, 10, 257]],
];

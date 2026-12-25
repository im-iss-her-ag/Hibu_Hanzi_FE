// What the land wears on a feast day (../Passing.tsx). The drawings are written as in acts/kit.

/** What hangs over the land on a day (a 400 × 140 tile), and what stands in it: drawing, width, height, a line. */
export const DRESS: Record<string, { hang?: string; prop?: readonly [string, number, number, string] }> = {
  tet: {
    hang: 'i M0 8q100 44 200 0t200 0|r @60,52,19|r @150,52,19|r @260,52,19|r @350,52,19|y M50 31h20v6H50zM140 31h20v6h-20zM250 31h20v6h-20zM340 31h20v6h-20zM50 68h20v6H50zM140 68h20v6h-20zM250 68h20v6h-20zM340 68h20v6h-20z|Y M60 74v20M150 74v20M260 74v20M350 74v20',
    prop: ['r M42 122h56l-8 34H50z|y M38 116h64v10H38z|s M66 116q-2-34 10-56-20-6-30-34l8-2q8 22 24 26 2-24 24-44l6 6q-20 18-22 44 14-4 26-18l6 6q-16 20-36 22-10 20-8 50z|h @46,22,9|h @34,40,7|h @104,8,10|h @88,26,7|h @118,40,9|h @64,58,7|h @52,46,6|r M22 62h14v20H22zM108 62h14v20h-14z|y @29,70,4|y @115,70,4', 140, 156, '红包 hóng bāo, bao lì xì. Nhận bằng hai tay nhé.'],
  },
  trungthu: {
    hang: 'i M0 10q100 40 200 0t200 0|y M100 34l9 22h24l-19 14 8 23-22-14-22 14 8-23-19-14h24zM300 34l9 22h24l-19 14 8 23-22-14-22 14 8-23-19-14h24z|r @100,66,9|r @300,66,9|o @200,44,22|r @390,44,0|r M186 22h28v6h-28zM186 62h28v6h-28z|Y M200 68v18',
    prop: ['s M66 6h8v200h-8zM6 170h128v12H6zM20 182h10v22H20zM110 182h10v22h-10z|y M70 6l13 31h34L90 57l11 33-31-20-31 20 11-33-27-20h34z|r @70,48,13|o @38,154,18|o @108,152,20|y @38,154,9|y @108,152,10|t k 108 158 16 月|r M74 96h26v34H74z|y M74 92h26v6H74zM74 128h26v6H74z', 140, 204, '月饼 yuè bǐng, bánh trung thu. Chia tám miếng vẫn thiếu.'],
  },
  noel: {
    hang: 'i M0 14q50 46 100 0t100 0 100 0 100 0|r @25,34,8|y @50,40,8|g @75,34,8|b @125,34,8|r @150,40,8|y @175,34,8|g @225,34,8|b @250,40,8|r @275,34,8|y @325,34,8|g @350,40,8|b @375,34,8',
    prop: ['w @52,108,34|w @52,62,25|k @44,56,3|k @60,56,3|o M52 62l20 5-20 4z|r M30 42q22-34 44 0zM30 72q22 12 44 0v10q-22 12-44 0z|w @52,22,7|k @52,94,4|k @52,112,4|s M118 118h14v24h-14z|g M125 30l26 36h-14l24 32h-16l24 30H81l24-30H89l24-32H99z|y @125,28,9|r @116,80,5|y @138,100,5|b @112,116,5', 170, 144, '圣诞节 shèng dàn jié, lễ Giáng sinh. Người tuyết đang đổ mồ hôi mực.'],
  },
  tetduong: {
    hang: 'i M0 10q100 36 200 0t200 0|r M40 22l24 8-18 28z|y M96 30h26l-13 30z|g M160 24l26-6-6 32z|b M240 22l24 8-18 28z|v M296 30h26l-13 30z|o M360 24l26-6-6 32z',
    prop: ['r M8 30h104v60H8z|y M4 26h112v12H4z|y M54 26h12v64H54z|r M60 26q-40-6-30-22t30 16q20-32 30-16T60 26z', 120, 90, '新年 xīn nián, năm mới. Quà là lời chúc, hộp rỗng.'],
  },
  xuan: { prop: ['s M46 70h10v60H46z|p M10 4h82v70H10z|t k 51 56 46 春|h @10,8,10|h @94,70,12|h @90,8,7', 104, 130, '春 chūn, mùa xuân. Hôm nay lập xuân.'] },
  ha: { prop: ['s M46 70h10v60H46z|p M10 4h82v70H10z|t k 51 56 46 夏|g M70 130q0-40 38-30-2 30-38 30z|r M78 124q4-24 24-20-4 20-24 20z', 112, 134, '夏 xià, mùa hè. Hôm nay lập hạ, nhớ uống nước.'] },
  thu: { prop: ['s M46 70h10v60H46z|p M10 4h82v70H10z|t k 51 56 46 秋|o @84,116,14|o @106,120,12|g M78 104l12 0-6-8z|o M2 90q22-6 20 16-22 4-20-16z', 120, 132, '秋 qiū, mùa thu. Chữ này có lúa và có lửa.'] },
  dong: { prop: ['s M46 70h10v60H46z|p M10 4h82v70H10z|t k 51 56 46 冬|r M70 130v-18q18-16 36 0v18z|y M82 130q-8-12 6-22 14 10 6 22z', 112, 132, '冬 dōng, mùa đông. Lạnh thì sưởi, buồn thì ăn.'] },
}

/** A firework: twelve sparks. */
export const BURST = 'M60 8v24M60 88v24M8 60h24M88 60h24M23 23l17 17M80 80l17 17M97 23L80 40M40 80L23 97M36 12l8 20M76 88l8 20M108 36l-20 8M32 76l-20 8'

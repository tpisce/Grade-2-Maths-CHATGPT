const TOPICS = [
 {id:"numbers",name:"Numbers",icon:"🔢",desc:"Số và hàng chục, hàng đơn vị"},
 {id:"compare",name:"Compare",icon:"⚖️",desc:"Greater, less, between"},
 {id:"round",name:"Rounding",icon:"🎯",desc:"Làm tròn và ước lượng"},
 {id:"patterns",name:"Patterns",icon:"➡️",desc:"More & less"},
 {id:"order",name:"Ordering",icon:"🔀",desc:"Sắp xếp số"},
 {id:"ordinal",name:"Ordinal",icon:"🏁",desc:"Thứ tự"},
 {id:"operations",name:"Add & subtract",icon:"➕",desc:"Tính toán và tìm số thiếu"},
 {id:"vocab",name:"Maths words",icon:"📚",desc:"Từ vựng Toán tiếng Anh"},
 {id:"word",name:"Word problems",icon:"🧩",desc:"Bài toán có lời văn"},
 {id:"challenge",name:"Challenge",icon:"🏆",desc:"Thử thách chữ số"}
];
const words = n => ({0:"zero",1:"one",2:"two",3:"three",4:"four",5:"five",6:"six",7:"seven",8:"eight",9:"nine",10:"ten",11:"eleven",12:"twelve",13:"thirteen",14:"fourteen",15:"fifteen",16:"sixteen",17:"seventeen",18:"eighteen",19:"nineteen",20:"twenty",30:"thirty",40:"forty",50:"fifty",60:"sixty",70:"seventy",80:"eighty",90:"ninety"}[n] || (Math.floor(n/10)*10 in {20:1,30:1,40:1,50:1,60:1,70:1,80:1,90:1} ? words(Math.floor(n/10)*10)+"-"+words(n%10) : String(n)));
const ordinal = n => ({1:"first",2:"second",3:"third",4:"fourth",5:"fifth",6:"sixth",7:"seventh",8:"eighth",9:"ninth",10:"tenth",11:"eleventh",12:"twelfth",13:"thirteenth",14:"fourteenth",15:"fifteenth",16:"sixteenth",17:"seventeenth",18:"eighteenth",19:"nineteenth",20:"twentieth"}[n] || n+"th");
const ordSuffix = n => (n%100>=11 && n%100<=13) ? `${n}th` : `${n}${({1:"st",2:"nd",3:"rd"}[n%10]||"th")}`;
const q = (topic,emoji,question,answers,correct,explain,hint="") => ({topic,emoji,question,answers:answers.map(String),correct:String(correct),explain,hint});

function makeBank(){
 const a=[];

 // 1. numbers (60 câu không trùng lặp)
 for(let n=21;n<=80;n++){
  let tens=Math.floor(n/10), ones=n%10;
  if(n%2===1){
   a.push(q("numbers","🔢",`What is the value of the digit ${tens} in ${n}?`,[tens, tens*10, ones, n],tens*10,`The ${tens} is in the tens place, so its value is ${tens*10}.`));
  }else{
   a.push(q("numbers","🧱",`This number has ${tens} tens and ${ones} ones. Which number is it?`,[n, n+10, ones*10+tens, n-1],n,`${tens} tens = ${tens*10}; ${ones} ones = ${ones}. So the number is ${n}.`));
  }
 }

 // 2. compare (60 câu không trùng lặp)
 for(let n=20;n<50;n++){
  let ans=n-1;
  a.push(q("compare","⚖️",`${n} is greater than _____.`,[ans, n+1, n+6, n+10],ans,`${ans} is smaller than ${n}.`));
 }
 for(let base=25;base<55;base++){
  let high=base+10;
  a.push(q("compare","↔️",`${base} is between ${base-10} and _____.`,[high, base-1, base+5, base-10],high,`${base} is greater than ${base-10} and less than ${high}.`));
 }

 // 3. round (60 câu không trùng lặp)
 let roundCount=0;
 for(let n=11;n<=89 && roundCount<60;n++){
  if(n%10===0)continue;
  let r=Math.round(n/10)*10;
  a.push(q("round","🎯",`${n} rounds to the nearest ten as _____.`,[r, r-10, r+10, n],r,`The ones digit is ${n%10}. ${n%10>=5?"Round up":"Round down"} to ${r}.`));
  roundCount++;
 }

 // 4. patterns (60 câu không trùng lặp)
 for(let i=0;i<30;i++){
  let n=15+i*2, delta=i%2?10:1, v=n+delta;
  a.push(q("patterns","➡️",`What is ${delta===10?"10 more":"1 more"} than ${n}?`,[v, v-1, v+1, n-1],v,`Add ${delta}: ${n} + ${delta} = ${v}.`));
 }
 for(let i=0;i<30;i++){
  let x=95-i*2, d=i%2?10:1;
  a.push(q("patterns","⬅️",`What is ${d===10?"10 less":"1 less"} than ${x}?`,[x-d, x+d, x-1, x],x-d,`Subtract ${d}: ${x} - ${d} = ${x-d}.`));
 }

 // 5. order (60 câu không trùng lặp)
 for(let i=0;i<60;i++){
  let n1=12+i, n2=35+(i%25), n3=62+(i%35);
  let ns=[n1,n2,n3].sort((x,y)=>x-y);
  let correct=ns.join(", ");
  let wrong1=[ns[1],ns[0],ns[2]].join(", ");
  let wrong2=[...ns].reverse().join(", ");
  let wrong3=[ns[0],ns[2],ns[1]].join(", ");
  if(i%2===0){
   a.push(q("order","🔀",`Order from smallest to largest (${ns[2]}, ${ns[0]}, ${ns[1]}):`,[correct, wrong1, wrong2, wrong3],correct,`Smallest to largest: ${correct}.`));
  }else{
   let desc=[...ns].reverse().join(", ");
   a.push(q("order","🔽",`Order from largest to smallest (${ns[0]}, ${ns[2]}, ${ns[1]}):`,[desc, correct, wrong1, wrong3],desc,`Largest to smallest: ${desc}.`));
  }
 }

 // 6. ordinal (60 câu không trùng lặp)
 for(let n=1;n<=20;n++){
  let ans=ordSuffix(n);
  a.push(q("ordinal","🏁",`What is the ${ordinal(n)} place written as a number?`,[ans, `${n+1}th`, `${Math.max(1,n-1)}th`, `${n}rd` === ans ? `${n}th` : `${n}rd`],ans,`The ordinal form of ${n} is ${ordinal(n)} (${ans}).`));
 }
 for(let n=1;n<=20;n++){
  let ans=ordinal(n);
  a.push(q("ordinal","🎖️",`Which word matches ${ordSuffix(n)}?`,[ans, ordinal(n+1), ordinal(n===1?2:n-1), words(n)],ans,`${ordSuffix(n)} is written as ${ans}.`));
 }
 const animals=["cat","dog","rabbit","bear","fox","lion","tiger","panda","monkey","zebra","koala","frog","duck","owl","deer","horse","sheep","goat","penguin","dolphin"];
 for(let i=0;i<20;i++){
  let pos=i+1;
  a.push(q("ordinal","🐾",`In a race of 20 animals, the ${animals[i]} finishes at number ${pos}. What place is the ${animals[i]} in?`,[ordinal(pos), ordinal(pos+1), ordinal(pos===1?2:pos-1), words(pos)],ordinal(pos),`Position ${pos} is the ${ordinal(pos)} place.`));
 }

 // 7. operations (60 câu không trùng lặp)
 for(let i=0;i<20;i++){
  let x=14+i*3, y=7+(i*5)%19, sum=x+y;
  a.push(q("operations","➕",`${x} + ${y} = ?`,[sum, sum+1, sum-1, sum+10],sum,`${x} + ${y} = ${sum}.`));
 }
 for(let i=0;i<20;i++){
  let x=25+i*3, y=6+(i*4)%18;
  a.push(q("operations","➖",`${x} − ${y} = ?`,[x-y, x-y+1, x-y-1, x+y],x-y,`${x} − ${y} = ${x-y}.`));
 }
 for(let i=0;i<20;i++){
  let x=20+i*2, y=9+(i%15), sum=x+y;
  a.push(q("operations","❓",`${x} + ____ = ${sum}`,[y, y+1, y-1, x],y,`The missing number is ${sum} − ${x} = ${y}.`));
 }

 // 8. vocab (60 câu không trùng lặp)
 const baseVocab=[
  ["You can _____ in any order, e.g. 3 + 7 = 7 + 3.","add",["subtract","difference","total"],"Addition can be done in any order."],
  ["The _____ between 20 and 10 is 10.","difference",["total","add","altogether"],"Difference tells us how far apart two numbers are."],
  ["The _____ of 15 and 25 is 40.","total",["difference","subtract","less"],"The total is the answer when we add."],
  ["To find a missing number in 78 + ___ = 100, _____ 78 from 100.","subtract",["add","total","altogether"],"Subtract 78 from 100 to find the missing part."],
  ["There are 20 students in one class and 23 in another. There are 43 students _____.","altogether",["difference","subtract","minus"],"Altogether means all together; we add."],
  ["37 plus 8 is equal to _____.","45",["35","55","38"],"Plus means add: 37 + 8 = 45."],
  ["50 minus 12 is equal to _____.","38",["62","48","42"],"Minus means subtract: 50 − 12 = 38."],
  ["Double 15 is _____.","30",["25","35","20"],"Double means adding the number to itself: 15 + 15 = 30."],
  ["Half of 40 is _____.","20",["10","30","80"],"Half means dividing into 2 equal parts: 40 ÷ 2 = 20."],
  ["An _____ number ends in 0, 2, 4, 6, or 8.","even",["odd","ordinal","equal"],"Even numbers can be split into pairs evenly."],
  ["An _____ number ends in 1, 3, 5, 7, or 9.","odd",["even","tens","total"],"Odd numbers always have 1 left over when paired."],
  ["In the number 64, 6 is in the _____ place.","tens",["ones","hundreds","zero"],"64 has 6 tens and 4 ones."]
 ];
 baseVocab.forEach(v=>a.push(q("vocab","📚",v[0],[v[1],...v[2]],v[1],v[3])));
 for(let n=11;n<=34;n++){
  a.push(q("vocab","🔤",`How do you write the number ${n} in words?`,[words(n), words(n+1), words(n-1), words(n+10)],words(n),`${n} in English is "${words(n)}".`));
 }
 for(let d=5;d<=28;d++){
  a.push(q("vocab","✌️",`What is double ${d}?`,[d*2, d*2+2, d*2-2, d+2],d*2,`Double ${d} is ${d} + ${d} = ${d*2}.`));
 }

 // 9. word (60 câu không trùng lặp)
 const baseProblems=[
  ["There are 60 stickers. 33 are stars and the rest are moons. How many moon stickers are there?",["27","93","33","37"],"27","60 − 33 = 27 moon stickers."],
  ["There are 28 boys and 33 girls. How many children are there altogether?",["61","51","5","65"],"61","28 + 33 = 61 children."],
  ["Tom has 22 marbles. The boys have 56 marbles altogether. How many marbles does Ryan have?",["34","78","44","32"],"34","56 − 22 = 34 marbles."],
  ["There are 91 animals. 28 are cows and 7 are horses. The rest are sheep. How many sheep are there?",["56","63","66","70"],"56","28 + 7 = 35; 91 − 35 = 56 sheep."],
  ["There are 36 birds. Then 20 birds fly away. How many birds are there now?",["16","56","26","14"],"16","36 − 20 = 16 birds."],
  ["Sara finds 36 seashells. Nathan finds 47. How many do they find altogether?",["83","73","81","93"],"83","36 + 47 = 83 seashells."],
  ["Joe has 50 stamps. He gives 8 away. How many stamps are left?",["42","58","48","52"],"42","50 − 8 = 42 stamps."]
 ];
 baseProblems.forEach(p=>a.push(q("word","🧩",p[0],p[1],p[2],p[3])));
 for(let i=0;i<27;i++){
  let apples=18+i, pears=14+(i%12), total=apples+pears;
  a.push(q("word","🍎",`Minh has ${apples} red apples and ${pears} green apples. How many apples does Minh have altogether?`,[total, total-2, total+10, apples-pears],total,`${apples} + ${pears} = ${total} apples.`));
 }
 for(let i=0;i<26;i++){
  let total=65+i, sold=19+(i%15), left=total-sold;
  a.push(q("word","🎈",`A shop has ${total} balloons. It sells ${sold} balloons. How many balloons are left?`,[left, left+1, left-1, total+sold],left,`${total} − ${sold} = ${left} balloons.`));
 }

 // 10. challenge (60 câu không trùng lặp)
 let chalCount=0;
 for(let d1=1;d1<=4 && chalCount<30;d1++){
  for(let d2=d1+1;d2<=6 && chalCount<30;d2++){
   for(let d3=d2+1;d3<=8 && chalCount<30;d3++){
    let d4=d3+1;
    let ds=[d1,d2,d3,d4];
    let small=10*d1+d3+10*d2+d4;
    let opts=[small, small+9, small+18, small-9].map(String);
    a.push(q("challenge","🏆",`Use the digits ${ds.join(", ")} once to make two 2-digit numbers with the smallest total. What is the total?`,opts,small,`Put the two smallest digits (${d1} and ${d2}) in the tens places: ${d1}${d3} + ${d2}${d4} = ${small}.`));
    chalCount++;
   }
  }
 }
 for(let i=0;i<30;i++){
  let aVal=12+i, bVal=5+(i%9), sum=aVal+bVal;
  a.push(q("challenge","🧠",`If ⭐ + 🌙 = ${sum} and ⭐ = ${aVal}, what is 🌙 + 10?`,[bVal+10, bVal, sum+10, aVal+10],bVal+10,`🌙 = ${sum} − ${aVal} = ${bVal}, so 🌙 + 10 = ${bVal+10}.`));
 }

 return a;
}
const QUESTION_BANK=makeBank();

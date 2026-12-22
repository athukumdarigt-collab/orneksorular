const QUESTIONS = [
  {
    exam: "Vize Sınav Örneği 1",
    no: 1,
    question: `<p>f(x) = ln x ve g(x) = √(1+x<sup>2</sup>) fonksiyonları veriliyor.</p>
      <p>a) f(x) ve g(x) fonksiyonlarının tanım ve görüntü kümelerini bulunuz.</p>
      <p>b) g∘f(x) fonksiyonunun kuralını yazınız ve tanım kümesini belirleyiniz.</p>`,
    solution: `<p>a) f için tanım kümesi (0, ∞), görüntü kümesi ℝ.</p>
      <p>g için 1+x<sup>2</sup> ≥ 1 olduğundan tanım kümesi ℝ, görüntü kümesi [1, ∞).</p>
      <p>b) g(f(x)) = √(1+(ln x)<sup>2</sup>). Tanım kümesi (0, ∞).</p>`
  },
  {
    exam: "Vize Sınav Örneği 1",
    no: 2,
    question: `<p>Aşağıda verilen limitlerin varsa limitlerini bulunuz. (L'Hospital kuralı kullanmayınız.)</p>
      <p>a) lim (x→∞) (1/3<sup>x</sup> + 3<sup>1/x</sup>)</p>
      <p>b) lim (x→∞) cos(2x<sup>2</sup>)/x<sup>2</sup></p>
      <p>c) lim (x→0+) √(sin x)/sin(√x)</p>
      <p>d) lim (x→2+) √(x<sup>2</sup>−4)/(x−2)</p>`,
    solution: `<p>a) 1/3<sup>x</sup> → 0 ve 3<sup>1/x</sup> → 3<sup>0</sup> = 1. Limit 1.</p>
      <p>b) |cos(2x<sup>2</sup>)/x<sup>2</sup>| ≤ 1/x<sup>2</sup> → 0. Limit 0.</p>
      <p>c) √(sin x)/sin(√x) = √(sin x / x) · √x / sin(√x). x→0+ iken her iki çarpan 1’e gider. Limit 1.</p>
      <p>d) √(x<sup>2</sup>−4)/(x−2) = √(x+2)/√(x−2) → +∞. Sonlu limit yoktur.</p>`
  },
  {
    exam: "Vize Sınav Örneği 1",
    no: 3,
    question: `<div class="piece">f(x) = { (sin x)/(a·x) , x &lt; 0
a·x + b , x &gt; 0
2 , x = 0 }</div>
      <p>fonksiyonu her x reel sayı değeri için sürekli ise a ve b değerlerini bulunuz.</p>`,
    solution: `<p>x→0− iken limit 1/a, x→0+ iken limit b, f(0)=2.</p>
      <p>Süreklilik için 1/a = 2 ve b = 2. Böylece a = 1/2, b = 2.</p>`
  },
  {
    exam: "Vize Sınav Örneği 1",
    no: 4,
    question: `<p>Verilen f(x) = x<sup>3</sup> + x + 1 fonksiyonu için (f<sup>−1</sup>)'(11) sonucunu bulunuz.</p>`,
    solution: `<p>f(2) = 11 ve f'(x) = 3x<sup>2</sup> + 1, f'(2) = 13.</p>
      <p>(f<sup>−1</sup>)'(11) = 1/f'(2) = 1/13.</p>`
  },
  {
    exam: "Vize Sınav Örneği 1",
    no: 5,
    question: `<p>f(x) = (x<sup>3</sup>−2x<sup>2</sup>)/(x<sup>2</sup>−1) fonksiyonu veriliyor.</p>
      <p>a) Varsa düşey asimptotları bulunuz ve gerekli limitleri hesaplayınız.</p>
      <p>b) Varsa yatay asimptotları bulunuz ve gerekli limitleri hesaplayınız.</p>
      <p>c) Varsa eğik asimptotları bulunuz ve gerekli limitleri hesaplayınız.</p>`,
    solution: `<p>a) Payda x = ±1’de sıfır, pay bu noktalarda sıfır değil. Düşey asimptotlar x = −1 ve x = 1.</p>
      <p>x→1+: −∞, x→1−: +∞. x→−1+: +∞, x→−1−: −∞.</p>
      <p>b) Payın derecesi paydadan bir büyük olduğu için lim (x→±∞) f(x) = ±∞. Yatay asimptot yoktur.</p>
      <p>c) Bölme ile f(x) = x − 2 + (x−2)/(x<sup>2</sup>−1). Kalan terim 0’a gider, eğik asimptot y = x − 2’dir.</p>`
  },
  {
    exam: "Vize Sınav Örneği 1",
    no: 6,
    question: `<p>Aşağıdaki fonksiyonların türevlerini bulunuz. (Sadeleştirmenize gerek yoktur.)</p>
      <p>a) f(x) = (2 + x<sup>2</sup> + e<sup>x</sup>) · 5/(1+2x<sup>2</sup>)</p>
      <p>b) f(x) = (x<sup>2</sup>+1)<sup>ln x</sup></p>
      <p>c) f(x) = (sin x)/tan(x<sup>2</sup>+2)</p>`,
    solution: `<p>a) f'(x) = 5(2x+e<sup>x</sup>)/(1+2x<sup>2</sup>) − 20x(2+x<sup>2</sup>+e<sup>x</sup>)/(1+2x<sup>2</sup>)<sup>2</sup>.</p>
      <p>b) ln y = ln x · ln(x<sup>2</sup>+1). f'(x) = (x<sup>2</sup>+1)<sup>ln x</sup> [ln(x<sup>2</sup>+1)/x + 2x ln x /(x<sup>2</sup>+1)].</p>
      <p>c) f'(x) = [cos x · tan(x<sup>2</sup>+2) − sin x · sec<sup>2</sup>(x<sup>2</sup>+2) · 2x] / tan<sup>2</sup>(x<sup>2</sup>+2).</p>`
  },
  {
    exam: "Vize Sınav Örneği 1",
    no: 7,
    question: `<p>x<sup>2</sup> + xy − y<sup>2</sup> = 1 olarak veriliyor. Buna göre dy/dx nedir?</p>`,
    solution: `<p>2x + y + x y' − 2y y' = 0.</p>
      <p>y' = (2x + y)/(2y − x).</p>`
  },

  {
    exam: "Vize Sınav Örneği 2",
    no: 1,
    question: `<p>a) (2/|x−1|) ≥ 1 eşitsizliğini sağlayan x’lerin kümesini bulunuz.</p>
      <p>b) f(x) = ln(2 − √(x+1)) fonksiyonunun tanım kümesini belirleyiniz.</p>
      <p>c) f(x) = sin(x<sup>2</sup>), g(x) = √(arcsin x) ve 0 ≤ x ≤ 1 için</p>
      <p>(i) (f ∘ g)(x) = ?</p>
      <p>(ii) (g ∘ f)(√π) = ?</p>`,
    solution: `<p>a) x ≠ 1 ve |x−1| ≤ 2. Küme [−1, 1) ∪ (1, 3].</p>
      <p>b) x+1 ≥ 0 ve 2 − √(x+1) &gt; 0. Tanım kümesi [−1, 3).</p>
      <p>c) (i) sin(arcsin x) = x. (ii) f(√π) = sin π = 0, g(0) = 0.</p>`
  },
  {
    exam: "Vize Sınav Örneği 2",
    no: 2,
    question: `<div class="piece">f(x) = { −1 , x ≤ −1
|x| , −1 &lt; x &lt; 1
(x−1)<sup>2</sup> , 1 ≤ x }</div>
      <p>a) Grafiğini çiziniz.</p>
      <p>b) Varsa lim (x→−1) f(x) ve lim (x→0) f(x) limitlerini bulunuz.</p>
      <p>c) Sürekli olmadığı noktaları ve nedenini belirtiniz.</p>
      <p>d) Türevin var olmadığı noktaları ve nedenini belirtiniz.</p>`,
    solution: `<p>a) x ≤ −1 için yatay doğru y = −1; (−1, 1) arasında V biçimli |x|; x ≥ 1 için (1, 0) noktasından başlayan parabol.</p>
      <p>b) x→−1 iken sol limit −1, sağ limit 1. Limit yoktur. lim (x→0) f(x) = 0.</p>
      <p>c) x = −1’de limit yok. x = 1’de sol limit 1, f(1) = 0.</p>
      <p>d) x = −1 ve x = 1’de süreksiz olduğu için türev yok. x = 0’da |x| köşesi vardır, sol türev −1, sağ türev 1.</p>`
  },
  {
    exam: "Vize Sınav Örneği 2",
    no: 3,
    question: `<p>a) lim (x→0) (x<sup>2</sup> − x)/(√(x+1) − 1) = ?</p>
      <p>b) lim (x→∞) (arctan x − π/2)/cos(1/x) = ?</p>`,
    solution: `<p>a) Paydayı √(x+1)+1 ile genişletin: (x−1)(√(x+1)+1) → (−1)·2 = −2.</p>
      <p>b) Pay 0’a, payda cos 0 = 1’e gider. Limit 0.</p>`
  },
  {
    exam: "Vize Sınav Örneği 2",
    no: 4,
    question: `<p>a) f(x) = e<sup>ln((cos x)<sup>2</sup>)</sup> grafiğine x = π/4 noktasında teğet olan doğrunun denklemini bulunuz.</p>
      <p>b) cos(xy) + x = π/2 ise dy/dx’in (π/2, 1) noktasındaki değerini bulunuz.</p>
      <p>c) y = ln((x+1)/x) ise y'' = ?</p>`,
    solution: `<p>a) cos x ≠ 0 iken f(x) = cos<sup>2</sup> x. f(π/4) = 1/2, f'(x) = −sin(2x), f'(π/4) = −1.</p>
      <p>Teğet: y − 1/2 = −(x − π/4).</p>
      <p>b) −sin(xy)(y + x y') + 1 = 0. Noktada sin(π/2) = 1 olduğundan y' = 0.</p>
      <p>c) y' = −1/(x(x+1)), y'' = (2x+1)/(x<sup>2</sup>+x)<sup>2</sup>.</p>`
  },

  {
    exam: "Vize Sınav Örneği 3",
    no: 1,
    question: `<p>Aşağıdaki fonksiyonların tanım kümelerini bulunuz.</p>
      <p>a) f(x) = √(2 + x<sup>1/3</sup>)</p>
      <p>b) g(x) = √((1 − x)/(x + 2))</p>`,
    solution: `<p>a) 2 + x<sup>1/3</sup> ≥ 0 ⇒ x ≥ −8. Tanım kümesi [−8, ∞).</p>
      <p>b) (1−x)/(x+2) ≥ 0 ve x ≠ −2. Tanım kümesi (−2, 1].</p>`
  },
  {
    exam: "Vize Sınav Örneği 3",
    no: 2,
    question: `<p>Aşağıdaki fonksiyonların tersini bulunuz.</p>
      <p>a) f(x) = 2<sup>x−1</sup> + 1</p>
      <p>b) f(x) = x<sup>2</sup> − 6x + 9, x ≥ 5</p>`,
    solution: `<p>a) f<sup>−1</sup>(x) = log<sub>2</sub>(x−1) + 1, x &gt; 1.</p>
      <p>b) f(x) = (x−3)<sup>2</sup> ve x ≥ 5 için görüntü [4, ∞). f<sup>−1</sup>(x) = 3 + √x, x ≥ 4.</p>`
  },
  {
    exam: "Vize Sınav Örneği 3",
    no: 3,
    question: `<p>Ara Değer Teoremini kullanarak x + sin x = 4 denkleminin [π, 2π] aralığında en az bir kökü olduğunu ispatlayınız.</p>`,
    solution: `<p>g(x) = x + sin x − 4 sürekli. g(π) = π − 4 &lt; 0, g(2π) = 2π − 4 &gt; 0.</p>
      <p>Ara Değer Teoremi gereği (π, 2π) içinde g(c) = 0 olan bir c vardır.</p>`
  },
  {
    exam: "Vize Sınav Örneği 3",
    no: 4,
    question: `<div class="piece">f(x) = { 1 − 2x , x ≤ −1
(c·x − x<sup>2</sup>)/2 , x &gt; −1 }</div>
      <p>fonksiyonu c’nin hangi değeri için x = −1 noktasında süreklidir?</p>`,
    solution: `<p>f(−1) = 3. Sağ limit (−c − 1)/2. Eşitlik için c = −7.</p>`
  },
  {
    exam: "Vize Sınav Örneği 3",
    no: 5,
    question: `<p>Aşağıdaki limitlerin varsa sonuçlarını bulunuz. (L'Hospital Kuralını kullanmayınız.)</p>
      <p>a) lim (x→2) (x<sup>2</sup> + 2x − 8)/(x<sup>3</sup> − x<sup>2</sup> − 2x)</p>
      <p>b) lim (x→0) tan(2x)/x</p>
      <p>c) lim (x→4) (4 − x)/(5 − √(x<sup>2</sup> + 9))</p>
      <p>d) lim (x→∞) sin(πx/(1+3x))</p>`,
    solution: `<p>a) (x+4)(x−2) / [x(x−2)(x+1)] → 6/6 = 1.</p>
      <p>b) 2 · tan(2x)/(2x) → 2.</p>
      <p>c) Eşlenikle çarpınca (5+√(x<sup>2</sup>+9))/(x+4) → 10/8 = 5/4.</p>
      <p>d) sin(π/3) = √3/2.</p>`
  },
  {
    exam: "Vize Sınav Örneği 3",
    no: 6,
    question: `<p>f(x) = 1/x<sup>2</sup> fonksiyonunun x = 1 noktasındaki türevini türevin limit tanımını kullanarak bulunuz.</p>`,
    solution: `<p>f'(1) = lim (h→0) [1/(1+h)<sup>2</sup> − 1]/h = lim (h→0) (−2−h)/(1+h)<sup>2</sup> = −2.</p>`
  },
  {
    exam: "Vize Sınav Örneği 3",
    no: 7,
    question: `<p>Aşağıdaki fonksiyonların türevlerini bulunuz.</p>
      <p>a) f(x) = [1 + (x<sup>2</sup> + 3)<sup>4</sup>]<sup>6</sup></p>
      <p>b) f(x) = cos(x)/(1 − (sin x)<sup>2</sup>)</p>`,
    solution: `<p>a) f'(x) = 48x (x<sup>2</sup>+3)<sup>3</sup> [1+(x<sup>2</sup>+3)<sup>4</sup>]<sup>5</sup>.</p>
      <p>b) cos x ≠ 0 iken f(x) = sec x, f'(x) = sec x tan x.</p>`
  },
  {
    exam: "Vize Sınav Örneği 3",
    no: 8,
    question: `<p>y<sup>2</sup> − 2x − 4·x·y − 1 = 0 eğrisine (−2, 1) noktasında çizilen teğetin denklemini bulunuz. (dy/dx = −F<sub>x</sub>/F<sub>y</sub> kuralını kullanmayınız.)</p>`,
    solution: `<p>(−2, 1) noktasını denklemde yerine koyunca 1<sup>2</sup> − 2(−2) − 4(−2)(1) − 1 = 12 ≠ 0 çıkar.</p>
      <p>Nokta eğrinin üzerinde değildir. Bu yüzden bu noktada eğriye çizilen bir teğet doğru yoktur.</p>
      <p>Kapalı türev y' = (1+2y)/(y−2x) verir. Noktayı bu formüle yazmak 3/5 eğimini üretir; nokta eğri üzerinde olmadığı için bu hesap teğet denklemi vermez.</p>`
  },

  {
    exam: "Vize Sınav Örneği 4",
    no: 1,
    question: `<p>lim (x→4) sin(x<sup>2</sup> − 4x)/(√x − 2) limitinin sonucunu bulunuz. (L'Hospital Kuralını kullanmayınız.)</p>`,
    solution: `<p>Paydayı √x+2 ile genişletin. İfade [sin(x(x−4))/(x(x−4))] · x · (√x+2) olur.</p>
      <p>Limit 1 · 4 · 4 = 16.</p>`
  },
  {
    exam: "Vize Sınav Örneği 4",
    no: 2,
    question: `<p>f(x) = arctan(5x) + x<sup>3</sup> + 2x + 3 fonksiyonunun tersinin alınabilir olduğunu gösteriniz ve (f<sup>−1</sup>)'(3) sonucunu bulunuz.</p>`,
    solution: `<p>f'(x) = 5/(1+25x<sup>2</sup>) + 3x<sup>2</sup> + 2 &gt; 0, yani f kesin artan ve birebirdir.</p>
      <p>f(0) = 3, f'(0) = 7. (f<sup>−1</sup>)'(3) = 1/7.</p>`
  },
  {
    exam: "Vize Sınav Örneği 4",
    no: 3,
    question: `<p>f(x) = arctan(sin((3π/2)·x)) için f'(x) ifadesini bulunuz.</p>`,
    solution: `<p>f'(x) = [cos((3π/2)x) · (3π/2)] / [1 + sin<sup>2</sup>((3π/2)x)].</p>`
  },
  {
    exam: "Vize Sınav Örneği 4",
    no: 4,
    question: `<p>f(x) = (−√2 · sin x)/(√3 · x<sup>2</sup> − √5 · sin x) için f'(x) ifadesini bulunuz.</p>`,
    solution: `<p>Bölüm kuralı ve sadeleştirme ile</p>
      <p>f'(x) = √6 · x · (2 sin x − x cos x) / (√3 x<sup>2</sup> − √5 sin x)<sup>2</sup>.</p>`
  },
  {
    exam: "Vize Sınav Örneği 4",
    no: 5,
    question: `<p>f(x) = −11·(x − 6)<sup>2/3</sup> fonksiyonunun artan ve azalan olduğu aralıkları bulunuz.</p>`,
    solution: `<p>f'(x) = −(22/3) / (x−6)<sup>1/3</sup>, x ≠ 6.</p>
      <p>x &lt; 6 iken f' &gt; 0, x &gt; 6 iken f' &lt; 0. Artan (−∞, 6], azalan [6, ∞).</p>`
  },
  {
    exam: "Vize Sınav Örneği 4",
    no: 6,
    question: `<p>I = [−1/2, 1/2] aralığında tanımlı f(x) = 2·arcsin x fonksiyonu veriliyor.</p>
      <p>c, I aralığında olacak biçimde Ortalama Değer Teoremini sağlayan bütün c değerlerini bulunuz.</p>`,
    solution: `<p>f(1/2) − f(−1/2) = 2π/3 ve aralık uzunluğu 1. f'(c) = 2π/3.</p>
      <p>2/√(1−c<sup>2</sup>) = 2π/3 ⇒ c = ±√(1 − 9/π<sup>2</sup>). İkisi de (−1/2, 1/2) içindedir.</p>`
  },
  {
    exam: "Vize Sınav Örneği 4",
    no: 7,
    question: `<p>4·sin x + 4·cos y − 4·sin x·cos y + 2x = 14π eğrisine (7π, 3π/2) noktasında çizilen teğetin denklemini bulunuz. (y' = −F<sub>x</sub>/F<sub>y</sub> kuralını kullanmayınız.)</p>`,
    solution: `<p>Kapalı türev alınıp nokta yazılınca 4y' = 2, yani y' = 1/2.</p>
      <p>Teğet: y − 3π/2 = (1/2)(x − 7π).</p>`
  },
  {
    exam: "Vize Sınav Örneği 4",
    no: 8,
    question: `<p>f(x) = (x<sup>2</sup> − x)<sup>2/3</sup> fonksiyonunun [−1, (1+√33)/2] aralığında mutlak maksimum ve minimum değerlerini bulunuz.</p>
      <p>(Yardımcı bilgi: (1+√33)/2 &gt; 1)</p>`,
    solution: `<p>f ≥ 0. Kritik adaylar: uçlar, x = 0, x = 1/2, x = 1.</p>
      <p>f(−1) = 2<sup>2/3</sup>, f(0) = 0, f(1/2) = 2<sup>−4/3</sup>, f(1) = 0, sağ uçta f = 4.</p>
      <p>Mutlak maksimum 4, mutlak minimum 0.</p>`
  },
  {
    exam: "Vize Sınav Örneği 4",
    no: 9,
    question: `<p>lim (x→0) [((1 − 3x − e<sup>−3x</sup>)/x<sup>2</sup>) · (ln(x<sup>2</sup> + e<sup>5</sup>)/arcsin(2x + 1))] limitinin sonucunu bulunuz.</p>`,
    solution: `<p>arcsin(2x+1) yalnızca x ≤ 0 için tanımlıdır; limit x→0− olarak alınır.</p>
      <p>İkinci çarpan 5/(π/2) = 10/π değerine gider.</p>
      <p>e<sup>−3x</sup> açılımıyla birinci çarpan −9/2 değerine gider. Sonuç −45/π.</p>`
  },

  {
    exam: "Vize Sınav Örneği 5",
    no: 1,
    question: `<p>f(x) = −|x + 2| + 1 fonksiyonunun grafiğini kaydırma ve yansıtma tekniklerini kullanarak çiziniz.</p>`,
    solution: `<p>|x| grafiği x eksenine göre yansıtılır, 2 birim sola ve 1 birim yukarı kaydırılır.</p>
      <p>Tepe noktası (−2, 1) olan, aşağı açılan V grafiğidir.</p>`
  },
  {
    exam: "Vize Sınav Örneği 5",
    no: 2,
    question: `<p>Aşağıdaki limitleri hesaplayınız. (L'Hospital Kuralını kullanmayınız.)</p>
      <p>a) lim (x→0−) sin(|x|)/x</p>
      <p>b) lim (x→1) (x − 1)/(√(x+3) − 2)</p>
      <p>c) lim (x→0) (1 − cos x)/sin(2x)</p>`,
    solution: `<p>a) x &lt; 0 iken sin(−x)/x = −sin x / x → −1.</p>
      <p>b) Eşlenikle √(x+3)+2 → 4.</p>
      <p>c) sin(2x) = 2 sin x cos x ve 1−cos x eşleniğiyle limit 0.</p>`
  },
  {
    exam: "Vize Sınav Örneği 5",
    no: 3,
    question: `<p>Aşağıdaki fonksiyonların tanım kümelerini bulunuz:</p>
      <p>a) f(x) = √(x<sup>2</sup> − x − 6)/(x − 5)</p>
      <p>b) f(x) = (3 + √x)<sup>1/3</sup></p>`,
    solution: `<p>a) (x−3)(x+2) ≥ 0 ve x ≠ 5. Tanım kümesi (−∞, −2] ∪ [3, 5) ∪ (5, ∞).</p>
      <p>b) Küpkök her yerde tanımlı, √x için x ≥ 0. Tanım kümesi [0, ∞).</p>`
  },
  {
    exam: "Vize Sınav Örneği 5",
    no: 4,
    question: `<p>Aşağıdakileri hesaplayınız:</p>
      <p>a) tan(cos<sup>−1</sup>(3/5))</p>
      <p>b) sin<sup>−1</sup>(sin(3π/4))</p>`,
    solution: `<p>a) cos θ = 3/5 ve θ ∈ [0, π] ise sin θ = 4/5, tan θ = 4/3.</p>
      <p>b) arcsin’in görüntüsü [−π/2, π/2] olduğundan sonuç π/4.</p>`
  },
  {
    exam: "Vize Sınav Örneği 5",
    no: 5,
    question: `<p>f(x) = 5·(1 − e<sup>−2x</sup>)/3 fonksiyonunun tersini bulunuz.</p>`,
    solution: `<p>f<sup>−1</sup>(x) = (1/2) ln(5/(5−3x)), x &lt; 5/3.</p>`
  },
  {
    exam: "Vize Sınav Örneği 5",
    no: 6,
    question: `<p>f(x) = (x<sup>3</sup> − 8)/(x<sup>2</sup> − 4) fonksiyonunu her x değerinde sürekli kılacak biçimde f(2) değerini tanımlayınız.</p>`,
    solution: `<p>x ≠ ±2 iken ifade (x<sup>2</sup>+2x+4)/(x+2) olur. x→2 limiti 3’tür. Deliği kapatan değer f(2) = 3’tür.</p>
      <p>x = −2’de pay −16, payda 0’dır. Bu noktadaki süreksizlik f(2) seçimiyle kalkmaz; fonksiyon her reel x’te sürekli yapılamaz.</p>`
  },
  {
    exam: "Vize Sınav Örneği 5",
    no: 7,
    question: `<p>1000x<sup>4</sup> + 10x = 1 denkleminin en az bir çözümü olduğunu gösteriniz.</p>`,
    solution: `<p>h(x) = 1000x<sup>4</sup> + 10x − 1 sürekli. h(0) = −1 &lt; 0, h(1) &gt; 0.</p>
      <p>Ara Değer Teoremi ile (0, 1) içinde kök vardır.</p>`
  },
  {
    exam: "Vize Sınav Örneği 5",
    no: 8,
    question: `<div class="piece">f(x) = { (2x − 4)/(x<sup>2</sup> − 4) , x &lt; 2
b , x = 2
√(a·x<sup>3</sup> − 3/4) , x &gt; 2 }</div>
      <p>a ve b sabittir.</p>
      <p>a) lim (x→2) f(x) var olsun diye a değerini bulunuz.</p>
      <p>b) f, x = 2’de sürekli olsun diye b değerini bulunuz.</p>`,
    solution: `<p>a) Sol limit 1/2. Sağ limit √(8a − 3/4). Eşitlik için a = 1/8.</p>
      <p>b) Limit 1/2 olduğundan b = 1/2. Süreklilik için a = 1/8 de gerekir.</p>`
  },

  {
    exam: "Vize Sınav Örneği 6",
    no: 1,
    question: `<p>a) x ≥ 1 için f(x) = x<sup>2</sup> − 2x veriliyor. (f ∘ g)(x) = x olacak biçimde bir g(x) bulunuz. g’nin tanım ve görüntü kümelerini bulunuz.</p>
      <p>b) h(x) = −e<sup>−√x</sup> − 1 fonksiyonunun tanım ve görüntü kümelerini bulunuz.</p>`,
    solution: `<p>a) [1, ∞) üzerinde f birebir ve görüntüsü [−1, ∞). g(x) = 1 + √(x+1).</p>
      <p>g’nin tanım kümesi [−1, ∞), görüntü kümesi [1, ∞).</p>
      <p>b) Tanım kümesi [0, ∞). √x ∈ [0, ∞) olduğundan görüntü kümesi [−2, −1).</p>`
  },
  {
    exam: "Vize Sınav Örneği 6",
    no: 2,
    question: `<p>Aşağıdaki limitleri hesaplayınız. L'Hospital Kuralı kullanılmayacak.</p>
      <p>a) lim (x→∞) (−3x<sup>2</sup> + sin x)/(2x<sup>2</sup> + 1 − 3e<sup>−x</sup>)</p>
      <p>b) lim (x→0) sin(x<sup>2</sup>) cos<sup>2</sup>(1/x)</p>
      <p>c) lim (x→1) √(2x)·(x−1)/|x−1|</p>`,
    solution: `<p>a) Pay ve paydayı x<sup>2</sup> ile bölün. Limit −3/2.</p>
      <p>b) 0 ≤ |sin(x<sup>2</sup>) cos<sup>2</sup>(1/x)| ≤ |sin(x<sup>2</sup>)| → 0. Limit 0.</p>
      <p>c) Sağ limit √2, sol limit −√2. Limit yoktur.</p>`
  },
  {
    exam: "Vize Sınav Örneği 6",
    no: 3,
    question: `<div class="piece">f(x) = { (sin(3x))<sup>2</sup>/x<sup>2</sup> , x ≠ 0
c , x = 0 }</div>
      <p>f her x değerinde sürekli olsun diye c ne olmalıdır?</p>`,
    solution: `<p>lim (x→0) (sin(3x))<sup>2</sup>/x<sup>2</sup> = 9. Süreklilik için c = 9.</p>`
  },
  {
    exam: "Vize Sınav Örneği 6",
    no: 4,
    question: `<p>e<sup>xy + sin y</sup> = (1 + sin x)<sup>x<sup>2</sup></sup> eğrisine (0, 0) noktasında çizilen normal doğrunun denklemini bulunuz.</p>`,
    solution: `<p>Logaritma alınıp türevlenince (0, 0) noktasında y' = 0 çıkar.</p>
      <p>Teğet yataydır, normal doğru x = 0’dır.</p>`
  },
  {
    exam: "Vize Sınav Örneği 6",
    no: 5,
    question: `<p>f(1) = 1, f'(1) = −3, g(1) = −1, g'(1) = −3. x = 1’deki türevleri bulunuz.</p>
      <p>a) y(x) = (x<sup>11</sup> + f(x))<sup>−2</sup></p>
      <p>b) y(x) = f(2x + g(x))</p>`,
    solution: `<p>a) y'(1) = −2(1+1)<sup>−3</sup>(11−3) = −2.</p>
      <p>b) y'(1) = f'(1) · (2 + g'(1)) = (−3)·(−1) = 3.</p>`
  },
  {
    exam: "Vize Sınav Örneği 6",
    no: 6,
    question: `<p>f(x) = tan<sup>−1</sup> x fonksiyonunun a = 1 noktasındaki lineerizasyonunu kullanarak tan<sup>−1</sup>(1.02) değerini yaklaşık bulunuz.</p>`,
    solution: `<p>L(x) = π/4 + (1/2)(x − 1). L(1.02) = π/4 + 0.01.</p>`
  },
  {
    exam: "Vize Sınav Örneği 6",
    no: 7,
    question: `<p>10 sin<sup>2</sup> x = 10 − x denkleminin en az bir çözümü olduğunu gösteriniz.</p>`,
    solution: `<p>h(x) = 10 sin<sup>2</sup> x − 10 + x sürekli. h(0) = −10 &lt; 0.</p>
      <p>sin 10 ≠ 0 olduğundan h(10) = 10 sin<sup>2</sup>(10) &gt; 0. Aralıkta kök vardır.</p>`
  },
  {
    exam: "Vize Sınav Örneği 6",
    no: 8,
    question: `<p>f(x) = ln(√(x<sup>2</sup> + 2)) fonksiyonunun [−1, 4] aralığındaki mutlak maksimum ve minimum değerlerini bulunuz.</p>`,
    solution: `<p>f(x) = (1/2) ln(x<sup>2</sup>+2), f'(x) = x/(x<sup>2</sup>+2). Kritik nokta x = 0.</p>
      <p>f(−1) = (1/2) ln 3, f(0) = (1/2) ln 2, f(4) = (1/2) ln 18.</p>
      <p>Mutlak maksimum (1/2) ln 18, mutlak minimum (1/2) ln 2.</p>`
  },

  {
    exam: "Vize Sınav Örneği 7",
    no: 1,
    question: `<div class="piece">f(x) = { 1/x , x ≤ −1
x + 1 , x &gt; −1 }
g(x) = cos x</div>
      <p>a) f’nin tanım ve görüntü kümelerini belirtiniz.</p>
      <p>b) f’nin grafiğini çiziniz.</p>
      <p>c) f(−1), f(0) ve (f ∘ g)(0) değerlerini bulunuz.</p>`,
    solution: `<p>a) Tanım kümesi ℝ. Görüntü kümesi [−1, 0) ∪ (0, ∞).</p>
      <p>b) x ≤ −1 için 1/x eğrisi (−1, −1) noktasında biter; x &gt; −1 için eğimi 1 olan doğru, y = 0’ın hemen üstünden başlar.</p>
      <p>c) f(−1) = −1, f(0) = 1, f(g(0)) = f(1) = 2.</p>`
  },
  {
    exam: "Vize Sınav Örneği 7",
    no: 2,
    question: `<p>Limit varsa bulunuz. Yoksa nedenini açıklayınız.</p>
      <p>a) lim (x→∞) (x+1)/x</p>
      <p>b) lim (x→1) (x−1)/(x<sup>2</sup>−1)</p>
      <p>c) lim (x→2) 3<sup>1/(x−2)</sup></p>
      <p>d) lim (x→−1) (4x<sup>2</sup> + 7x)/(x<sup>3</sup> + 1)</p>`,
    solution: `<p>a) 1 + 1/x → 1.</p>
      <p>b) x ≠ 1 iken 1/(x+1) → 1/2.</p>
      <p>c) Sağdan üs +∞, ifade +∞’a gider. Soldan üs −∞, ifade 0’a gider. Limit yoktur.</p>
      <p>d) Pay −3’e, payda 0’a gider. x→−1+ iken −∞, x→−1− iken +∞. Limit yoktur.</p>`
  },
  {
    exam: "Vize Sınav Örneği 7",
    no: 3,
    question: `<div class="piece">f(x) = { x·sin(1/x) , x &gt; 0
x , x ≤ 0 }</div>
      <p>a) f, x = 0’da sürekli midir?</p>
      <p>b) Türev tanımıyla x = 0’da türevlenebilirliği inceleyiniz.</p>`,
    solution: `<p>a) İki yan limit de 0 ve f(0) = 0. Süreklidir.</p>
      <p>b) h &lt; 0 iken fark oranı 1’dir. h &gt; 0 iken oran sin(1/h) olur ve limiti yoktur. Türevlenebilir değildir.</p>`
  },
  {
    exam: "Vize Sınav Örneği 7",
    no: 4,
    question: `<p>Şu koşulları sağlayan bir fonksiyon örneğinin grafiğini çiziniz:</p>
      <p>lim (x→−∞) f(x) = −∞, lim (x→0) f(x) = 0, f(0) = 1,</p>
      <p>lim (x→2−) f(x) = ∞, lim (x→2+) f(x) = 2, lim (x→∞) f(x) = 2.</p>`,
    solution: `<p>Bir örnek: x &lt; 0 için f(x) = x; f(0) = 1; 0 &lt; x &lt; 2 için f(x) = x/(2−x); x &gt; 2 için f(x) = 2.</p>
      <p>x→0− ve x→0+ iken f(x)→0, ama f(0) = 1. x = 2’ye soldan x/(2−x)→+∞, sağdan f(x) = 2. x→−∞ iken f(x)→−∞, x→∞ iken f(x)→2.</p>`
  },
  {
    exam: "Vize Sınav Örneği 7",
    no: 5,
    question: `<p>Bir f(x) fonksiyonunun a noktasında türevlenebilir olması ne demektir? Tanımı limitle yazınız.</p>`,
    solution: `<p>f'(a) = lim (h→0) [f(a+h) − f(a)] / h limiti sonlu bir sayı olarak varsa f, a noktasında türevlenebilirdir.</p>`
  },

  {
    exam: "Vize Sınav Örneği 8",
    no: 1,
    question: `<p>Aşağıdaki limitleri hesaplayınız. (L'Hospital Kuralını kullanmayınız.)</p>
      <p>a) lim (x→1) (2x<sup>3</sup> − 3x<sup>2</sup> + 1)/(x<sup>3</sup> − 3x + 2)</p>
      <p>b) lim (x→0−) √(cos x − cos 2x)/x</p>`,
    solution: `<p>a) Pay (x−1)<sup>2</sup>(2x+1), payda (x−1)<sup>2</sup>(x+2). Limit 3/3 = 1.</p>
      <p>b) cos x − cos 2x = 2 sin(3x/2) sin(x/2). x→0− iken limit −√(3/2).</p>`
  },
  {
    exam: "Vize Sınav Örneği 8",
    no: 2,
    question: `<p>f(x) = sin(π x<sup>3</sup>)/(x<sup>2</sup> + 1) fonksiyonunu ele alınız.</p>
      <p>a) x = 1 noktasındaki teğetin denklemini bulunuz.</p>
      <p>b) f(x) = 3/5 denkleminin en az iki çözümü olduğunu gösteriniz.</p>`,
    solution: `<p>a) f(1) = 0, f'(1) = −3π/2. Teğet: y = (−3π/2)(x − 1).</p>
      <p>b) f(0) = 0, f(1) = 0. x<sup>3</sup> = 1/2 iken f(x) = 1/(x<sup>2</sup>+1) &gt; 3/5.</p>
      <p>Sürekli f, (0, 1) aralığında 3/5 değerini en az iki kez alır.</p>`
  },
  {
    exam: "Vize Sınav Örneği 8",
    no: 3,
    question: `<p>y, x y<sup>2</sup> + sin(π y) = x<sup>3</sup> denklemini sağlayan türevlenebilir bir fonksiyon ise (d<sup>2</sup>y/dx<sup>2</sup>)|<sub>(x,y)=(0,1)</sub> değerini bulunuz.</p>`,
    solution: `<p>İlk türev: y<sup>2</sup> + 2xy y' + π cos(π y) y' = 3x<sup>2</sup>. Noktada y' = 1/π.</p>
      <p>İkinci türev noktada 4/π − π y'' = 0 verir. y'' = 4/π<sup>2</sup>.</p>`
  },
  {
    exam: "Vize Sınav Örneği 8",
    no: 4,
    question: `<p>Bir silindirde yarıçap 3 cm/s azalmakta, yükseklik 15 cm/s artmakta, hacim 2π cm<sup>3</sup>/s artmakta, yüzey alanı 7π cm<sup>2</sup>/s artmaktadır. Bu andaki yarıçapı bulunuz.</p>`,
    solution: `<p>Yüzey alanı kapalı silindir kabul edilir: S = 2πr<sup>2</sup> + 2πrh.</p>
      <p>Hacim ve alan türevlerinden h = 3r − 7/6 ve 3r<sup>2</sup> − 7r + 2 = 0 çıkar.</p>
      <p>Yükseklik pozitif kalan kök r = 2 cm’dir.</p>`
  },

  {
    exam: "Final Sınav Örneği 1",
    no: 1,
    question: `<p>y = x<sup>e<sup>x</sup></sup> olmak üzere dy/dx nedir? (x &gt; 0)</p>`,
    solution: `<p>ln y = e<sup>x</sup> ln x. y' = x<sup>e<sup>x</sup></sup> · e<sup>x</sup> (ln x + 1/x).</p>`
  },
  {
    exam: "Final Sınav Örneği 1",
    no: 2,
    question: `<p>lim (x→1) (1/ln x) · ∫<sub>1</sub><sup>x</sup> e<sup>sin(π t/2)</sup> dt limitinin değerini bulunuz.</p>`,
    solution: `<p>0/0 belirsizliği. L'Hospital ve analiz teoremi ile limit</p>
      <p>x · e<sup>sin(π x/2)</sup> → e olur.</p>`
  },
  {
    exam: "Final Sınav Örneği 1",
    no: 3,
    question: `<p>y = (e<sup>x</sup> + e<sup>−x</sup>)/2 eğrisinin x = 0 ile x = 1 arasında kalan yay uzunluğunu bulunuz.</p>`,
    solution: `<p>y' = (e<sup>x</sup> − e<sup>−x</sup>)/2 ve 1+(y')<sup>2</sup> = y<sup>2</sup>. Yay uzunluğu ∫<sub>0</sub><sup>1</sup> y dx = (e − 1/e)/2.</p>`
  },
  {
    exam: "Final Sınav Örneği 1",
    no: 4,
    question: `<p>Aşağıdaki integrallerin sonuçlarını bulunuz.</p>
      <p>a) ∫ (5x<sup>3</sup> − 3x<sup>2</sup> + 7x − 3)/((x<sup>2</sup> + 1)<sup>2</sup>) dx</p>
      <p>b) ∫ ((1 − x<sup>2</sup>)<sup>3/2</sup>)/x<sup>6</sup> dx</p>
      <p>c) ∫ e<sup>2x</sup>/(e<sup>x</sup> + 3) dx</p>`,
    solution: `<p>a) (5x−3)/(x<sup>2</sup>+1) + 2x/(x<sup>2</sup>+1)<sup>2</sup> ayrışımıyla</p>
      <p>(5/2) ln(x<sup>2</sup>+1) − 3 arctan x − 1/(x<sup>2</sup>+1) + C.</p>
      <p>b) x = 1/u dönüşümüyle, x &gt; 0 için −(1−x<sup>2</sup>)<sup>5/2</sup>/(5x<sup>5</sup>) + C.</p>
      <p>c) u = e<sup>x</sup> ile e<sup>x</sup> − 3 ln(e<sup>x</sup> + 3) + C.</p>`
  },
  {
    exam: "Final Sınav Örneği 1",
    no: 5,
    question: `<p>x = y<sup>2</sup> eğrisi, y = −x + 2 doğrusu ve x ekseni arasında 1. bölgede kalan alanı</p>
      <p>a) x eksenine göre veren integrali yazınız.</p>
      <p>b) y eksenine göre veren integrali yazınız.</p>
      <p>c) Alanı hesaplayınız.</p>`,
    solution: `<p>Kesişim noktası (1, 1), doğru x eksenini (2, 0)’da keser.</p>
      <p>a) ∫<sub>0</sub><sup>1</sup> √x dx + ∫<sub>1</sub><sup>2</sup> (2−x) dx.</p>
      <p>b) ∫<sub>0</sub><sup>1</sup> (2 − y − y<sup>2</sup>) dy.</p>
      <p>c) Alan 7/6.</p>`
  },
  {
    exam: "Final Sınav Örneği 1",
    no: 6,
    question: `<p>Aynı bölgenin</p>
      <p>a) x ekseni etrafında,</p>
      <p>b) y ekseni etrafında</p>
      <p>döndürülmesiyle oluşan hacimleri bulunuz.</p>`,
    solution: `<p>a) π∫<sub>0</sub><sup>1</sup> x dx + π∫<sub>1</sub><sup>2</sup> (2−x)<sup>2</sup> dx = 5π/6.</p>
      <p>b) y boyunca disk yöntemi: π∫<sub>0</sub><sup>1</sup> [(2−y)<sup>2</sup> − y<sup>4</sup>] dy = 32π/15.</p>`
  },

  {
    exam: "Final Sınav Örneği 2",
    no: 1,
    question: `<p>x<sup>2</sup> + 4y<sup>2</sup> = 4 elipsinin (1, 0) noktasına en yakın nokta veya noktalarını bulunuz.</p>`,
    solution: `<p>Uzaklık karesi D(x) = (x−1)<sup>2</sup> + 1 − x<sup>2</sup>/4. D'(x) = 0 ⇒ x = 4/3.</p>
      <p>y<sup>2</sup> = 5/9. En yakın noktalar (4/3, √5/3) ve (4/3, −√5/3).</p>`
  },
  {
    exam: "Final Sınav Örneği 2",
    no: 2,
    question: `<p>f(x) = x<sup>2</sup>/(x<sup>2</sup> − 9) grafiğini çiziniz: tanım kümesi, kesimler, asimptotlar, artan-azalanlık, konvekslik ve grafik.</p>`,
    solution: `<p>Tanım kümesi x ≠ ±3. Tek kesim noktası (0, 0).</p>
      <p>Düşey asimptotlar x = ±3, yatay asimptot y = 1.</p>
      <p>f'(x) = −18x/(x<sup>2</sup>−9)<sup>2</sup>. (−∞, −3) ve (−3, 0] üzerinde artan, [0, 3) ve (3, ∞) üzerinde azalan. Yerel maksimum (0, 0).</p>
      <p>f''(x) = 54(x<sup>2</sup>+3)/(x<sup>2</sup>−9)<sup>3</sup>. |x| &gt; 3 iken konveks, |x| &lt; 3 iken konkav. Büküm noktası yoktur.</p>`
  },
  {
    exam: "Final Sınav Örneği 2",
    no: 3,
    question: `<p>f, [2, 5] üzerinde sürekli ve (2, 5) üzerinde 1 ≤ f'(x) ≤ 4 ise 3 ≤ f(5) − f(2) ≤ 12 olduğunu ispatlayınız.</p>`,
    solution: `<p>Ortalama Değer Teoremi ile f(5) − f(2) = 3 f'(c), c ∈ (2, 5).</p>
      <p>1 ≤ f'(c) ≤ 4 olduğundan 3 ≤ f(5) − f(2) ≤ 12.</p>`
  },
  {
    exam: "Final Sınav Örneği 2",
    no: 4,
    question: `<p>Aşağıdaki integrallerin sonuçlarını bulunuz.</p>
      <p>a) ∫ x·sin(x<sup>2</sup>)·cos(x<sup>2</sup>) dx</p>
      <p>b) ∫ √(sin x / (cos x)<sup>5</sup>) dx</p>`,
    solution: `<p>a) u = x<sup>2</sup> ile (1/4) sin<sup>2</sup>(x<sup>2</sup>) + C.</p>
      <p>b) İfade √(tan x) · sec<sup>2</sup> x biçimine gelir. Sonuç (2/3) (tan x)<sup>3/2</sup> + C, tanım aralığında.</p>`
  },

  {
    exam: "Final Sınav Örneği 3",
    no: 1,
    question: `<p>Aşağıdaki genelleştirilmiş integrallerin sonuçlarını bulunuz ve yakınsaklık durumunu belirtiniz.</p>
      <p>a) ∫<sub>−∞</sub><sup>−1</sup> (e<sup>1/x</sup> / x<sup>2</sup>) dx</p>
      <p>b) ∫<sub>0</sub><sup>4</sup> x/(x<sup>2</sup> − 9) dx</p>
      <p>c) ∫<sub>−∞</sub><sup>∞</sup> 6x<sup>3</sup>/(x<sup>4</sup> + 1)<sup>2</sup> dx</p>`,
    solution: `<p>a) u = 1/x ile sonuç 1 − 1/e. Yakınsak.</p>
      <p>b) x = 3 noktası aralığın içindedir ve ∫ x/(x<sup>2</sup>−9) dx = (1/2) ln|x<sup>2</sup>−9| burada ıraksar. İntegral ıraksaktır.</p>
      <p>c) Ters türev −3/(2(x<sup>4</sup>+1)). Uç limitleri 0’dır. Yakınsak ve sonuç 0.</p>`
  },
  {
    exam: "Final Sınav Örneği 3",
    no: 2,
    question: `<p>L'Hospital Kuralını kullanarak bulunuz.</p>
      <p>a) lim (x→0+) (e<sup>x</sup> + x)<sup>1/x</sup></p>
      <p>b) lim (x→0) (∫<sub>0</sub><sup>sin 2x</sup> cos(5t) dt) / sin x</p>`,
    solution: `<p>a) ln y = ln(e<sup>x</sup>+x)/x → 2. Limit e<sup>2</sup>.</p>
      <p>b) L'Hospital ve analiz teoremi: 2 cos(5 sin 2x) cos(2x) / cos x → 2.</p>`
  },
  {
    exam: "Final Sınav Örneği 3",
    no: 3,
    question: `<p>İki gemi aynı noktadan, aralarında 60° açı olacak biçimde 30 km/sa ve 20 km/sa hızlarla ayrılıyor. 2 saat sonra aralarındaki uzaklığın değişim hızını bulunuz.</p>`,
    solution: `<p>t saat sonra s<sup>2</sup> = (30t)<sup>2</sup> + (20t)<sup>2</sup> − 2·30t·20t·(1/2) = 700 t<sup>2</sup>.</p>
      <p>s = 10√7 · t, ds/dt = 10√7 km/sa. Hız sabit olduğu için 2. saatte de 10√7 km/sa.</p>`
  },
  {
    exam: "Final Sınav Örneği 3",
    no: 4,
    question: `<p>18 metrelik telin bir parçasıyla çember, kalanıyla kare yapılıyor. Alanlar toplamı minimum olsun diye çember için kullanılan tel kaç metre olmalıdır?</p>`,
    solution: `<p>Çember teli x olsun. A(x) = x<sup>2</sup>/(4π) + (18−x)<sup>2</sup>/16.</p>
      <p>A'(x) = 0 ⇒ x = 18π/(π+4) metre.</p>`
  },

  {
    exam: "Final Sınav Örneği 4",
    no: 1,
    question: `<p>Kutupsal r<sup>2</sup>·cos(2θ) = 1 eğrisinin kartezyen eşitliğini ve şeklin adını bulunuz.</p>`,
    solution: `<p>cos(2θ) = (x<sup>2</sup> − y<sup>2</sup>)/r<sup>2</sup> olduğundan eşitlik x<sup>2</sup> − y<sup>2</sup> = 1 olur. Şekil hiperboldür.</p>`
  },
  {
    exam: "Final Sınav Örneği 4",
    no: 2,
    question: `<p>∫<sub>0</sub><sup>1</sup> f(x) dx = lim (n→∞) Σ<sub>i=1</sub><sup>n</sup> (6/n) · e<sup>i/n</sup> eşitliğini sağlayan f(x) fonksiyonunu bulunuz.</p>`,
    solution: `<p>Toplam, [0, 1] üzerinde Δx = 1/n ve x<sub>i</sub> = i/n için 6 e<sup>x</sup> fonksiyonunun Riemann toplamıdır. f(x) = 6e<sup>x</sup>.</p>`
  },
  {
    exam: "Final Sınav Örneği 4",
    no: 3,
    question: `<p>a) f sürekli ve çift, ∫<sub>−1</sub><sup>3</sup> f(x) dx = 40 ve ∫<sub>1</sub><sup>3</sup> f(x) dx = 16 ise ∫<sub>0</sub><sup>1</sup> f(x) dx kaçtır?</p>
      <p>b) f sürekli ve lim (x→4) (∫<sub>4</sub><sup>x</sup> f(t) dt)/(x<sup>2</sup> − 16) = 5 ise f(4) kaçtır?</p>`,
    solution: `<p>a) Çift fonksiyon için ∫<sub>−1</sub><sup>1</sup> f = 2∫<sub>0</sub><sup>1</sup> f. Böylece 2∫<sub>0</sub><sup>1</sup> f + 16 = 40 ve integral 12’dir.</p>
      <p>b) L'Hospital ile f(x)/(2x) → f(4)/8 = 5. f(4) = 40.</p>`
  },
  {
    exam: "Final Sınav Örneği 4",
    no: 4,
    question: `<p>y = −x<sup>2</sup> + 2x ile y = x arasında kalan bölge x = −2 doğrusu etrafında döndürülüyor. Hacmi bulunuz.</p>`,
    solution: `<p>Kesişimler x = 0 ve x = 1. Kabuk yöntemi:</p>
      <p>V = 2π ∫<sub>0</sub><sup>1</sup> (x+2)(x − x<sup>2</sup>) dx = 5π/6.</p>`
  },
  {
    exam: "Final Sınav Örneği 4",
    no: 5,
    question: `<p>f monoton artan ve türevlenebilir, f<sup>−1</sup> de türevlenebilir. f(0) = 0, f(2) = 15 ve ∫<sub>0</sub><sup>2</sup> f(x) dx = 9 ise ∫<sub>0</sub><sup>15</sup> f<sup>−1</sup>(x) dx kaçtır?</p>`,
    solution: `<p>∫<sub>0</sub><sup>2</sup> f(x) dx + ∫<sub>0</sub><sup>15</sup> f<sup>−1</sup>(x) dx = 2·15 − 0·0 = 30.</p>
      <p>İstenen integral 30 − 9 = 21.</p>`
  }
];

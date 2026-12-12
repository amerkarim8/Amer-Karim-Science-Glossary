(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Glossary = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var TERMS = [
    { en: 'displacement', ar: 'الإزاحة', subject: 'physics', def: 'المسافة في اتجاه معين من نقطة البداية للنهاية، وهي كمية متجهة.' },
    { en: 'velocity', ar: 'السرعة المتجهة', subject: 'physics', def: 'الإزاحة في وحدة الزمن، واتجاهها هو اتجاه الحركة.' },
    { en: 'acceleration', ar: 'العجلة', subject: 'physics', def: 'التغير في السرعة المتجهة في وحدة الزمن.' },
    { en: 'momentum', ar: 'الزخم', subject: 'physics', def: 'حاصل ضرب الكتلة في السرعة، ووحدته كيلوجرام متر في الثانية.' },
    { en: 'impulse', ar: 'الدفع', subject: 'physics', def: 'القوة مضروبة في زمن تأثيرها، ويساوي التغير في الزخم.' },
    { en: 'work', ar: 'الشغل', subject: 'physics', def: 'حاصل ضرب القوة في الإزاحة في اتجاهها، ووحدته الجول.' },
    { en: 'power', ar: 'القدرة', subject: 'physics', def: 'الشغل أو الطاقة المنقولة في وحدة الزمن، ووحدتها الوات.' },
    { en: 'torque', ar: 'العزم', subject: 'physics', def: 'ميل القوة لإدارة جسم حول محور، ويساوي القوة في البُعد العمودي.' },
    { en: 'pressure', ar: 'الضغط', subject: 'physics', def: 'القوة العمودية على وحدة المساحة، ووحدته الباسكال.' },
    { en: 'density', ar: 'الكثافة', subject: 'physics', def: 'الكتلة في وحدة الحجم.' },
    { en: 'stress', ar: 'الإجهاد', subject: 'physics', def: 'القوة على وحدة مساحة المقطع، ووحدته الباسكال.' },
    { en: 'strain', ar: 'الانفعال', subject: 'physics', def: 'الاستطالة مقسومة على الطول الأصلي، وليس له وحدة.' },
    { en: 'Young modulus', ar: 'معامل يونج', subject: 'physics', def: 'الإجهاد مقسومًا على الانفعال داخل الحد المرن، وهو مقياس صلابة المادة.' },
    { en: 'specific heat capacity', ar: 'الحرارة النوعية', subject: 'physics', def: 'الطاقة اللازمة لرفع درجة كيلوجرام من المادة درجة واحدة.' },
    { en: 'latent heat', ar: 'الحرارة الكامنة', subject: 'physics', def: 'الطاقة اللازمة لتغيير حالة كيلوجرام من المادة دون تغير في درجة الحرارة.' },
    { en: 'wavelength', ar: 'الطول الموجي', subject: 'physics', def: 'المسافة بين قمتين متتاليتين في الموجة.' },
    { en: 'frequency', ar: 'التردد', subject: 'physics', def: 'عدد الاهتزازات الكاملة في الثانية، ووحدته الهرتز.' },
    { en: 'amplitude', ar: 'السعة', subject: 'physics', def: 'أقصى إزاحة عن موضع الاتزان في الاهتزاز أو الموجة.' },
    { en: 'refractive index', ar: 'معامل الانكسار', subject: 'physics', def: 'سرعة الضوء في الفراغ مقسومة على سرعته في الوسط.' },
    { en: 'critical angle', ar: 'الزاوية الحرجة', subject: 'physics', def: 'زاوية سقوط في الوسط الأكثف يكون عندها الانكسار في الوسط الأقل بزاوية 90 درجة.' },
    { en: 'focal length', ar: 'البعد البؤري', subject: 'physics', def: 'المسافة بين العدسة أو المرآة وبؤرتها.' },
    { en: 'electromotive force', ar: 'القوة الدافعة الكهربية', subject: 'physics', def: 'الطاقة التي تعطيها المصدر لوحدة الشحنة، ووحدتها الفولت.' },
    { en: 'internal resistance', ar: 'المقاومة الداخلية', subject: 'physics', def: 'مقاومة المصدر نفسه، وبسببها يقل الجهد الطرفي عند سحب تيار.' },
    { en: 'resistivity', ar: 'المقاومية', subject: 'physics', def: 'خاصية للمادة تحدد مقاومة سلك منها، ووحدتها أوم متر.' },
    { en: 'capacitance', ar: 'السعة الكهربية', subject: 'physics', def: 'الشحنة المخزونة على المكثف مقسومة على فرق الجهد، ووحدتها الفاراد.' },
    { en: 'magnetic flux density', ar: 'كثافة الفيض المغناطيسي', subject: 'physics', def: 'قوة على وحدة الطول من سلك يحمل وحدة تيار عموديًا على المجال، ووحدتها التسلا.' },
    { en: 'half-life', ar: 'عمر النصف', subject: 'physics', def: 'الزمن اللازم لتحلل نصف أنوية العينة.' },
    { en: 'activity', ar: 'النشاط الإشعاعي', subject: 'physics', def: 'عدد التحللات في الثانية، ووحدته البيكريل.' },
    { en: 'work function', ar: 'دالة الشغل', subject: 'physics', def: 'أقل طاقة لازمة لتحرير إلكترون من سطح المعدن.' },
    { en: 'threshold frequency', ar: 'التردد الحرج', subject: 'physics', def: 'أقل تردد لضوء يحرر إلكترونات من سطح معدن معين.' },
    { en: 'mole', ar: 'المول', subject: 'chemistry', def: 'كمية المادة التي تحتوي على عدد أفوجادرو من الجزيئات.' },
    { en: 'molar mass', ar: 'الكتلة المولية', subject: 'chemistry', def: 'كتلة مول واحد من المادة بالجرام.' },
    { en: 'relative atomic mass', ar: 'الكتلة الذرية النسبية', subject: 'chemistry', def: 'متوسط كتل نظائر العنصر بالنسبة لوحدة الكتلة الذرية.' },
    { en: 'isotope', ar: 'النظير', subject: 'chemistry', def: 'ذرات لنفس العنصر تختلف في عدد النيوترونات.' },
    { en: 'empirical formula', ar: 'الصيغة الأولية', subject: 'chemistry', def: 'أبسط نسبة صحيحة بين أعداد ذرات العناصر في المركب.' },
    { en: 'ionisation energy', ar: 'طاقة التأين', subject: 'chemistry', def: 'الطاقة اللازمة لإزالة إلكترون من ذرة في الحالة الغازية.' },
    { en: 'electronegativity', ar: 'الكهروسلبية', subject: 'chemistry', def: 'ميل الذرة لجذب إلكترونات الرابطة نحوها.' },
    { en: 'oxidation number', ar: 'عدد التأكسد', subject: 'chemistry', def: 'شحنة افتراضية على الذرة لو كانت الروابط أيونية بالكامل.' },
    { en: 'electrolysis', ar: 'التحليل الكهربي', subject: 'chemistry', def: 'تحلل مادة بالتيار الكهربي في خلية إلكتروليتية.' },
    { en: 'molarity', ar: 'المولارية', subject: 'chemistry', def: 'عدد مولات المذاب في لتر من المحلول.' },
    { en: 'titration', ar: 'المعايرة', subject: 'chemistry', def: 'إضافة محلول معلوم التركيز لمحلول مجهول حتى نقطة التكافؤ.' },
    { en: 'buffer', ar: 'المحلول المنظم', subject: 'chemistry', def: 'محلول يقاوم التغير في الأس الهيدروجيني عند إضافة حمض أو قاعدة.' },
    { en: 'solubility product', ar: 'حاصل الإذابة', subject: 'chemistry', def: 'حاصل ضرب تراكيز الأيونات في محلول مشبع لملح قليل الذوبان.' },
    { en: 'enthalpy change', ar: 'التغير في الإنثالبي', subject: 'chemistry', def: 'الحرارة الممتصة أو المنطلقة في تفاعل عند ثبوت الضغط.' },
    { en: 'activation energy', ar: 'طاقة التنشيط', subject: 'chemistry', def: 'أقل طاقة لازمة لبدء التفاعل.' },
    { en: 'catalyst', ar: 'العامل الحفاز', subject: 'chemistry', def: 'مادة تزيد سرعة التفاعل بتقليل طاقة التنشيط دون أن تُستهلك.' },
    { en: 'isomer', ar: 'المتماكب', subject: 'chemistry', def: 'مركبان لهما نفس الصيغة الجزيئية وتركيب مختلف.' },
    { en: 'derivative', ar: 'المشتقة', subject: 'maths', def: 'معدل التغير اللحظي للدالة، أي ميل المماس لمنحناها.' },
    { en: 'stationary point', ar: 'النقطة الحرجة', subject: 'maths', def: 'نقطة تكون عندها المشتقة الأولى صفرًا.' },
    { en: 'definite integral', ar: 'التكامل المحدود', subject: 'maths', def: 'المساحة تحت المنحنى بين حدين، ويُحسب بفرق قيمة الدالة الأصلية عند الحدين.' },
    { en: 'discriminant', ar: 'المميز', subject: 'maths', def: 'مقدار b² - 4ac، وهو الذي يحدد عدد جذور المعادلة التربيعية.' },
    { en: 'arithmetic sequence', ar: 'المتتابعة الحسابية', subject: 'maths', def: 'متتابعة الفرق بين حدين متتاليين فيها ثابت.' },
    { en: 'geometric sequence', ar: 'المتتابعة الهندسية', subject: 'maths', def: 'متتابعة النسبة بين حدين متتاليين فيها ثابتة.' },
    { en: 'partial fraction', ar: 'الكسر الجزئي', subject: 'maths', def: 'تفكيك كسر جبري إلى مجموع كسور أبسط مقاماتها عوامل المقام الأصلي.' },
    { en: 'scalar product', ar: 'الضرب القياسي', subject: 'maths', def: 'حاصل ضرب مقداري متجهين في جيب تمام الزاوية بينهما، والناتج عدد.' },
    { en: 'determinant', ar: 'المحدد', subject: 'maths', def: 'عدد يُحسب من عناصر مصفوفة مربعة ويحدد إن كانت لها معكوس.' },
    { en: 'permutation', ar: 'التباديل', subject: 'maths', def: 'ترتيب مجموعة من العناصر حيث يهم الترتيب.' },
    { en: 'combination', ar: 'التوافيق', subject: 'maths', def: 'اختيار مجموعة من العناصر حيث لا يهم الترتيب.' },
    { en: 'conditional probability', ar: 'الاحتمال الشرطي', subject: 'maths', def: 'احتمال حدث بشرط وقوع حدث آخر، ورمزه P(A|B).' },
    { en: 'expected value', ar: 'القيمة المتوقعة', subject: 'maths', def: 'مجموع حاصل ضرب كل قيمة في احتمالها.' },
    { en: 'variance', ar: 'التباين', subject: 'maths', def: 'متوسط مربع انحرافات القيم عن المتوسط.' },
    { en: 'standard deviation', ar: 'الانحراف المعياري', subject: 'maths', def: 'الجذر التربيعي للتباين، ويقيس انتشار القيم.' },
    { en: 'quartile', ar: 'الربيعي', subject: 'maths', def: 'قيمة تقسم البيانات المرتبة إلى أربعة أجزاء متساوية.' },
    { en: 'asymptote', ar: 'المقارب', subject: 'maths', def: 'مستقيم يقترب منه المنحنى دون أن يقطعه عند اللانهاية.' },
    { en: 'identity', ar: 'المتطابقة', subject: 'maths', def: 'معادلة صحيحة لكل قيم المتغير، مثل متطابقة فيثاغورس المثلثية.' }
  ];

  var SUBJECTS = { physics: 'فيزياء', chemistry: 'كيمياء', maths: 'رياضيات' };

  function normalise(text) {
    return String(text).toLowerCase().replace(/[\u064B-\u0652]/g, '').trim();
  }

  function all() {
    return TERMS.slice();
  }

  function search(query, subject) {
    if (typeof query !== 'string') throw new Error('نص البحث لازم يكون كلمة');
    if (subject !== undefined && subject !== 'all' && !SUBJECTS[subject]) {
      throw new Error('المادة لازم تكون physics أو chemistry أو maths');
    }
    var q = normalise(query);
    return TERMS.filter(function (t) {
      if (subject && subject !== 'all' && t.subject !== subject) return false;
      if (q === '') return true;
      return normalise(t.en).indexOf(q) >= 0 || normalise(t.ar).indexOf(q) >= 0 || normalise(t.def).indexOf(q) >= 0;
    });
  }

  function counts() {
    var out = { physics: 0, chemistry: 0, maths: 0, total: TERMS.length };
    TERMS.forEach(function (t) { out[t.subject] += 1; });
    return out;
  }

  // a deterministic pick, so the same seed always gives the same term
  function pick(seed) {
    if (typeof seed !== 'number' || !isFinite(seed)) throw new Error('قيمة غير صالحة: البذرة');
    var index = Math.abs(Math.floor(seed)) % TERMS.length;
    return TERMS[index];
  }

  return { all: all, search: search, counts: counts, pick: pick, SUBJECTS: SUBJECTS };
}));

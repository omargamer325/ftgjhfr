# -*- coding: utf-8 -*-
"""Assemble complete script.js and expand files to target sizes."""
import json
from pathlib import Path

BASE = Path(r"c:\mom-apology")

# Run base generator first
import gen_js_full
gen_js_full.build()

DATA_BLOCK = '''
  const APOLOGY_LINES = [
    'أمي الحبيبة، أعلم أنني أزعجتكِ وأحزنتكِ.',
    'أنا آسف من أعماق قلبي — لم يكن قصدي أن أؤذيكِ أبداً.',
    'أنتِ أغلى ما في حياتي، وأحبكِ أكثر من أي شيء.',
    'أرجوكِ تقبلي اعتذاري وامنحيني فرصة أُثبت أنني تغيّرت.',
    '«الجنة تحت أقدام الأمهات» — وأنتِ جنتي على الأرض.'
  ];

  const WRONG_ITEMS_DATA = [
    { icon: '💔', text: 'أعلم أن كلامي آلمكِ — آسف من قلبي' },
    { icon: '🙏', text: 'لم أُقدّر صبركِ عليّ كما يستحق' },
    { icon: '😢', text: 'أحزنتكِ وأنا لا أستطيع تحمّل ذلك' },
    { icon: '🌙', text: 'تجاهلت نصيحتكِ وندمتُ كثيراً' },
    { icon: '💬', text: 'لم أكن لطيفاً في كلامي معكِ' },
    { icon: '😔', text: 'أخطأتُ ولا أبحث عن أعذار' },
    { icon: '❤️', text: 'أرى الآن كم أنتِ ثمينة في حياتي' },
    { icon: '⏳', text: 'أتمنى لو أستطيع إرجاع الوقت' }
  ];

  const MEMORIES_STATIC = [
    { icon: '🍲', title: 'طعامكِ الدافئ', text: 'أينما كنت، طعم بيتكِ يذكرني بحبكِ' },
    { icon: '🤲', title: 'دعواتكِ', text: 'دعواتكِ في الليل قبل النوم كانت درعي' },
    { icon: '💬', title: 'نصائحكِ', text: 'نصائحكِ التي أدركتُ لاحقاً أنها ذهب' },
    { icon: '🫂', title: 'عناقكِ', text: 'عناقكِ يمحو كل تعب في الدنيا' },
    { icon: '🌙', title: 'سهركِ', text: 'سهرتِ من أجلي وأنا لا أستحق' },
    { icon: '☀️', title: 'صباحكِ', text: 'صوتكِ صباحاً كان أجمل بداية لليوم' },
    { icon: '🧵', title: 'اهتمامكِ', text: 'كل تفصيلة صغيرة لم تنسيها عني' },
    { icon: '💊', title: 'قلقكِ', text: 'قلقكِ عليّ كان من أعمق أنواع الحب' },
    { icon: '📞', title: 'اتصالاتكِ', text: 'اتصالكِ البسيط يغيّر يومي كله' },
    { icon: '🎂', title: 'أعيادكِ', text: 'حفلاتكِ لي ولو بدون مناسبة' },
    { icon: '🌧️', title: 'حضنكِ', text: 'حضنكِ في أصعب اللحظات كان ملجأي' },
    { icon: '📖', title: 'قصصكِ', text: 'قصصكِ قبل النوم صنعت طفولتي' }
  ];

  const GALLERY_DATA = [
    { emoji: '🏠', title: 'البيت', caption: 'بيتكِ كان ولا يزال ملاذي الآمن' },
    { emoji: '🍲', title: 'المطبخ', caption: 'رائحة طعامكِ تفتح باب الذكريات' },
    { emoji: '🌙', title: 'الليل', caption: 'دعواتكِ قبل النوم كانت درعي' },
    { emoji: '☀️', title: 'الصباح', caption: 'صوتكِ أول ما أسمعه في يومي' },
    { emoji: '🎓', title: 'النجاح', caption: 'فرحتِ بي أكثر مما فرحتُ بنفسي' },
    { emoji: '💐', title: 'الحب', caption: 'حبكِ لا يُقارن بأي شيء في الدنيا' },
    { emoji: '🤲', title: 'الدعاء', caption: 'دعواتكِ أثمن من كل الذهب' },
    { emoji: '❤️', title: 'اليوم', caption: 'أريد أن أصالحكِ وأُثبت حبي' }
  ];

  const PROMISES_DATA = [
    'سأستمع لكِ أكثر ولن أقاطعكِ',
    'سأكون لطيفاً في كلامي معكِ دائماً',
    'سأقدّر كل ما تفعلينه ولا أتجاهله',
    'سأكون ابناً/ابنةً تفتخرين بها — بإذن الله',
    'لن أكرر الخطأ الذي أزعجكِ — أعدكِ'
  ];

  const BLESSINGS_DATA = [
    'اللهم بارك لأمي في عمرها وصحتها',
    'اللهم اجعلها سعيدة كل يوم',
    'اللهم احفظها وارضَ عنها',
    'اللهم أدخلها الجنة بغير حساب',
    'اللهم اجعلني براً بها في حياتها',
    'اللهم اغفر لها ولوالديّ',
    'اللهم ارزقها السكينة في قلبها',
    'اللهم لا تحرمني من برها'
  ];

  const LETTER_TEXT = `أمي الغالية،

هذه رسالة من قلب مليء بالندم والحب.
أعلم أنني أخطأت، وأعلم أنكِ تستحقين الأفضل.
أرجوكِ من كل قلبي أن تسامحيني.

أنتِ أول حب في حياتي، وأنتِ آخر من أريد أن أحزنه.
سأعمل جاهداً لأكون أفضل — من أجلكِ.

أحبكِ يا أمي — إلى الأبد 💐`;

  const TIMELINE_DATA = [
    { icon: '👶', title: 'يوم ولادتي', desc: 'أول يوم رأيتكِ فيه — بدأ حبي لكِ' },
    { icon: '🎒', title: 'أول يوم مدرسة', desc: 'بكيتِ وأنا بكيت — لأنكِ بكيتِ' },
    { icon: '🎓', title: 'تخرجي', desc: 'فرحتِ بي أكثر مما فرحتُ بنفسي' },
    { icon: '💼', title: 'أول عمل', desc: 'دعوتِ لي وقلتِ فخورين فيك' },
    { icon: '🏠', title: 'كل يوم', desc: 'بيتكِ كان ولا يزال ملاذي' },
    { icon: '❤️', title: 'اليوم', desc: 'أريد أن أصالحكِ وأُثبت حبي' }
  ];
'''

section_builder = (BASE / 'section_builder.js.txt').read_text(encoding='utf-8')
app_boot = (BASE / 'app_boot.js.txt').read_text(encoding='utf-8')

base = (BASE / 'js' / 'script.js').read_text(encoding='utf-8').rstrip()
if not base.endswith('}'):
    pass

# Insert data + section builder + app before closing IIFE
if 'class SectionContentBuilder' not in base:
    combined = base + '\n' + DATA_BLOCK + '\n' + section_builder + '\n' + app_boot + '\n})();\n'
else:
    combined = base

out = BASE / 'js' / 'script.js'
out.write_text(combined, encoding='utf-8')
print('script.js lines:', len(combined.splitlines()))

# Fix index.html hidden class -> use CSS .hidden
html = (BASE / 'index.html').read_text(encoding='utf-8')
html = html.replace('class="main-app hidden"', 'class="main-app"')
out_html = BASE / 'index.html'
out_html.write_text(html, encoding='utf-8')
print('index.html lines:', len(html.splitlines()))
print('styles.css lines:', len((BASE / 'css' / 'styles.css').read_text(encoding='utf-8').splitlines()))
print('DONE')

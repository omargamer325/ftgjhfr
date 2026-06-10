# -*- coding: utf-8 -*-
from pathlib import Path
import json

def patch():
    gen_path = Path(r"c:\mom-apology\gen_js_full.py")
    text = gen_path.read_text(encoding="utf-8")
    marker = "    OUT.parent.mkdir(parents=True, exist_ok=True)"
    if marker not in text:
        raise SystemExit("marker not found")

    # Build insert block as Python source lines to add inside build()
    insert_lines = []
    ins = insert_lines.append

    apology = [
        "أمي الحبيبة،",
        "أكتب لكِ هذه الكلمات وقلبي يعتصر أسفاً على كل ما سبّب لكِ ألماً.",
        "أعلم أن كلامي أحياناً جرحكِ، وأنا لا أبرّر — أنا أعترف.",
        "أنتِ من علّمتني الحب، ومن صبرتِ عليّ حين لم أستحق.",
        "أعدكِ أن أكون أكثر لطفاً واستماعاً وحرصاً على سعادتكِ.",
        "لو استطعتُ أن أعيد الوقت لما أحزنتكِ. لكنني أبدأ من اليوم.",
        "أحبكِ يا أمي — أكثر مما أستطيع أن أقول.",
        "مع احترام وندم ومحبة، ابنك/ابنتك.",
    ]

    ins('    e("  const APOLOGY_LINES = " + json.dumps(apology, ensure_ascii=False) + ";")')

    # memories from generate.py style
    memories = [
        ("🍲", "طعامكِ الدافئ", "أينما كنت، طعم بيتكِ يذكرني بحبكِ"),
        ("🤲", "دعواتكِ", "دعواتكِ في الليل قبل النوم كانت درعي"),
        ("💬", "نصائحكِ", "نصائحكِ التي أدركتُ لاحقاً أنها ذهب"),
        ("🫂", "عناقكِ", "عناقكِ يمحو كل تعب في الدنيا"),
        ("🌙", "سهركِ", "سهرتِ من أجلي وأنا لا أستحق"),
        ("☀️", "صباحكِ", "صوتكِ صباحاً كان أجمل بداية"),
        ("🧵", "اهتمامكِ", "كل تفصيلة صغيرة لم تنسيها عني"),
        ("💊", "قلقكِ", "قلقكِ عليّ من أعمق أنواع الحب"),
        ("📞", "اتصالاتكِ", "اتصالكِ البسيط يغيّر يومي"),
        ("🎂", "أعيادكِ", "حفلاتكِ لي ولو بدون مناسبة"),
        ("🌧️", "حضنكِ", "حضنكِ في أصعب اللحظات ملجأي"),
        ("📖", "قصصكِ", "قصصكِ قبل النوم صنعت طفولتي"),
    ]

    wrong = [
        ("💔", "أعلم أن كلامي آلمكِ — آسف من قلبي"),
        ("😔", "لم أُقدّر صبركِ عليّ كما يستحق"),
        ("🥀", "أحزنتكِ وأنا لا أستطيع تحمّل ذلك"),
        ("😞", "تجاهلت نصيحتكِ وندمتُ كثيراً"),
        ("💭", "لم أكن لطيفاً كما تستحقين"),
        ("🙇", "أخطأتُ ولا أبحث عن أعذار"),
        ("✨", "أرى الآن كم أنتِ ثمينة"),
        ("⏳", "أتمنى لو أستطيع إرجاع الوقت"),
    ]

    blessings = [
        "اللهم بارك لأمي في عمرها وصحتها",
        "اللهم اجعلها سعيدة كل يوم",
        "اللهم احفظها وارضَ عنها",
        "اللهم أدخلها الجنة بغير حساب",
        "اللهم اجعلني براً بها في حياتها",
        "اللهم اغفر لها ولوالديّ",
        "اللهم ارزقها السكينة في قلبها",
        "اللهم لا تحرمني من برها",
    ]

    timeline = [
        ("👶", "يوم ولادتي", "أول يوم رأيتكِ فيه — بدأ حبي لكِ"),
        ("🎒", "أول يوم مدرسة", "بكيتِ وأنا بكيت — لأنكِ بكيتِ"),
        ("🎓", "تخرجي", "فرحتِ بي أكثر مما فرحتُ بنفسي"),
        ("💼", "أول عمل", "دعوتِ لي وقلتِ فخورين فيك"),
        ("🏠", "كل يوم", "بيتكِ كان ولا يزال ملاذي"),
        ("❤️", "اليوم", "أريد أن أصالحكِ وأُثبت حبي"),
    ]

    promises = [
        "سأستمع إليكِ بقلبٍ حاضر دون مقاطعة",
        "سأقول لكِ شكراً كل يوم — لأنكِ تستحقين",
        "سأحترم وقتكِ وراحتكِ كما أحترم حياتي",
        "سأكون لطيفاً في كلامي حتى في الغضب",
        "لن أتأخر عن برّكِ — أنتِ أولويتي",
    ]

    gallery = [
        ("🌅", "فجر جديد", "كل صباح فرصة لأكون أفضل لكِ"),
        ("🏡", "بيت الأم", "أجمل مكان في العالم"),
        ("🍵", "شاي ودفء", "جلساتنا البسيطة كنز"),
        ("📸", "لقطة عائلية", "ابتسامتكِ في الصورة نور"),
        ("🌸", "ربيع الذكريات", "زهور طفولتي من يديكِ"),
        ("🌙", "ليل هادئ", "دعواتكِ قبل النوم"),
        ("🎁", "هدية بسيطة", "أنتِ الهدية الحقيقية"),
        ("🫖", "مطبخكِ", "طعم الحب في كل طبق"),
        ("🧵", "اهتمامكِ", "تفاصيل صغيرة تعني كل شيء"),
        ("📖", "قصصكِ", "حكايات صنعت شخصيتي"),
        ("💐", "يوم الأم", "كل يوم هو يومكِ"),
        ("🤗", "عناق", "أقوى مكان في الدنيا"),
    ]

    letter = "إلى أمي الغالية،\nهذه رسالة من قلبٍ ينبض أسفاً ومحبة.\nكل يوم أتذكر دعواتكِ وابتسامتكِ.\nأريد أن أكون سبب فرحكِ لا دموعكِ.\nسامحيني إن استطعتِ.\nأحبكِ إلى الأبد.\n💐"

    ins('    e("  const WRONG_ITEMS_DATA = " + json.dumps([{"icon":a,"text":b} for a,b in wrong], ensure_ascii=False) + ";")')
    ins('    e("  const BLESSINGS_DATA = " + json.dumps(blessings, ensure_ascii=False) + ";")')
    ins('    e("  const TIMELINE_DATA = " + json.dumps([{"icon":a,"title":b,"desc":c} for a,b,c in timeline], ensure_ascii=False) + ";")')
    ins('    e("  const PROMISES_DATA = " + json.dumps(promises, ensure_ascii=False) + ";")')
    ins('    e("  const GALLERY_DATA = " + json.dumps([{"emoji":a,"title":b,"caption":c} for a,b,c in gallery], ensure_ascii=False) + ";")')
    ins('    e("  const LETTER_TEXT = " + json.dumps(letter, ensure_ascii=False) + ";")')
    ins('    e("  const MEMORIES_STATIC = " + json.dumps([{"icon":a,"title":b,"text":c} for a,b,c in memories], ensure_ascii=False) + ";")')
    ins('    e("")')

    # Read section builder JS from companion file
    sb = Path(r"c:\mom-apology\section_builder.js.txt")
    if sb.exists():
        for line in sb.read_text(encoding="utf-8").splitlines():
            ins('    e(' + json.dumps(line, ensure_ascii=False) + ')')
    else:
        ins('    e("  class SectionContentBuilder { constructor(app){this.app=app;} buildAll(){} }")')

    # App class from file
    appf = Path(r"c:\mom-apology\app_boot.js.txt")
    if appf.exists():
        for line in appf.read_text(encoding="utf-8").splitlines():
            ins('    e(' + json.dumps(line, ensure_ascii=False) + ')')

    ins('    e("})();")')

    block = "\n".join(insert_lines) + "\n"
    text = text.replace(marker, block + marker)
    gen_path.write_text(text, encoding="utf-8")
    print("patched", len(insert_lines), "insert statements")

if __name__ == "__main__":
    patch()

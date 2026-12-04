# -*- coding: utf-8 -*-
"""أدوات مشتركة لتعريف ردود الهدهد المنتقاة."""
import re

KEYS = {
    'M': 'متفق عليه', 'MS': 'رواه مسلم', 'BU': 'رواه البخاري', 'AD': 'رواه أبو داود',
    'TI': 'رواه الترمذي', 'ADTI': 'رواه أبو داود والترمذي', 'AH': 'رواه أحمد',
    'IM': 'رواه ابن ماجه', 'NA': 'رواه النسائي',
}
# ترجمات تسميات المصادر غير الموجودة أصلًا في القاموس (ar -> (en, fr))
STD = {
    'متفق عليه': ('Agreed upon', 'Rapporté par al-Boukhari et Muslim'),
    'رواه مسلم': ('Narrated by Muslim', 'Rapporté par Muslim'),
    'رواه البخاري': ('Narrated by al-Bukhari', 'Rapporté par al-Boukhari'),
    'رواه أبو داود': ('Narrated by Abu Dawud', 'Rapporté par Abu Dawud'),
    'رواه الترمذي': ('Narrated by at-Tirmidhi', 'Rapporté par at-Tirmidhi'),
    'رواه أبو داود والترمذي': ('Narrated by Abu Dawud and at-Tirmidhi', 'Rapporté par Abu Dawud et at-Tirmidhi'),
    'رواه أحمد': ('Narrated by Ahmad', 'Rapporté par Ahmad'),
    'رواه ابن ماجه': ('Narrated by Ibn Majah', 'Rapporté par Ibn Majah'),
    'رواه النسائي': ('Narrated by an-Nasa’i', 'Rapporté par an-Nasa’i'),
    'نور الفرقان': ('Nur al-Furqan', 'Nur al-Furqan'),
    'الفقه (قول العلماء)': ('Fiqh (scholars’ views)', 'Fiqh (avis des savants)'),
    'الفقه (قول الجمهور)': ('Fiqh (majority view)', 'Fiqh (avis majoritaire)'),
    'الفقه (خلاف العلماء)': ('Fiqh (scholarly differences)', 'Fiqh (divergences des savants)'),
    'علوم القرآن': ('Quranic sciences', 'Sciences du Coran'),
    'تفسير ابن كثير': ('Tafsir Ibn Kathir', 'Tafsir d’Ibn Kathir'),
    'السيرة النبوية': ('The Prophet’s biography', 'La biographie du Prophète'),
    'العقيدة الإسلامية': ('Islamic creed', 'Croyance islamique'),
    'الأخلاق الإسلامية': ('Islamic ethics', 'Éthique islamique'),
}

FQ_AR = 'هذا ليس فتوى؛ اسأل عالمًا موثوقًا في حالتك الخاصة.'
FQ_EN = 'This is not a fatwa; ask a trusted scholar about your own situation.'
FQ_FR = 'Ceci n’est pas une fatwa ; interrogez un savant de confiance sur votre situation personnelle.'

KIDS_AR = 'هذا سؤال يُفضّل أن تسأل عنه والديك أو معلّمًا موثوقًا.'
KIDS_EN = 'This is a question best asked to your parents or a trusted teacher.'
KIDS_FR = 'C’est une question à poser de préférence à vos parents ou à un enseignant de confiance.'


def norm(s):
    """نفس تطبيع aNorm في التطبيق (للأحرف فقط)."""
    s = re.sub('[ً-ٰٟـ]', '', s)
    s = re.sub('[أإآٱ]', 'ا', s)
    return (s.replace('ة', 'ه').replace('ى', 'ي').replace('ؤ', 'و').replace('ئ', 'ي'))


def e(id, tests, groups, ar, en, fr, s='نور الفرقان', du=None, fq=0, ad=0, n=None, x=None, pri=5):
    """id، أسئلة اختبار، مجموعات كلمات (AND بين المجموعات و OR داخلها)،
    الجواب بثلاث لغات، المصدر، سطور الدعاء (عربي فقط)، فتوى؟، للكبار فقط؟،
    كلمات نفي n، تعابير خام بديلة x، أولوية pri (الأصغر أولًا)."""
    if isinstance(s, str):
        s = KEYS.get(s, s)
        if s not in STD:
            raise SystemExit('مصدر بلا ترجمة: ' + s + ' في ' + id)
        s = [s, STD[s][0], STD[s][1]]
    if du and isinstance(du, str):
        du = [du]
    return dict(id=id, tests=tests, groups=groups, n=n or [], x=x or [], ar=ar, en=en, fr=fr,
                s=s, du=du or [], fq=fq, ad=ad, pri=pri)

'use strict';

const ICONS = {
  مساعدة: '📚', معلومات: '🪪', بنغ: '⚡', ايدي: '🆔', مدة: '⏳',
  المسؤولين: '🛡️', غروبات: '🗂️', طرد: '🚪', تحديث: '♻️',
  تغييرالصورة: '🖼️', اسم: '🏷️', كنيات: '🔒', ايزن: '🌀', حذف: '🗑️'
};

module.exports = {
  name: 'مساعدة',
  aliases: ['اوامر'],
  description: 'دليل AIZEN للأوامر',
  async execute(api, event) {
    const commands = event.runtime.getCommands();
    const list = commands.map(command => {
      const icon = ICONS[command.name] || '✦';
      return icon + '  ' + event.config.prefix + command.name + '\n' +
        '   ↳ ' + command.description;
    }).join('\n\n');

    const message = [
      '╭─「 📚 دليل الأوامر 」',
      '│ ✨ أوامر AIZEN مرتبة لك',
      '│ 💡 اكتب الأمر مع البادئة ' + event.config.prefix,
      '├────────────────',
      list || '📭 لا توجد أوامر متاحة حاليًا.',
      '╰─「 ⟡ AIZEN 」'
    ].join('\n');

    return api.sendMessage(message, event.threadID, event.messageID);
  }
};

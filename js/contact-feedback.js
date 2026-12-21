(function (root) {
  'use strict';

  var messages = {
    'zh-cn': {
      submission_failed: '服务器暂时未能保存您的信息，请稍后重试，或通过页面下方的联系方式联系我们。',
      too_many_requests: '提交过于频繁，请等待 10 分钟后再试。',
      network_error: '网络连接异常，信息尚未送达。请检查网络后重试，或通过页面下方的联系方式联系我们。',
      invalid_fields: '部分信息格式不正确，请检查必填项和邮箱地址后重试。',
      invalid_submission_timing: '提交验证未通过。请停留几秒后重试；若页面已打开很久，请刷新后再试。',
      payload_too_large: '填写内容过长，请精简“产品与需求简介”后重试。',
      origin_not_allowed: '页面来源验证失败，请确认您正在 madspace-global.com 官网，并刷新后重试。'
    },
    'zh-tw': {
      submission_failed: '伺服器暫時未能儲存您的資訊，請稍後重試，或透過頁面下方的聯絡方式與我們聯絡。',
      too_many_requests: '送出過於頻繁，請等待 10 分鐘後再試。',
      network_error: '網路連線異常，資訊尚未送達。請檢查網路後重試，或透過頁面下方的聯絡方式與我們聯絡。',
      invalid_fields: '部分資訊格式不正確，請檢查必填欄位和電子郵件地址後重試。',
      invalid_submission_timing: '送出驗證未通過。請停留幾秒後重試；若頁面已開啟很久，請重新整理後再試。',
      payload_too_large: '填寫內容過長，請精簡「產品與需求簡介」後重試。',
      origin_not_allowed: '頁面來源驗證失敗，請確認您正在 madspace-global.com 官網，並重新整理後重試。'
    },
    ja: {
      submission_failed: 'サーバーでお問い合わせを保存できませんでした。時間をおいて再度お試しいただくか、ページ下部の連絡先までご連絡ください。',
      too_many_requests: '送信回数が多すぎます。10分後に再度お試しください。',
      network_error: 'ネットワークに接続できず、送信されませんでした。接続を確認して再度お試しいただくか、ページ下部の連絡先までご連絡ください。',
      invalid_fields: '入力内容の形式に誤りがあります。必須項目とメールアドレスをご確認ください。',
      invalid_submission_timing: '送信確認に失敗しました。数秒待って再度お試しください。長時間ページを開いていた場合は、再読み込みしてください。',
      payload_too_large: '入力内容が長すぎます。「製品・ご要望」の内容を短くして再度お試しください。',
      origin_not_allowed: 'ページの確認に失敗しました。madspace-global.com の公式サイトであることを確認し、再読み込みしてください。'
    },
    en: {
      submission_failed: 'The server could not save your inquiry. Please try again later or contact us using the details below.',
      too_many_requests: 'Too many attempts. Please wait 10 minutes before trying again.',
      network_error: 'A network problem prevented delivery. Check your connection and try again, or contact us using the details below.',
      invalid_fields: 'Some information is invalid. Check the required fields and email address, then try again.',
      invalid_submission_timing: 'Submission verification failed. Wait a few seconds and try again; if this page has been open for a long time, reload it first.',
      payload_too_large: 'Your message is too long. Shorten the product and requirements description, then try again.',
      origin_not_allowed: 'Page verification failed. Confirm that you are on the official madspace-global.com website, then reload and try again.'
    }
  };

  function normalizeLanguage(lang) {
    var value = String(lang || 'en').toLowerCase();
    if (value.indexOf('zh') === 0) {
      return value.indexOf('tw') > -1 || value.indexOf('hant') > -1 ? 'zh-tw' : 'zh-cn';
    }
    return value.indexOf('ja') === 0 ? 'ja' : 'en';
  }

  function messageFor(lang, details) {
    var locale = normalizeLanguage(lang);
    var code = details && details.code;
    if (details && details.networkError) code = 'network_error';
    if (!code && details && details.status === 429) code = 'too_many_requests';
    if (!code && details && details.status >= 500) code = 'submission_failed';
    return messages[locale][code] || '';
  }

  root.MS_CONTACT_FEEDBACK = { messageFor: messageFor };
})(window);

/* 교육 문의 폼
 * FORM_ENDPOINT 에 구글 Apps Script 웹 앱 주소(https://script.google.com/macros/s/.../exec)를 넣으면
 * 신청이 구글 시트 '그로위 아카데미 교육 문의 접수'에 쌓입니다. (설치 방법: growee-site-setup/google-apps-script.gs 맨 위)
 * 비워 두면 방문자의 메일 앱이 신청 내용이 채워진 채 열립니다.
 */
(function () {
  var FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwEWQ-IhblBfqQLhWJW4XKbQcfDt0EL71hzRSFuk1Cc7oRK_vLu18JpFJSz04boKfB20Q/exec';
  var TO = 'loveluvsj@summertree.kr';

  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var button = form.querySelector('button[type="submit"]');

  function say(msg, kind) {
    status.textContent = msg;
    status.className = 'form-status' + (kind ? ' is-' + kind : '');
  }

  function summary(data) {
    var roles = data.getAll('roles').join(', ');
    return [
      '회사명: ' + data.get('company'),
      '담당자: ' + data.get('name'),
      '연락처: ' + data.get('phone'),
      '이메일: ' + (data.get('email') || '-'),
      '교육 인원: ' + (data.get('size') || '-'),
      '관심 과정: ' + (data.get('course') || '-'),
      '대상 직무: ' + (roles || '-'),
      '희망 시기: ' + (data.get('when') || '-'),
      '',
      '가장 시간이 많이 드는 업무:',
      data.get('task') || '-'
    ].join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var invalid = Array.prototype.filter.call(form.elements, function (el) {
      var bad = el.willValidate && !el.checkValidity();
      if (el.type !== 'checkbox') el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      return bad;
    });
    if (invalid.length) {
      say('필수 항목(*)과 개인정보 수집·이용 동의를 확인해 주세요.', 'err');
      invalid[0].focus();
      return;
    }
    var data = new FormData(form);
    if (data.get('_gotcha')) return;
    var subject = '[교육 상담 신청] ' + data.get('company') + ' · ' + data.get('name');

    if (!FORM_ENDPOINT) {
      window.location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(summary(data));
      say('메일 앱에서 내용을 확인하고 보내기를 눌러 주세요. 메일 앱이 열리지 않으면 ' + TO + ' 또는 051-638-0777로 연락해 주세요.', 'ok');
      return;
    }

    var params = new URLSearchParams();
    ['company', 'name', 'phone', 'email', 'size', 'course', 'task', 'when', 'consent', '_gotcha'].forEach(function (k) {
      params.append(k, data.get(k) || '');
    });
    params.append('roles', data.getAll('roles').join(', '));
    button.disabled = true;
    say('보내는 중입니다…');
    // Apps Script 웹 앱은 CORS 응답을 주지 않으므로 no-cors 로 보냅니다(네트워크 오류만 실패로 처리).
    fetch(FORM_ENDPOINT, { method: 'POST', mode: 'no-cors', body: params })
      .then(function () {
        form.reset();
        say('상담 신청이 접수되었습니다. 확인 후 연락드리겠습니다.', 'ok');
      })
      .catch(function () {
        say('전송하지 못했습니다. 잠시 후 다시 시도하시거나 051-638-0777로 전화 주세요.', 'err');
      })
      .then(function () { button.disabled = false; });
  });
})();

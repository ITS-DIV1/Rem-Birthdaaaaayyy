function toggleEnvelope(el) {

  // يقفل كل الجوابات
  document.querySelectorAll('.envelope').forEach(item => {
    if (item !== el) {
      item.classList.remove('open');
    }
  });

  // يفتح الحالي
  el.classList.toggle('open');
}
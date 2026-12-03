window.OneSignalDeferred = window.OneSignalDeferred || [];
window.OneSignalDeferred.push(async function(OneSignal) {
  await OneSignal.init({appId: "313246fc-967d-4c41-868c-eb76fc30375b", safari_web_id: "web.onesignal.auto.694eada3-a476-4a33-8c61-99aa6c1d60b0", serviceWorkerPath: "OneSignalSDKWorker.js", serviceWorkerParam: {scope: "/ibn-alnafis-lab/push/"}, notifyButton: {enable: false}});
  const panel = document.getElementById('na-notices');
  if (!panel) return;
  const b = document.createElement('button'); b.type='button'; b.className='btn'; b.style.cssText='background:#086b60;color:white;margin:10px;';
  function sync(){b.textContent=OneSignal.User.PushSubscription.optedIn?'إلغاء اشتراك الإشعارات الفورية':'تفعيل الإشعارات الفورية';}
  sync(); OneSignal.User.PushSubscription.addEventListener('change',sync);
  b.addEventListener('click',async()=>{try{if(OneSignal.User.PushSubscription.optedIn) await OneSignal.User.PushSubscription.optOut(); else {await OneSignal.Notifications.requestPermission(); if(OneSignal.Notifications.permission) await OneSignal.User.PushSubscription.optIn(); else alert('يرجى السماح بالإشعارات من إعدادات المتصفح.');}sync();}catch(e){alert('تعذر تحديث الاشتراك، حاول مرة أخرى.');}});
  panel.querySelector('.notice-summary').after(b);
});

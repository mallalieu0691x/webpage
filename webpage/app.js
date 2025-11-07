'use strict';

document.addEventListener('DOMContentLoaded', () => {
 const customer = document.getElementById('customer');
 const courier = document.getElementById('courier');
 const tracking = document.getElementById('tracking_id');
 const btn = document.getElementById('sbtbtn');
 const body = document.getElementById('table_body');

 btn.addEventListener('click', () => {
     const t = tracking.value.trim();

    const row = body.insertRow();
        [new Date().toLocaleString(),customer.value, courier.value,t ].forEach(v => {
    const c = row.insertCell();
    c.textContent = v;

        }); 
    });
});
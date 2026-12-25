'use strict';
window.EXCEL_BARS=window.EXCEL_BARS||{};
window.loadExcelBars=async function(symbol,tf){const name=(symbol==='QQQUSDT'?'NQ':'ES')+'_'+tf;if(!window.EXCEL_BARS[name])await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='../xlsx-ver2-data/'+name+'.js';script.onload=resolve;script.onerror=()=>reject(new Error(name+' 엑셀 변환 데이터를 불러올 수 없습니다.'));document.head.append(script)});return window.EXCEL_BARS[name].map(([time,open,high,low,close])=>({time:time*60000,open,high,low,close,volume:null}))};


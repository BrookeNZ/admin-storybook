import{j as m}from"./jsx-runtime-u17CrQMm.js";import{F as u}from"./fieldStory-B4-dOvyO.js";import{M as p}from"./MoneyField-C7LWYUuX.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-DYnJav9I.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-DXrhbx71.js";import"./FieldHolder-BLXIj-E4.js";import"./ErrorText-DNvNbdv_.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./FieldHolderParts-BcMHbRsv.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./Popover-DolNIVHu.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-7MyBOxfD.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-qQUueTPz.js";import"./Group-D9gpIs2C.js";import"./Stack-CsRQMg7M.js";import"./ReadonlyText-D3-Eg4Id.js";const s={id:"Form_EditForm_Price_Amount",name:"Price[Amount]",title:"Amount"},i={id:"Form_EditForm_Price_Currency",name:"Price[Currency]",title:"Currency"},d={amount:s,currency:{...i,input:"select",options:[{value:"NZD",title:"NZD"},{value:"AUD",title:"AUD"},{value:"USD",title:"USD"}]}},l={amount:s,currency:{...i,input:"text"}},y={amount:s,currency:{...i,input:"hidden"}},or={title:"Chrome/Fields/MoneyField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The framework's MoneyField, rendered from a `FormField` built from the story args: a currency and an amount."}}},args:{name:"Price",title:"Price",readOnly:!1,disabled:!1,data:d,value:{Currency:"NZD",Amount:"44.00"}},render:c=>m.jsx(u,{component:p,...c})},r={},e={args:{data:l,value:{Currency:"",Amount:""}}},o={args:{data:y,value:{Currency:"NZD",Amount:"12.50"}}},t={args:{validation:{required:!0},value:{Currency:"NZD",Amount:""}}},n={args:{error:"Currency EUR is not in the list of allowed currencies. Allowed currencies are: NZD, AUD, USD."}},a={args:{readOnly:!0}},tr=["SeveralCurrencies","AnyCurrency","OneCurrency","Required","Invalid","ReadOnly"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    data: anyCurrency,
    value: {
      Currency: '',
      Amount: ''
    }
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    data: oneCurrency,
    value: {
      Currency: 'NZD',
      Amount: '12.50'
    }
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    validation: {
      required: true
    },
    value: {
      Currency: 'NZD',
      Amount: ''
    }
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Currency EUR is not in the list of allowed currencies. Allowed currencies are: NZD, AUD, USD.'
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true
  }
}`,...a.parameters?.docs?.source}}};export{e as AnyCurrency,n as Invalid,o as OneCurrency,a as ReadOnly,t as Required,r as SeveralCurrencies,tr as __namedExportsOrder,or as default};

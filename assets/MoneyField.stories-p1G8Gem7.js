import{j as m}from"./jsx-runtime-u17CrQMm.js";import{F as u}from"./fieldStory-DlpAUV58.js";import{M as p}from"./MoneyField-DyS-xPo-.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./TabItem-Ym3CGwx-.js";import"./fieldProps-COVwCESZ.js";import"./Textarea-gZx1Lwxu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";import"./Group-jc-b7eH1.js";import"./ReadonlyText-BC50p06p.js";const s={id:"Form_EditForm_Price_Amount",name:"Price[Amount]",title:"Amount"},c={id:"Form_EditForm_Price_Currency",name:"Price[Currency]",title:"Currency"},d={amount:s,currency:{...c,input:"select",options:[{value:"NZD",title:"NZD"},{value:"AUD",title:"AUD"},{value:"USD",title:"USD"}]}},l={amount:s,currency:{...c,input:"text"}},y={amount:s,currency:{...c,input:"hidden"}},V={title:"Chrome/Fields/MoneyField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The framework's MoneyField, rendered from a `FormField` built from the story args: a currency and an amount."}}},args:{name:"Price",title:"Price",readOnly:!1,disabled:!1,data:d,value:{Currency:"NZD",Amount:"44.00"}},render:i=>m.jsx(u,{component:p,...i})},r={},e={args:{data:l,value:{Currency:"",Amount:""}}},o={args:{data:y,value:{Currency:"NZD",Amount:"12.50"}}},n={args:{validation:{required:!0},value:{Currency:"NZD",Amount:""}}},t={args:{error:"Currency EUR is not in the list of allowed currencies. Allowed currencies are: NZD, AUD, USD."}},a={args:{readOnly:!0}},W=["SeveralCurrencies","AnyCurrency","OneCurrency","Required","Invalid","ReadOnly"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    validation: {
      required: true
    },
    value: {
      Currency: 'NZD',
      Amount: ''
    }
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Currency EUR is not in the list of allowed currencies. Allowed currencies are: NZD, AUD, USD.'
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true
  }
}`,...a.parameters?.docs?.source}}};export{e as AnyCurrency,t as Invalid,o as OneCurrency,a as ReadOnly,n as Required,r as SeveralCurrencies,W as __namedExportsOrder,V as default};

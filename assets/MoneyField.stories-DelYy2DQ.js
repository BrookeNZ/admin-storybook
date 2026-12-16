import{j as m}from"./jsx-runtime-u17CrQMm.js";import{F as u}from"./fieldStory-MoWibY8y.js";import{M as p}from"./MoneyField-UkzNOUiP.js";import"./iframe-C8qGOQkb.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-D3CmIUXK.js";import"./fieldProps-Dd8k7295.js";import"./Textarea-Cj53E3vu.js";import"./FieldHolder-DhywJHfc.js";import"./ErrorText-Bh-bebGL.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./iconSizeContext-DpSjd_9g.js";import"./FieldHolderParts-CfmF0tuF.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-8b4sS8DV.js";import"./IconButton-D5IScnHF.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./Popover-ChjoXklM.js";import"./Button-C179wVUc.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-CzAeXezt.js";import"./useMergedRef-BLjy9K40.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-3rq6K-Sz.js";import"./Group-CCFv1R5i.js";import"./Stack-CsRQMg7M.js";import"./ReadonlyText-6Jpz-w9H.js";const s={id:"Form_EditForm_Price_Amount",name:"Price[Amount]",title:"Amount"},i={id:"Form_EditForm_Price_Currency",name:"Price[Currency]",title:"Currency"},d={amount:s,currency:{...i,input:"select",options:[{value:"NZD",title:"NZD"},{value:"AUD",title:"AUD"},{value:"USD",title:"USD"}]}},l={amount:s,currency:{...i,input:"text"}},y={amount:s,currency:{...i,input:"hidden"}},or={title:"Chrome/Fields/MoneyField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The framework's MoneyField, rendered from a `FormField` built from the story args: a currency and an amount."}}},args:{name:"Price",title:"Price",readOnly:!1,disabled:!1,data:d,value:{Currency:"NZD",Amount:"44.00"}},render:c=>m.jsx(u,{component:p,...c})},r={},e={args:{data:l,value:{Currency:"",Amount:""}}},o={args:{data:y,value:{Currency:"NZD",Amount:"12.50"}}},t={args:{validation:{required:!0},value:{Currency:"NZD",Amount:""}}},n={args:{error:"Currency EUR is not in the list of allowed currencies. Allowed currencies are: NZD, AUD, USD."}},a={args:{readOnly:!0}},tr=["SeveralCurrencies","AnyCurrency","OneCurrency","Required","Invalid","ReadOnly"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

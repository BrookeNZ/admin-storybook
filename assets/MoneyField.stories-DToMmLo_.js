import{j as m}from"./jsx-runtime-u17CrQMm.js";import{F as u}from"./fieldStory-LL9u_DtE.js";import{M as p}from"./MoneyField-ChSsiEYx.js";import"./iframe-BMSGWWAs.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-CCf8N86o.js";import"./fieldProps-DsfWdgO9.js";import"./Textarea-CPguamlk.js";import"./FieldHolder-BPWh7xzu.js";import"./ErrorText-Cx78Md8a.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./iconSizeContext-CL3YO5Ka.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./FieldHolderParts-NJwfit9o.js";import"./Heading-33s2IbqJ.js";import"./Tip-NblT_GNs.js";import"./IconButton-xNvoL6JL.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./Popover-DgB9ut_9.js";import"./Button-BzBhpIhy.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BCxRv_AE.js";import"./useMergedRef-DqgUDf9q.js";import"./AnchoredLayer-C5hzaDO8.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-Bgmk6MpU.js";import"./Group-tSr3iMMj.js";import"./Stack-CsRQMg7M.js";import"./ReadonlyText-Cniipzno.js";const s={id:"Form_EditForm_Price_Amount",name:"Price[Amount]",title:"Amount"},i={id:"Form_EditForm_Price_Currency",name:"Price[Currency]",title:"Currency"},d={amount:s,currency:{...i,input:"select",options:[{value:"NZD",title:"NZD"},{value:"AUD",title:"AUD"},{value:"USD",title:"USD"}]}},l={amount:s,currency:{...i,input:"text"}},y={amount:s,currency:{...i,input:"hidden"}},or={title:"Chrome/Fields/MoneyField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The framework's MoneyField, rendered from a `FormField` built from the story args: a currency and an amount."}}},args:{name:"Price",title:"Price",readOnly:!1,disabled:!1,data:d,value:{Currency:"NZD",Amount:"44.00"}},render:c=>m.jsx(u,{component:p,...c})},r={},e={args:{data:l,value:{Currency:"",Amount:""}}},o={args:{data:y,value:{Currency:"NZD",Amount:"12.50"}}},t={args:{validation:{required:!0},value:{Currency:"NZD",Amount:""}}},n={args:{error:"Currency EUR is not in the list of allowed currencies. Allowed currencies are: NZD, AUD, USD."}},a={args:{readOnly:!0}},tr=["SeveralCurrencies","AnyCurrency","OneCurrency","Required","Invalid","ReadOnly"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

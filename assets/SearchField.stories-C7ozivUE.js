import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r as g}from"./iframe-Bp4XEeWu.js";import{F as S}from"./FieldHolder-BJ80imA6.js";import{S as l}from"./SearchField-BdDCoEBa.js";import"./preload-helper-PPVm8Dsz.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./i18n-gcXbswCU.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./AnchoredLayer-CYGeHMQx.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";const{fn:i}=__STORYBOOK_MODULE_TEST__,Y={title:"SearchField",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"The list view draws its search only as a toolbar icon; the open box is the field control."}}},args:{id:"Form_Ships_search","aria-label":"Search bamboos",placeholder:"Search bamboos",value:"",onChange:i(),onSearch:i(),onClear:i()}},c=({value:e,onChange:d,...m})=>{const[u,h]=g.useState(e);return t.jsx(l,{...m,value:u,onChange:p=>{d(p),h(p)}})},n=e=>t.jsx(c,{...e}),r={render:n},a={render:n,args:{value:"Silverstripe"}},s={render:n,args:{value:"Silverstripe",disabled:!0}},o={args:{id:"pages-search-input","aria-label":void 0,placeholder:void 0},render:e=>t.jsx(S,{id:"pages-search-input",label:"Search pages",labelFor:"pages-search-input",children:t.jsx(c,{...e})})},k=["Empty","WithText","Disabled","WithVisibleLabel"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render,
  args: {
    value: 'Silverstripe'
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render,
  args: {
    value: 'Silverstripe',
    disabled: true
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'pages-search-input',
    'aria-label': undefined,
    placeholder: undefined
  },
  render: args => <FieldHolder id="pages-search-input" label="Search pages" labelFor="pages-search-input">
      <ControlledSearchField {...args} />
    </FieldHolder>
}`,...o.parameters?.docs?.source}}};export{s as Disabled,r as Empty,a as WithText,o as WithVisibleLabel,k as __namedExportsOrder,Y as default};

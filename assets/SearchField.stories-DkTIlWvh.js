import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r as g}from"./iframe-Bv7oeH7y.js";import{F as S}from"./FieldHolder-BAIccFL0.js";import{S as l}from"./SearchField-vi8BseNf.js";import"./preload-helper-PPVm8Dsz.js";import"./ErrorText-C1kFiAgr.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";import"./FieldHolderParts-C-CmIEvP.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./Tip-D0LzvzIX.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./Popover-DtVf0UuB.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./Button-CbTCdts7.js";import"./IconLabel-gM4A6eQb.js";import"./AnchoredLayer-6FJVHbS0.js";import"./useMergedRef-BlCVbb33.js";const{fn:i}=__STORYBOOK_MODULE_TEST__,G={title:"SearchField",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"The list view draws its search only as a toolbar icon; the open box is the field control."}}},args:{id:"Form_Ships_search","aria-label":"Search bamboos",placeholder:"Search bamboos",value:"",onChange:i(),onSearch:i(),onClear:i()}},c=({value:e,onChange:d,...m})=>{const[u,h]=g.useState(e);return t.jsx(l,{...m,value:u,onChange:n=>{d(n),h(n)}})},p=e=>t.jsx(c,{...e}),r={render:p},a={render:p,args:{value:"Silverstripe"}},o={render:p,args:{value:"Silverstripe",disabled:!0}},s={args:{id:"pages-search-input","aria-label":void 0,placeholder:void 0},render:e=>t.jsx(S,{id:"pages-search-input",label:"Search pages",labelFor:"pages-search-input",children:t.jsx(c,{...e})})},I=["Empty","WithText","Disabled","WithVisibleLabel"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render,
  args: {
    value: 'Silverstripe'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render,
  args: {
    value: 'Silverstripe',
    disabled: true
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'pages-search-input',
    'aria-label': undefined,
    placeholder: undefined
  },
  render: args => <FieldHolder id="pages-search-input" label="Search pages" labelFor="pages-search-input">
      <ControlledSearchField {...args} />
    </FieldHolder>
}`,...s.parameters?.docs?.source}}};export{o as Disabled,r as Empty,a as WithText,s as WithVisibleLabel,I as __namedExportsOrder,G as default};

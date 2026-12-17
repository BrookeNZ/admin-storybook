import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r as g}from"./iframe-BMSGWWAs.js";import{F as S}from"./FieldHolder-BPWh7xzu.js";import{S as l}from"./SearchField-BCxRv_AE.js";import"./preload-helper-PPVm8Dsz.js";import"./ErrorText-Cx78Md8a.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./iconSizeContext-CL3YO5Ka.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./FieldHolderParts-NJwfit9o.js";import"./Heading-33s2IbqJ.js";import"./i18n-gcXbswCU.js";import"./Tip-NblT_GNs.js";import"./IconButton-xNvoL6JL.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./Popover-DgB9ut_9.js";import"./Button-BzBhpIhy.js";import"./IconLabel-gM4A6eQb.js";import"./AnchoredLayer-C5hzaDO8.js";import"./useMergedRef-DqgUDf9q.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";const{fn:i}=__STORYBOOK_MODULE_TEST__,G={title:"SearchField",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"The list view draws its search only as a toolbar icon; the open box is the field control."}}},args:{id:"Form_Ships_search","aria-label":"Search bamboos",placeholder:"Search bamboos",value:"",onChange:i(),onSearch:i(),onClear:i()}},c=({value:e,onChange:d,...m})=>{const[u,h]=g.useState(e);return t.jsx(l,{...m,value:u,onChange:n=>{d(n),h(n)}})},p=e=>t.jsx(c,{...e}),r={render:p},a={render:p,args:{value:"Silverstripe"}},o={render:p,args:{value:"Silverstripe",disabled:!0}},s={args:{id:"pages-search-input","aria-label":void 0,placeholder:void 0},render:e=>t.jsx(S,{id:"pages-search-input",label:"Search pages",labelFor:"pages-search-input",children:t.jsx(c,{...e})})},I=["Empty","WithText","Disabled","WithVisibleLabel"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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

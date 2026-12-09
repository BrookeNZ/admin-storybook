import{j as c}from"./jsx-runtime-u17CrQMm.js";import{F as g}from"./fieldStory-DlpAUV58.js";import{S as u}from"./SingleSelectField-DliVjZON.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./TabItem-Ym3CGwx-.js";import"./fieldProps-COVwCESZ.js";import"./Textarea-gZx1Lwxu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";import"./Select-2T9y2H9N.js";const{expect:d}=__STORYBOOK_MODULE_TEST__,J={title:"Chrome/Fields/SingleSelectField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `SingleSelectField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:i=>c.jsx(g,{component:u,...i})},m="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",e=[{value:"Page",label:"Page"},{value:"BlogPage",label:"Blog"},{value:"RedirectorPage",label:"Redirector page"},{value:"VirtualPage",label:"Virtual page",disabled:!0}],r={args:{name:"ClassName",title:"Page type",source:e,value:"Page"}},t={args:{name:"ClassName",title:"Page type",source:e,value:"",emptyOption:"Choose a page type"}},o={args:{name:"ClassName",title:"Page type",source:e,value:"",emptyOption:"Choose a page type",error:"Choose a page type"}},s={args:{name:"ClassName",title:"Page type",source:e,value:"Page",disabled:!0}},n={args:{name:"ClassName",title:"Page type",source:e,value:"Page",readOnly:!0}},l={args:{name:"ClassName",title:m,source:[{value:"long",label:m},...e],value:"long",description:m}},p={args:{name:"ClassName",title:"Page type",source:e,value:"",emptyOption:"Choose a page type",validation:{required:!0}},play:async({canvas:i})=>{await d(i.getByRole("combobox")).toBeRequired()}},y=[{value:"North Island",label:"North Island",options:[{value:"auckland",title:"Auckland"},{value:"wellington",title:"Wellington"}]},{value:"South Island",label:"South Island",options:[{value:"canterbury",title:"Canterbury"},{value:"otago",title:"Otago",disabled:!0}]}],a={args:{name:"Region",title:"Region",source:y,value:"wellington",emptyOption:"Choose a region"}},Q=["Default","EmptyOption","Invalid","Disabled","ReadOnly","LongText","Required","Grouped"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: 'Page'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: '',
    emptyOption: 'Choose a page type'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: '',
    emptyOption: 'Choose a page type',
    error: 'Choose a page type'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: 'Page',
    disabled: true
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: 'Page',
    readOnly: true
  }
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: longText,
    source: [{
      value: 'long',
      label: longText
    }, ...pageTypes],
    value: 'long',
    description: longText
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: '',
    emptyOption: 'Choose a page type',
    validation: {
      required: true
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('combobox')).toBeRequired();
  }
}`,...p.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Region',
    title: 'Region',
    source: regions,
    value: 'wellington',
    emptyOption: 'Choose a region'
  }
}`,...a.parameters?.docs?.source},description:{story:"The framework's GroupedDropdownField, whose groups the admin sends as source entries with `options`.",...a.parameters?.docs?.description}}};export{r as Default,s as Disabled,t as EmptyOption,a as Grouped,o as Invalid,l as LongText,n as ReadOnly,p as Required,Q as __namedExportsOrder,J as default};

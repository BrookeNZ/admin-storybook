import{j as l}from"./jsx-runtime-u17CrQMm.js";import{F as m}from"./fieldStory-DlpAUV58.js";import{O as d}from"./OptionsetField-9uKG9UpH.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./TabItem-Ym3CGwx-.js";import"./fieldProps-COVwCESZ.js";import"./Textarea-gZx1Lwxu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";import"./RadioGroup-CYw8r4I-.js";const{expect:c}=__STORYBOOK_MODULE_TEST__,z={title:"Chrome/Fields/OptionsetField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `OptionsetField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:e=>l.jsx(m,{component:d,...e})},p="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",a=[{value:"Anyone",label:"Anyone"},{value:"LoggedInUsers",label:"Logged-in users"},{value:"OnlyTheseUsers",label:"Only these groups (choose from list)"},{value:"Inherit",label:"Inherit from parent page",disabled:!0}],o={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"Anyone"}},r={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"Anyone",description:"Applies to the draft and live site"}},t={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"",error:"Choose who can view this page"},play:async({canvas:e})=>{await c(e.getByRole("radiogroup")).toBeInvalid(),await c(e.getByRole("radiogroup")).toHaveAccessibleDescription("Choose who can view this page")}},n={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"Anyone",disabled:!0}},s={args:{name:"CanViewType",title:p,source:[{value:"long",label:p},...a],value:"long",description:p}},i={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"",validation:{required:!0}},play:async({canvas:e})=>{await c(e.getByRole("radiogroup")).toBeRequired()}},G=["Default","WithDescription","Invalid","Disabled","LongText","Required"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: 'Anyone'
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: 'Anyone',
    description: 'Applies to the draft and live site'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: '',
    error: 'Choose who can view this page'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('radiogroup')).toBeInvalid();
    await expect(canvas.getByRole('radiogroup')).toHaveAccessibleDescription('Choose who can view this page');
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: 'Anyone',
    disabled: true
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: longText,
    source: [{
      value: 'long',
      label: longText
    }, ...access],
    value: 'long',
    description: longText
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: '',
    validation: {
      required: true
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('radiogroup')).toBeRequired();
  }
}`,...i.parameters?.docs?.source}}};export{o as Default,n as Disabled,t as Invalid,s as LongText,i as Required,r as WithDescription,G as __namedExportsOrder,z as default};

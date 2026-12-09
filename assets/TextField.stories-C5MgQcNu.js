import{j as l}from"./jsx-runtime-u17CrQMm.js";import{F as d}from"./fieldStory-DlpAUV58.js";import{T as g}from"./TabItem-Ym3CGwx-.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./fieldProps-COVwCESZ.js";import"./Textarea-gZx1Lwxu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";const{expect:h}=__STORYBOOK_MODULE_TEST__,H={title:"Chrome/Fields/TextField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `TextField` adapter, rendered from a `FormField` built from the story args. A `Textarea` when `rows` is above 1, as for the framework's TextareaField. The design has no textarea of its own."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:u=>l.jsx(d,{component:g,...u})},e="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",r={args:{value:"About us"}},a={},t={args:{value:"About us",description:"Shown in the site tree and the browser tab"}},o={args:{value:"",error:"Page name is required"}},s={args:{value:"About us",disabled:!0}},n={args:{value:"About us",readOnly:!0}},i={args:{name:"MenuTitle",title:"Navigation label",value:"About",maxLength:20}},m={args:{value:e,title:e,description:e,error:e}},c={args:{name:"URLSegment",title:"URL segment",value:"about-us",data:{tip:{content:"Only lower case letters, numbers and hyphens; spaces become hyphens when you save",importance:"normal"}}}},p={args:{value:"",validation:{required:!0}},play:async({canvas:u})=>{await h(u.getByRole("textbox")).toBeRequired()}},J=["Default","Empty","WithDescription","Invalid","Disabled","ReadOnly","MaxLength","LongText","WithTip","Required"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'About us'
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'About us',
    description: 'Shown in the site tree and the browser tab'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: '',
    error: 'Page name is required'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'About us',
    disabled: true
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'About us',
    readOnly: true
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'MenuTitle',
    title: 'Navigation label',
    value: 'About',
    maxLength: 20
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    value: longText,
    title: longText,
    description: longText,
    error: longText
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'URLSegment',
    title: 'URL segment',
    value: 'about-us',
    data: {
      tip: {
        content: 'Only lower case letters, numbers and hyphens; spaces become hyphens when you save',
        importance: 'normal'
      }
    }
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    value: '',
    validation: {
      required: true
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('textbox')).toBeRequired();
  }
}`,...p.parameters?.docs?.source}}};export{r as Default,s as Disabled,a as Empty,o as Invalid,m as LongText,i as MaxLength,n as ReadOnly,p as Required,t as WithDescription,c as WithTip,J as __namedExportsOrder,H as default};

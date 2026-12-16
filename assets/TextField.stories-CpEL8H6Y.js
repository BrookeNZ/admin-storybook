import{j as l}from"./jsx-runtime-u17CrQMm.js";import{F as d}from"./fieldStory-CJZNXEIv.js";import{T as g}from"./TabItem-BCYR6jHJ.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-jW3hxIia.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-DOYmpj5P.js";const{expect:h}=__STORYBOOK_MODULE_TEST__,$={title:"Chrome/Fields/TextField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `TextField` adapter, rendered from a `FormField` built from the story args. A `Textarea` when `rows` is above 1, as for the framework's TextareaField. The design has no textarea of its own."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:u=>l.jsx(d,{component:g,...u})},e="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",r={args:{value:"About us"}},a={},t={args:{value:"About us",description:"Shown in the site tree and the browser tab"}},o={args:{value:"",error:"Page name is required"}},s={args:{value:"About us",disabled:!0}},n={args:{value:"About us",readOnly:!0}},i={args:{name:"MenuTitle",title:"Navigation label",value:"About",maxLength:20}},m={args:{value:e,title:e,description:e,error:e}},p={args:{name:"URLSegment",title:"URL segment",value:"about-us",data:{tip:{content:"Only lower case letters, numbers and hyphens; spaces become hyphens when you save",importance:"normal"}}}},c={args:{value:"",validation:{required:!0}},play:async({canvas:u})=>{await h(u.getByRole("textbox")).toBeRequired()}},ee=["Default","Empty","WithDescription","Invalid","Disabled","ReadOnly","MaxLength","LongText","WithTip","Required"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};export{r as Default,s as Disabled,a as Empty,o as Invalid,m as LongText,i as MaxLength,n as ReadOnly,c as Required,t as WithDescription,p as WithTip,ee as __namedExportsOrder,$ as default};

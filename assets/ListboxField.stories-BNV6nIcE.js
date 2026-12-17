import{j as a}from"./jsx-runtime-u17CrQMm.js";import{F as i}from"./fieldStory-DEnOgTqR.js";import{L as s}from"./ListboxField-C7UlL8tl.js";import"./iframe-DttwC-UU.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BYoTlm-X.js";import"./fieldProps-DyLbL8hW.js";import"./Textarea-CdW-swxJ.js";import"./FieldHolder-rZWvDZX7.js";import"./ErrorText-Df6ODFER.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-DAHDVJin.js";import"./FieldHolderParts-DNxcW067.js";import"./Heading-33s2IbqJ.js";import"./Tip-DcSM75h-.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./linkContext-A2A3d-RT.js";import"./children-PqTsRWE8.js";import"./Popover-BNspI00w.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-D-q73R60.js";import"./useMergedRef-CPIhMyKO.js";import"./AnchoredLayer-Q7oerUGa.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-1I2xxCMA.js";import"./Combobox-DCslIIzU.js";import"./StatusMessage-D6vnG0qi.js";import"./focusable-A9QzpVbx.js";import"./Tag-Bn5QvTgN.js";const{expect:p}=__STORYBOOK_MODULE_TEST__,W={title:"Chrome/Fields/ListboxField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `ListboxField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:t=>a.jsx(i,{component:s,...t})},o=[{value:1,label:"Administrators"},{value:2,label:"Content authors"},{value:3,label:"Editors"},{value:4,label:"Reviewers",disabled:!0}],r={args:{name:"DirectGroups",title:"Groups",source:o,value:[1,3],attributes:{"data-placeholder":"Add group"}}},e={args:{name:"DirectGroups",title:"Groups",source:o,value:[],attributes:{"data-placeholder":"Add group"},validation:{required:!0}},play:async({canvas:t})=>{await p(t.getByRole("combobox")).toBeRequired()}},X=["Default","Required"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'DirectGroups',
    title: 'Groups',
    source: groups,
    value: [1, 3],
    attributes: {
      'data-placeholder': 'Add group'
    }
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'DirectGroups',
    title: 'Groups',
    source: groups,
    value: [],
    attributes: {
      'data-placeholder': 'Add group'
    },
    validation: {
      required: true
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('combobox')).toBeRequired();
  }
}`,...e.parameters?.docs?.source}}};export{r as Default,e as Required,X as __namedExportsOrder,W as default};

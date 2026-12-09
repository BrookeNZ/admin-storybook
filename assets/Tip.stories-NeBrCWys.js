import{T as a}from"./Tip-DgPJQkQZ.js";import"./jsx-runtime-u17CrQMm.js";import"./i18n-gcXbswCU.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./linkContext-CBN41KYV.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";const U={title:"Tip",component:a,tags:["autodocs"],parameters:{docs:{description:{component:"The legacy title tip. FieldHolder draws one after the label from its `labelTip` (see FieldHolder, WithLabelTip). The panel opens above the button, so the stories leave room over it."}},layout:"centered"},args:{id:"FieldHolder-Form_EditForm_URLSegment-titleTip-tip",fieldLabel:"URL segment",children:"Only lower case letters, numbers and hyphens; spaces become hyphens when you save"}},e={},t={play:async({canvas:o,userEvent:s})=>{await s.click(o.getByRole("button",{name:"Tip for URL segment"}))}},r={args:{children:"The last part of the page address, after the address of the page it sits under. Changing it creates a redirect from the old address, so links to the old address keep working for as long as the redirect exists."},play:async({canvas:o,userEvent:s})=>{await s.click(o.getByRole("button",{name:"Tip for URL segment"}))}},F=["Closed","Open","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Tip for URL segment'
    }));
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'The last part of the page address, after the address of the page it sits under. Changing it creates a redirect from the old address, so links to the old address keep working for as long as the redirect exists.'
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Tip for URL segment'
    }));
  }
}`,...r.parameters?.docs?.source}}};export{e as Closed,r as LongText,t as Open,F as __namedExportsOrder,U as default};

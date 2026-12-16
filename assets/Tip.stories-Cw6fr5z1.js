import{T as a}from"./Tip-D0LzvzIX.js";import"./jsx-runtime-u17CrQMm.js";import"./i18n-gcXbswCU.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-C-CmIEvP.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./iconSizeContext-VsZGM_cU.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./Popover-DtVf0UuB.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./Button-CbTCdts7.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-vi8BseNf.js";import"./useMergedRef-BlCVbb33.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-6FJVHbS0.js";const S={title:"Tip",component:a,tags:["autodocs"],parameters:{docs:{description:{component:"The legacy title tip. FieldHolder draws one after the label from its `labelTip` (see FieldHolder, WithLabelTip). The panel opens above the button, so the stories leave room over it."}},layout:"centered"},args:{id:"FieldHolder-Form_EditForm_URLSegment-titleTip-tip",fieldLabel:"URL segment",children:"Only lower case letters, numbers and hyphens; spaces become hyphens when you save"}},e={},t={play:async({canvas:o,userEvent:s})=>{await s.click(o.getByRole("button",{name:"Tip for URL segment"}))}},r={args:{children:"The last part of the page address, after the address of the page it sits under. Changing it creates a redirect from the old address, so links to the old address keep working for as long as the redirect exists."},play:async({canvas:o,userEvent:s})=>{await s.click(o.getByRole("button",{name:"Tip for URL segment"}))}},_=["Closed","Open","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};export{e as Closed,r as LongText,t as Open,_ as __namedExportsOrder,S as default};

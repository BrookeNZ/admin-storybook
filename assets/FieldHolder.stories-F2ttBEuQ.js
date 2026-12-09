import{j as e}from"./jsx-runtime-u17CrQMm.js";import{F as f}from"./fieldLayoutContext-Cmi6fAri.js";import{S as F}from"./Stack-O704Rvb4.js";import{d as x}from"./describedBy-C2HmAjFO.js";import{F as s}from"./FieldHolder-BJ80imA6.js";import{F as b}from"./FieldHolderParts-BFI2loQa.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./classNames-CN4lTu6a.js";import"./ErrorText-BN8P-Ppc.js";import"./Tip-DgPJQkQZ.js";import"./i18n-gcXbswCU.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-dDnTHWTD.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";const o={id:"Form_EditForm_URLSegment",holderId:"Form_EditForm_URLSegment_Holder",label:"URL segment"},z={title:"FieldHolder",component:s,tags:["autodocs"],args:{...o,labelFor:o.id,children:null}},_=r=>e.jsx("input",{className:"admin-field__control",id:r.id,type:"text",defaultValue:"about-us","aria-invalid":r.error?!0:void 0,"aria-describedby":x(r)}),t=r=>e.jsx(s,{...r,children:e.jsx(_,{...r})}),n={render:t},d={args:{description:"The last part of the page address, after the parent page"},render:t},i={args:{error:"Another page already uses this URL segment"},render:t},l={args:{labelTip:{content:"Only lower case letters, numbers and hyphens; spaces become hyphens when you save"}},render:t},m={args:{rightLabel:"Shown after the parent page's address"},render:t},c={args:{id:"Form_EditForm_ShowInMenus",holderId:"Form_EditForm_ShowInMenus_Holder",label:"Show in menus?",labelFor:"Form_EditForm_ShowInMenus",inline:!0},render:r=>e.jsx(s,{...r,children:e.jsx("input",{className:"admin-field__check",id:r.id,type:"checkbox",defaultChecked:!0})})},p={args:{id:"Form_EditForm_Colour",holderId:"Form_EditForm_Colour_Holder",label:"Colour",labelFor:void 0,labelId:"Form_EditForm_Colour_Label"},render:r=>e.jsx(s,{...r,children:e.jsxs("div",{role:"radiogroup","aria-labelledby":r.labelId,children:[e.jsxs("label",{children:[e.jsx("input",{className:"admin-field__check",type:"radio",name:"Colour",defaultChecked:!0})," Green"]}),e.jsxs("label",{children:[e.jsx("input",{className:"admin-field__check",type:"radio",name:"Colour"})," Blue"]})]})})},h={args:{label:"",labelFor:void 0},render:r=>e.jsx(s,{...r,children:e.jsx("input",{className:"admin-field__control",id:r.id,type:"text","aria-label":"URL segment",defaultValue:"about-us"})})},u={args:{label:"The address this page answers to, after the address of the page it sits under in the site tree",description:"Changing it creates a redirect from the old address, so links to the old address keep working; links in printed material or emails rely on that redirect for as long as it exists.",error:"Another page under the same parent already uses this URL segment; choose a different one or move one of the two pages"},render:t},g={render:r=>e.jsx(F,{spacing:3,children:["none","sm","md"].map(a=>e.jsxs(f,{value:{inset:a},children:[e.jsx(s,{...r,id:`${o.id}_${a}`,holderId:`${o.holderId}_${a}`,label:`Inset ${a}`,labelFor:`${o.id}_${a}`,children:e.jsx(_,{...r,id:`${o.id}_${a}`})}),e.jsx(b,{as:"p",children:"An inset box, padded to the fields"}),e.jsx(b,{as:"p",edge:"margin",children:"An offset box, whose edge meets the controls"})]},a))})},J=["Default","WithDescription","WithError","WithLabelTip","WithRightLabel","Inline","LabelledByLabelId","NoTitle","LongText","Insets"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    description: 'The last part of the page address, after the parent page'
  },
  render
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Another page already uses this URL segment'
  },
  render
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    labelTip: {
      content: 'Only lower case letters, numbers and hyphens; spaces become hyphens when you save'
    }
  },
  render
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    rightLabel: 'Shown after the parent page\\'s address'
  },
  render
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_ShowInMenus',
    holderId: 'Form_EditForm_ShowInMenus_Holder',
    label: 'Show in menus?',
    labelFor: 'Form_EditForm_ShowInMenus',
    inline: true
  },
  render: args => <FieldHolder {...args}>
      <input className="admin-field__check" id={args.id} type="checkbox" defaultChecked />
    </FieldHolder>
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_Colour',
    holderId: 'Form_EditForm_Colour_Holder',
    label: 'Colour',
    labelFor: undefined,
    labelId: 'Form_EditForm_Colour_Label'
  },
  render: args => <FieldHolder {...args}>
      <div role="radiogroup" aria-labelledby={args.labelId}>
        <label>
          <input className="admin-field__check" type="radio" name="Colour" defaultChecked /> Green
        </label>
        <label>
          <input className="admin-field__check" type="radio" name="Colour" /> Blue
        </label>
      </div>
    </FieldHolder>
}`,...p.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: '',
    labelFor: undefined
  },
  render: args => <FieldHolder {...args}>
      <input className="admin-field__control" id={args.id} type="text" aria-label="URL segment" defaultValue="about-us" />
    </FieldHolder>
}`,...h.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'The address this page answers to, after the address of the page it sits under in the site tree',
    description: 'Changing it creates a redirect from the old address, so links to the old address keep working; links in printed material or emails rely on that redirect for as long as it exists.',
    error: 'Another page under the same parent already uses this URL segment; choose a different one or move one of the two pages'
  },
  render
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={3}>
      {(['none', 'sm', 'md'] as const).map(inset => <FieldLayoutContext key={inset} value={{
      inset
    }}>
          <FieldHolder {...args} id={\`\${field.id}_\${inset}\`} holderId={\`\${field.holderId}_\${inset}\`} label={\`Inset \${inset}\`} labelFor={\`\${field.id}_\${inset}\`}>
            <TextControl {...args} id={\`\${field.id}_\${inset}\`} />
          </FieldHolder>
          <FieldInset as="p">An inset box, padded to the fields</FieldInset>
          <FieldInset as="p" edge="margin">
            An offset box, whose edge meets the controls
          </FieldInset>
        </FieldLayoutContext>)}
    </Stack>
}`,...g.parameters?.docs?.source}}};export{n as Default,c as Inline,g as Insets,p as LabelledByLabelId,u as LongText,h as NoTitle,d as WithDescription,i as WithError,l as WithLabelTip,m as WithRightLabel,J as __namedExportsOrder,z as default};

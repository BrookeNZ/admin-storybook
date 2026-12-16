import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as L}from"./iframe-CE24dKuq.js";import{B as j}from"./Button-BinR433a.js";import{T as k}from"./Text-DrCnfOFi.js";import{D as w}from"./Dialog-CWnD6mHk.js";import{T as _}from"./Tabs-B1pwk3ZI.js";import{F as O}from"./fieldLayoutContext-sbvHYxYV.js";import{H as n}from"./heldControls-Ctbv8bac.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CEAqKKiq.js";import"./classNames-CN4lTu6a.js";import"./Alert-RGAl7-Hk.js";import"./NoticeShell-Cbys2q40.js";import"./IconButton-BlRm007J.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./tabStripRuleContext-DwX1YvgE.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Popover-BTfaFA1g.js";import"./SearchField-RvR-AcGZ.js";import"./FieldHolderParts-lsjlDX1u.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./TabStrip-CC28zYPA.js";import"./Checkbox-CQ6WlG8K.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./Tip-Cfd5AjTX.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-DOYmpj5P.js";const{fn:A}=__STORYBOOK_MODULE_TEST__,Te={title:"Dialog",component:w,tags:["autodocs"],parameters:{docs:{description:{component:"Each story opens from its button; the canvas opens it for you."}}},args:{open:!1,onClose:A(),heading:"Archive this page?",description:"Archiving removes the page from the live site and the site tree. You can restore it from the archive."}},a=({confirm:e="Archive",tone:d,onClose:C,...H})=>{const[B,W]=L.useState(H.open),T=()=>{C(),W(!1)};return r.jsxs(r.Fragment,{children:[r.jsx(j,{onClick:()=>W(!0),children:"Open dialog"}),r.jsx(w,{...H,open:B,onClose:T,footer:e!==null&&r.jsxs(r.Fragment,{children:[r.jsx(j,{"data-autofocus":d==="danger"||void 0,onClick:T,children:"Cancel"}),r.jsx(j,{variant:"primary",tone:d,onClick:T,children:e})]})})]})},o=async({canvas:e,userEvent:d})=>{await d.click(e.getByRole("button",{name:"Open dialog"})),await e.findByRole("dialog")},c={render:e=>r.jsx(a,{...e}),play:o},p={args:{heading:"Delete 3 files?",description:"The files are removed from every page that uses them. This cannot be undone."},render:e=>r.jsx(a,{...e,confirm:"Delete",tone:"danger"}),play:o},i={args:{alert:"The page could not be archived because it has unpublished child pages."},render:e=>r.jsx(a,{...e}),play:o},s={args:{heading:"Rename folder",description:void 0,children:r.jsx(n,{name:"Name",label:"Folder name",defaultValue:"Uploads"})},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},m={args:{...i.args,closeButton:!1},render:e=>r.jsx(a,{...e}),play:o},g={args:{...s.args,closeButton:!1},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},u={args:{...s.args,flush:!0},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},h={args:{heading:"Insert link",description:void 0,focusHeading:!0,children:r.jsx(k,{children:"Loading the link options"})},render:e=>r.jsx(a,{...e,confirm:"Insert"}),play:o},f={args:{heading:"Keyboard shortcuts",description:"Press Escape to close this dialog."},render:e=>r.jsx(a,{...e,confirm:null}),play:o},I=[{value:"Form_FolderForm_Details",label:"Details"},{value:"Form_FolderForm_Permissions",label:"Permissions"}],t={args:{heading:"New folder",description:void 0,flush:!0,headerDivider:!1,children:r.jsx(O,{value:{inset:"md"},children:r.jsx(_,{items:I,renderPanel:({value:e})=>e==="Form_FolderForm_Details"?r.jsx(n,{name:"Name",label:"Folder name"}):r.jsx(n,{name:"CanViewType",label:"Who can view this folder?"})})})},render:e=>r.jsx(a,{...e,confirm:"Create"}),play:o},D={args:{...s.args,headerDivider:!1,footerDivider:!1},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},v={args:{...s.args,footerDivider:!1},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},y={args:{...s.args,headerDivider:!1},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},x={args:{closeButton:!1},render:e=>r.jsx(a,{...e}),play:o},l={args:{heading:'Archive "Our guides to growing clumping and running bamboo in small city gardens" and its 12 child pages?',description:"Archiving removes the page and every page below it from the live site and the site tree. Links to these pages from other pages will break until you restore them from the archive, and any redirects that point at them will stop working."},render:e=>r.jsx(a,{...e}),play:o},b={args:{...l.args,closeButton:!1},render:e=>r.jsx(a,{...e}),play:o},F={args:{size:"sm",heading:"Discard changes?",description:"Your unsaved changes to this page will be lost."},render:e=>r.jsx(a,{...e,confirm:"Discard",tone:"danger"}),play:o},S={args:{size:"lg",heading:"Edit link",description:void 0,children:r.jsxs(r.Fragment,{children:[r.jsx(n,{name:"Title",label:"Link text",defaultValue:"Contact us"}),r.jsx(n,{name:"URL",label:"URL",defaultValue:"https://www.example.com/contact-us/"}),r.jsx(n,{name:"Description",label:"Description",defaultValue:"Opens the contact form for the nursery office"})]})},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},je=["Default","Destructive","WithAlert","WithForm","WithAlertWithoutCloseButton","WithFormWithoutCloseButton","Flush","FocusHeading","NoFooter","WithTabs","WithoutDividers","WithoutFooterDivider","FooterDividerOnly","WithoutCloseButton","LongText","LongTextWithoutCloseButton","Small","Large"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Delete 3 files?',
    description: 'The files are removed from every page that uses them. This cannot be undone.'
  },
  render: args => <DialogHost {...args} confirm="Delete" tone="danger" />,
  play: openDialog
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    alert: 'The page could not be archived because it has unpublished child pages.'
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Rename folder',
    description: undefined,
    children: <HeldTextInput name="Name" label="Folder name" defaultValue="Uploads" />
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithAlert.args,
    closeButton: false
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    closeButton: false
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    flush: true
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Insert link',
    description: undefined,
    focusHeading: true,
    children: <Text>Loading the link options</Text>
  },
  render: args => <DialogHost {...args} confirm="Insert" />,
  play: openDialog
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Keyboard shortcuts',
    description: 'Press Escape to close this dialog.'
  },
  render: args => <DialogHost {...args} confirm={null} />,
  play: openDialog
}`,...f.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'New folder',
    description: undefined,
    flush: true,
    headerDivider: false,
    children: <FieldLayoutContext value={{
      inset: 'md'
    }}>
        <Tabs items={folderTabs} renderPanel={({
        value
      }) => value === 'Form_FolderForm_Details' ? <HeldTextInput name="Name" label="Folder name" /> : <HeldTextInput name="CanViewType" label="Who can view this folder?" />} />
      </FieldLayoutContext>
  },
  render: args => <DialogHost {...args} confirm="Create" />,
  play: openDialog
}`,...t.parameters?.docs?.source},description:{story:'The shape of the Files "New folder" form: a flush body whose tab strip spans the dialog, with no rule under the title.',...t.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    headerDivider: false,
    footerDivider: false
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...D.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    footerDivider: false
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...v.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    headerDivider: false
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    closeButton: false
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...x.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Archive "Our guides to growing clumping and running bamboo in small city gardens" and its 12 child pages?',
    description: 'Archiving removes the page and every page below it from the live site and the site tree. Links to these pages from other pages will break until you restore them from the archive, and any redirects that point at them will stop working.'
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...l.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...LongText.args,
    closeButton: false
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...b.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    heading: 'Discard changes?',
    description: 'Your unsaved changes to this page will be lost.'
  },
  render: args => <DialogHost {...args} confirm="Discard" tone="danger" />,
  play: openDialog
}`,...F.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    heading: 'Edit link',
    description: undefined,
    children: <>
        <HeldTextInput name="Title" label="Link text" defaultValue="Contact us" />
        <HeldTextInput name="URL" label="URL" defaultValue="https://www.example.com/contact-us/" />
        <HeldTextInput name="Description" label="Description" defaultValue="Opens the contact form for the nursery office" />
      </>
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...S.parameters?.docs?.source}}};export{c as Default,p as Destructive,u as Flush,h as FocusHeading,y as FooterDividerOnly,S as Large,l as LongText,b as LongTextWithoutCloseButton,f as NoFooter,F as Small,i as WithAlert,m as WithAlertWithoutCloseButton,s as WithForm,g as WithFormWithoutCloseButton,t as WithTabs,x as WithoutCloseButton,D as WithoutDividers,v as WithoutFooterDivider,je as __namedExportsOrder,Te as default};

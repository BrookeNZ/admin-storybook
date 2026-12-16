import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as B}from"./iframe-Bv7oeH7y.js";import{B as T}from"./Button-CbTCdts7.js";import{T as k}from"./Text-DrCnfOFi.js";import{D as W}from"./Dialog-Byt-WXj_.js";import{T as _}from"./Tabs-CeTftb81.js";import{F as O}from"./fieldLayoutContext-BBKhhnUz.js";import{H as t}from"./heldControls-C2PlCRHI.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-VsZGM_cU.js";import"./classNames-CN4lTu6a.js";import"./Alert-z0IWrGxb.js";import"./NoticeShell-FQcRfId9.js";import"./IconButton-CHk2k8N2.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./tabStripRuleContext-KvgOWLDZ.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./Popover-DtVf0UuB.js";import"./SearchField-vi8BseNf.js";import"./FieldHolderParts-C-CmIEvP.js";import"./useMergedRef-BlCVbb33.js";import"./AnchoredLayer-6FJVHbS0.js";import"./TabStrip-CzV4-E7z.js";import"./Checkbox-DSJxByT2.js";import"./FieldHolder-BAIccFL0.js";import"./ErrorText-C1kFiAgr.js";import"./Tip-D0LzvzIX.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-ibR_00l6.js";const{fn:A}=__STORYBOOK_MODULE_TEST__,Se={title:"Dialog",component:W,tags:["autodocs"],parameters:{docs:{description:{component:"Each story opens from its button; the canvas opens it for you."}}},args:{open:!1,onClose:A(),heading:"Archive this page?",description:"Archiving removes the page from the live site and the site tree. You can restore it from the archive."}},a=({actionLabel:e="Archive",tone:d,onClose:w,...j})=>{const[C,H]=B.useState(j.open),S=()=>{w(),H(!1)};return r.jsxs(r.Fragment,{children:[r.jsx(T,{onClick:()=>H(!0),children:"Open dialog"}),r.jsx(W,{...j,open:C,onClose:S,footer:e!==null&&r.jsxs(r.Fragment,{children:[r.jsx(T,{"data-autofocus":d==="danger"||void 0,onClick:S,children:"Cancel"}),r.jsx(T,{variant:"primary",tone:d,onClick:S,children:e})]})})]})},o=async({canvas:e,userEvent:d})=>{await d.click(e.getByRole("button",{name:"Open dialog"})),await e.findByRole("dialog")},c={render:e=>r.jsx(a,{...e}),play:o},p={args:{heading:"Delete 3 files?",description:"The files are removed from every page that uses them. This cannot be undone."},render:e=>r.jsx(a,{...e,actionLabel:"Delete",tone:"danger"}),play:o},i={args:{alert:"The page could not be archived because it has unpublished child pages."},render:e=>r.jsx(a,{...e}),play:o},s={args:{heading:"Rename folder",description:void 0,children:r.jsx(t,{name:"Name",label:"Folder name",defaultValue:"Uploads"})},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},g={args:{...i.args,closeButton:!1},render:e=>r.jsx(a,{...e}),play:o},m={args:{...s.args,closeButton:!1},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},u={args:{...s.args,flush:!0},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},h={args:{heading:"Insert link",description:void 0,focusHeading:!0,children:r.jsx(k,{children:"Loading the link options"})},render:e=>r.jsx(a,{...e,actionLabel:"Insert"}),play:o},f={args:{heading:"Keyboard shortcuts",description:"Press Escape to close this dialog."},render:e=>r.jsx(a,{...e,actionLabel:null}),play:o},I=[{value:"Form_FolderForm_Details",label:"Details"},{value:"Form_FolderForm_Permissions",label:"Permissions"}],n={args:{heading:"New folder",description:void 0,flush:!0,headerDivider:!1,children:r.jsx(O,{value:{inset:"md"},children:r.jsx(_,{items:I,renderPanel:({value:e})=>e==="Form_FolderForm_Details"?r.jsx(t,{name:"Name",label:"Folder name"}):r.jsx(t,{name:"CanViewType",label:"Who can view this folder?"})})})},render:e=>r.jsx(a,{...e,actionLabel:"Create"}),play:o},D={args:{...s.args,headerDivider:!1,footerDivider:!1},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},v={args:{...s.args,footerDivider:!1},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},b={args:{...s.args,headerDivider:!1},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},y={args:{closeButton:!1},render:e=>r.jsx(a,{...e}),play:o},l={args:{heading:'Archive "Our guides to growing clumping and running bamboo in small city gardens" and its 12 child pages?',description:"Archiving removes the page and every page below it from the live site and the site tree. Links to these pages from other pages will break until you restore them from the archive, and any redirects that point at them will stop working."},render:e=>r.jsx(a,{...e}),play:o},x={args:{...l.args,closeButton:!1},render:e=>r.jsx(a,{...e}),play:o},L={args:{size:"sm",heading:"Discard changes?",description:"Your unsaved changes to this page will be lost."},render:e=>r.jsx(a,{...e,actionLabel:"Discard",tone:"danger"}),play:o},F={args:{size:"lg",heading:"Edit link",description:void 0,children:r.jsxs(r.Fragment,{children:[r.jsx(t,{name:"Title",label:"Link text",defaultValue:"Contact us"}),r.jsx(t,{name:"URL",label:"URL",defaultValue:"https://www.example.com/contact-us/"}),r.jsx(t,{name:"Description",label:"Description",defaultValue:"Opens the contact form for the nursery office"})]})},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},Te=["Default","Destructive","WithAlert","WithForm","WithAlertWithoutCloseButton","WithFormWithoutCloseButton","Flush","FocusHeading","NoFooter","WithTabs","WithoutDividers","WithoutFooterDivider","FooterDividerOnly","WithoutCloseButton","LongText","LongTextWithoutCloseButton","Small","Large"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Delete 3 files?',
    description: 'The files are removed from every page that uses them. This cannot be undone.'
  },
  render: args => <DialogHost {...args} actionLabel="Delete" tone="danger" />,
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
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...s.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithAlert.args,
    closeButton: false
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...g.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    closeButton: false
  },
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    flush: true
  },
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Insert link',
    description: undefined,
    focusHeading: true,
    children: <Text>Loading the link options</Text>
  },
  render: args => <DialogHost {...args} actionLabel="Insert" />,
  play: openDialog
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Keyboard shortcuts',
    description: 'Press Escape to close this dialog.'
  },
  render: args => <DialogHost {...args} actionLabel={null} />,
  play: openDialog
}`,...f.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
  render: args => <DialogHost {...args} actionLabel="Create" />,
  play: openDialog
}`,...n.parameters?.docs?.source},description:{story:'The shape of the Files "New folder" form: a flush body whose tab strip spans the dialog, with no rule under the title.',...n.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    headerDivider: false,
    footerDivider: false
  },
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...D.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    footerDivider: false
  },
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...v.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    headerDivider: false
  },
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    closeButton: false
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...y.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Archive "Our guides to growing clumping and running bamboo in small city gardens" and its 12 child pages?',
    description: 'Archiving removes the page and every page below it from the live site and the site tree. Links to these pages from other pages will break until you restore them from the archive, and any redirects that point at them will stop working.'
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...l.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...LongText.args,
    closeButton: false
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...x.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    heading: 'Discard changes?',
    description: 'Your unsaved changes to this page will be lost.'
  },
  render: args => <DialogHost {...args} actionLabel="Discard" tone="danger" />,
  play: openDialog
}`,...L.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...F.parameters?.docs?.source}}};export{c as Default,p as Destructive,u as Flush,h as FocusHeading,b as FooterDividerOnly,F as Large,l as LongText,x as LongTextWithoutCloseButton,f as NoFooter,L as Small,i as WithAlert,g as WithAlertWithoutCloseButton,s as WithForm,m as WithFormWithoutCloseButton,n as WithTabs,y as WithoutCloseButton,D as WithoutDividers,v as WithoutFooterDivider,Te as __namedExportsOrder,Se as default};

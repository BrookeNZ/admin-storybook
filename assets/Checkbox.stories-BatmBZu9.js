import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as k}from"./iframe-DqrstsPW.js";import{C as b}from"./Checkbox-CAlaWl19.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldHolder-BLXIj-E4.js";import"./ErrorText-DNvNbdv_.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./FieldHolderParts-BcMHbRsv.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./Popover-DolNIVHu.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-7MyBOxfD.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";const Z={title:"Checkbox",tags:["autodocs"],parameters:{docs:{description:{component:"A plain control that a field renders, in a form, a dialog or a panel."}}}},t=({initial:r=!1,...a})=>{const[s,i]=k.useState(r);return e.jsx(b,{id:"Form_Dialog_ShowInMenus",label:"Show in menus?",...a,checked:s,onChange:i})},o={render:()=>e.jsx(t,{})},n={render:()=>e.jsx(t,{initial:!0,description:"Lists the page in the site navigation"})},d={render:()=>e.jsx(t,{label:"Remove the space between the image and the right edge of the page when the block sits beside a sidebar or a wide table",description:"The image keeps its own aspect ratio, so a tall image grows taller as it widens"})},c={render:()=>e.jsx(t,{description:"Lists the page in the site navigation",error:"Choose whether the page shows in menus"})},m={render:()=>e.jsx(t,{rightLabel:"Only top-level pages show in the main menu",description:"Lists the page in the site navigation"})},l={render:()=>e.jsx(t,{initial:!0,disabled:!0})},S=()=>{const[r,a]=k.useState(!1),[s,i]=k.useState(!0),g=x=>{a(x),i(!1)};return e.jsx(b,{id:"Form_Dialog_SelectAll",label:"Select all pages",description:"Some pages are selected",checked:r,indeterminate:s,onChange:g})},p={render:()=>e.jsx(S,{})},C=[{name:"Unchecked",checked:!1},{name:"Checked",checked:!0},{name:"Indeterminate",checked:!1,indeterminate:!0},{name:"Invalid",checked:!1,invalid:!0},{name:"Invalid and checked",checked:!0,invalid:!0},{name:"Disabled",checked:!1,disabled:!0},{name:"Disabled and checked",checked:!0,disabled:!0},{name:"Disabled and indeterminate",checked:!1,indeterminate:!0,disabled:!0}],h={render:()=>e.jsx("table",{children:e.jsx("tbody",{children:C.map(({name:r,checked:a,indeterminate:s,invalid:i,disabled:g})=>e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:r}),e.jsx("td",{children:e.jsx(b,{"aria-label":r,checked:a,indeterminate:s,"aria-invalid":i,disabled:g,onChange:()=>{}})})]},r))})})},u={render:()=>e.jsx(b,{"aria-label":"Select Wordmark",checked:!1,disabled:!0})},$=["Default","Checked","LongLabel","WithError","WithRightLabel","Disabled","Indeterminate","States","WithoutLabel"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxStory />
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxStory initial description="Lists the page in the site navigation" />
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxStory label="Remove the space between the image and the right edge of the page when the block sits beside a sidebar or a wide table" description="The image keeps its own aspect ratio, so a tall image grows taller as it widens" />
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxStory description="Lists the page in the site navigation" error="Choose whether the page shows in menus" />
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxStory rightLabel="Only top-level pages show in the main menu" description="Lists the page in the site navigation" />
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxStory initial disabled />
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <IndeterminateStory />
}`,...p.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <table>
      <tbody>
        {boxStates.map(({
        name,
        checked,
        indeterminate,
        invalid,
        disabled
      }) => <tr key={name}>
            <th scope="row">{name}</th>
            <td>
              <Checkbox aria-label={name} checked={checked} indeterminate={indeterminate} aria-invalid={invalid} disabled={disabled} onChange={() => undefined} />
            </td>
          </tr>)}
      </tbody>
    </table>
}`,...h.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Checkbox aria-label="Select Wordmark" checked={false} disabled />
}`,...u.parameters?.docs?.source}}};export{n as Checked,o as Default,l as Disabled,p as Indeterminate,d as LongLabel,h as States,c as WithError,m as WithRightLabel,u as WithoutLabel,$ as __namedExportsOrder,Z as default};

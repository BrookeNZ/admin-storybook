import{w as P,F as f,a as d}from"./chrome-BUtElm6q.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-C8qGOQkb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CpNXxGpP.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./linkContext-BAn7oA1h.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-Bv4UFHV5.js";import"./relogin-BmkD8zsl.js";import"./Dialog-g0xj2GYm.js";import"./Alert-B7dydkwP.js";import"./NoticeShell-8PlaAZIk.js";import"./IconButton-D5IScnHF.js";import"./ButtonBase-DE_0_B8d.js";import"./children-CyDQFUSg.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./iconSizeContext-DpSjd_9g.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./tabStripRuleContext-BClExlB5.js";import"./formSchema-xAptfZno.js";import"./fieldProps-Dd8k7295.js";import"./Toast-QuMk6mOY.js";import"./useMergedRef-BLjy9K40.js";import"./LiteralField-CEDEpVT_.js";import"./alertClasses-ACnMi_3E.js";import"./Literal-DFXY0jBY.js";import"./FieldHolderParts-CfmF0tuF.js";import"./actionIcons-uNAdk7li.js";import"./Button-C179wVUc.js";import"./IconLabel-gM4A6eQb.js";import"./Link-DmZ0zB8o.js";import"./Tag-BtD8fvVA.js";import"./TabStrip-DhPE_97u.js";import"./InvalidMark-9t_I6EaQ.js";import"./Text-DrCnfOFi.js";import"./CollapseButton-CQ_QBDBG.js";import"./useLoadingDelay-C5psqCK1.js";import"./StatusMessage-hC5f1Jqd.js";import"./FormMessages-ClBAwzzy.js";import"./Group-CCFv1R5i.js";import"./ChoiceMenu-DO9Clfuc.js";import"./Popover-ChjoXklM.js";import"./SearchField-CzAeXezt.js";import"./AnchoredLayer-DCx9sor7.js";import"./Toolbar-McXa1XMa.js";import"./SessionEndedMessage-C_zaI39N.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-BIHwXSHM.js";import"./ErrorText-Bh-bebGL.js";import"./HtmlReadonlyField-nNbDvr8G.js";import"./FieldHolder-DhywJHfc.js";import"./Tip-8b4sS8DV.js";import"./ServerHtmlField-B0wxemVB.js";import"./ChromeFormAction-D4sqyjQf.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-6Jpz-w9H.js";import"./MoneyField-UkzNOUiP.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-3KS6pC1u.js";import"./TabItem-D3CmIUXK.js";import"./Textarea-Cj53E3vu.js";import"./TextInput-3rq6K-Sz.js";import"./NumberField-D2_krqrU.js";import"./HiddenField-DmD7jVrD.js";import"./DateField-DMQayfnL.js";import"./TimeField-DlfuqFQQ.js";import"./DatetimeField-CRf0NHTJ.js";import"./CheckboxField-BB0xGFSs.js";import"./Checkbox-HhqsQSN5.js";import"./SingleSelectField-uGVIBybD.js";import"./Select-BHBZp51t.js";import"./OptionsetField-DW_1pQgW.js";import"./RadioGroup-BS35M0pe.js";import"./ChoiceGroup-Dzi9hc-s.js";import"./CheckboxSetField-lnm_k0Zf.js";import"./CheckboxGroup-dKPmiVp5.js";import"./PermissionCheckboxSetField-D8L9mIBG.js";import"./ListboxField-CvNyPQF3.js";import"./Combobox-DWxPH5_R.js";import"./ReadonlyField-zWkfUM4x.js";import"./LookupField-CD-uAuX0.js";import"./HeaderField-CyA-Hb60.js";import"./LabelField-Bpq_qd2x.js";import"./StandaloneLabel-Cp1sBMjC.js";import"./CompositeField-CYcaGT9C.js";import"./FieldGroup-BEjFjb1D.js";import"./ToggleCompositeField-DEzqYKvg.js";import"./Disclosure-BrFN3hY5.js";import"./Tabs-6qMYPHSL.js";import"./MenuField-Djjabned.js";import"./DataTable-CBCncVPW.js";import"./Card-B7xKzQsN.js";import"./Pagination-DhKMv_wx.js";import"./TagList-CyZ_Vg9W.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-BmIKwnNQ.js";/* empty css               */const c="admin/security/users/EditForm/field/users/item/1",w=`${c}/ItemEditForm/field/Password/strength`,o=(r,t,p="")=>({key:r,id:`Form_ItemEditForm_Password_${r}`,holderId:`Form_ItemEditForm_Password_${r}_Holder`,name:`Password[${r}]`,title:t,rightTitle:p,autocomplete:"off"});function n({showOnClick:r,currentPassword:t=!1,open:p=!1,message:h}){const l=[...t?[o("_CurrentPassword","Current Password")]:[],r?o("_Password","New Password"):o("_Password","Password","If this is left blank then a random password will be automatically generated."),o("_ConfirmPassword","Confirm Password")],u=Object.fromEntries(l.map(F=>[F.key,""]));return r&&(u._PasswordFieldVisible=p?"1":""),{id:`${c}/schema/`,schema:{name:"ItemEditForm",id:"Form_ItemEditForm",action:`${c}/ItemEditForm/`,method:"POST",attributes:{},data:[],fields:[{name:"Password",id:"Form_ItemEditForm_Password",type:"text",schemaType:"Custom",component:"SilverStripe\\Forms\\ConfirmedPasswordField",componentCandidates:["SilverStripe\\Forms\\ConfirmedPasswordField","SilverStripe\\Forms\\FormField"],holderId:"Form_ItemEditForm_Password_Holder",title:null,source:null,extraClass:"confirmedpassword",description:null,rightTitle:null,leftTitle:null,readOnly:!1,disabled:!1,customValidationMessage:"",validation:r?{required:!0}:[],attributes:{},autoFocus:!1,data:{inputs:l,showOnClick:r,showOnClickTitle:"Change Password",minStrength:3,strengthUrl:w}}],actions:[]},state:{id:"ItemEditForm",fields:[{name:"Password",id:"Form_ItemEditForm_Password",value:u,message:h??null,data:[]}],messages:[]},errors:[]}}const _={strength:1,message:"Password strength: Weak",tooLow:"The password strength is too low. Please use a stronger password."},e="admin/security/users/EditForm/field/users/item/1/schema",Pt={title:"Chrome/Fields/ConfirmedPasswordField",component:f,decorators:[P],parameters:{chrome:{path:"/security/users/EditForm/field/users/item/1/edit",responses:{[e]:{body:n({showOnClick:!0})},[w]:{body:_}}},docs:{description:{component:"The framework's ConfirmedPasswordField on a member's edit form: a new password and its confirmation, behind a Change Password button for a saved member, with the current password first on the member's own profile. A new member's form shows the inputs at once and sets a random password when they are left empty."}}},args:{schemaUrl:e,headless:!0}},s={},m={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,currentPassword:!0})}}}},play:async({canvasElement:r})=>{(await d(()=>r.querySelector("button[aria-expanded]"),"the Change Password button")).click()}},a={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!1})}}}},play:async({canvasElement:r})=>{const t=await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password"),"the password input");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(t,"secret"),t.dispatchEvent(new Event("input",{bubbles:!0})),await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password_strength")?.textContent?!0:null,"the strength message")}},i={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,open:!0,message:{value:"Passwords don't match",type:"validation"}})}}}}},ft=["ChangePassword","MyProfile","NewMember","PasswordsDontMatch"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: true,
            currentPassword: true
          })
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLButtonElement>('button[aria-expanded]'), 'the Change Password button')).click();
  }
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: false
          })
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = await waitFor(() => canvasElement.querySelector<HTMLInputElement>('#Form_ItemEditForm_Password__Password'), 'the password input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'secret');
    input.dispatchEvent(new Event('input', {
      bubbles: true
    }));
    await waitFor(() => canvasElement.querySelector('#Form_ItemEditForm_Password__Password_strength')?.textContent ? true : null, 'the strength message');
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: true,
            open: true,
            message: {
              value: "Passwords don't match",
              type: 'validation'
            }
          })
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};export{s as ChangePassword,m as MyProfile,a as NewMember,i as PasswordsDontMatch,ft as __namedExportsOrder,Pt as default};

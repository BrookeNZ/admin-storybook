import{w as P,F as f,a as d}from"./chrome-CM02NDAF.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-BMSGWWAs.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BM1WJyXx.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./linkContext-DH6KS2Y1.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-6B0OuRDX.js";import"./relogin-BmkD8zsl.js";import"./Dialog-BH2VsId_.js";import"./Alert-Df0VyPw4.js";import"./NoticeShell-BtL4j40b.js";import"./IconButton-xNvoL6JL.js";import"./ButtonBase-XbwE5GbE.js";import"./children-Em_hUl7o.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./iconSizeContext-CL3YO5Ka.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./tabStripRuleContext-Cqo3fw69.js";import"./formSchema-xAptfZno.js";import"./fieldProps-DsfWdgO9.js";import"./Toast-6qa3qCbW.js";import"./useMergedRef-DqgUDf9q.js";import"./LiteralField-nQJpGRDc.js";import"./alertClasses-ACnMi_3E.js";import"./Literal-2Jxg9H39.js";import"./FieldHolderParts-NJwfit9o.js";import"./actionIcons-C_5_0tkw.js";import"./Button-BzBhpIhy.js";import"./IconLabel-gM4A6eQb.js";import"./Tag-C-0DSE9u.js";import"./TabStrip-BOvKr9fJ.js";import"./InvalidMark-CEHsyRUo.js";import"./Text-DrCnfOFi.js";import"./Link-CxnCp64T.js";import"./CollapseButton-BRSjxhtY.js";import"./useLoadingDelay-DqMIMR13.js";import"./StatusMessage-BFA9DKXU.js";import"./FormMessages-B0QTIPO_.js";import"./Group-tSr3iMMj.js";import"./ChoiceMenu-B9-OvJEi.js";import"./Popover-DgB9ut_9.js";import"./SearchField-BCxRv_AE.js";import"./AnchoredLayer-C5hzaDO8.js";import"./Toolbar-McXa1XMa.js";import"./SessionEndedMessage-BV8Droro.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-BJ9Kf_US.js";import"./ErrorText-Cx78Md8a.js";import"./HtmlReadonlyField-DxDziz0S.js";import"./FieldHolder-BPWh7xzu.js";import"./Tip-NblT_GNs.js";import"./ServerHtmlField-1_d3xhd6.js";import"./ChromeFormAction-UGpa9mXf.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-Cniipzno.js";import"./MoneyField-ChSsiEYx.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator--yVQ1v-C.js";import"./TabItem-CCf8N86o.js";import"./Textarea-CPguamlk.js";import"./TextInput-Bgmk6MpU.js";import"./NumberField-BKQaxiNT.js";import"./HiddenField-D_mUYk29.js";import"./DateField-DZb1yBPF.js";import"./TimeField-DSCiSaM6.js";import"./DatetimeField-BWOhyZuE.js";import"./CheckboxField-BCJKd1Ou.js";import"./Checkbox-Ds9fkTmb.js";import"./SingleSelectField-6JszSFOJ.js";import"./Select-gssGoj9l.js";import"./OptionsetField-AEsFZZyd.js";import"./RadioGroup-B1VzgcSt.js";import"./ChoiceGroup-Tpihco2B.js";import"./CheckboxSetField-CFofMsgA.js";import"./CheckboxGroup-Bn2hm0zd.js";import"./PermissionCheckboxSetField-BCMGAegY.js";import"./ListboxField-CBBKX1ar.js";import"./Combobox-kugCrc2q.js";import"./ReadonlyField-DRK4g1R3.js";import"./LookupField-Dv9NyJQB.js";import"./HeaderField-kvIsct7H.js";import"./LabelField-BrP-reWE.js";import"./StandaloneLabel-gR8Xjk4P.js";import"./CompositeField-CzwEwMeN.js";import"./FieldGroup-ByDwoxsG.js";import"./ToggleCompositeField-oekSdx2e.js";import"./Disclosure-BFuLFWSC.js";import"./Tabs-q3T2-7At.js";import"./MenuField-DUrZCpbl.js";import"./DataTable-B-M3no8V.js";import"./Card-joDiDTuL.js";import"./Pagination-UK43q9RA.js";import"./TagList-Cxfyt9dZ.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-B_WHl1fI.js";/* empty css               */const c="admin/security/users/EditForm/field/users/item/1",w=`${c}/ItemEditForm/field/Password/strength`,o=(r,t,p="")=>({key:r,id:`Form_ItemEditForm_Password_${r}`,holderId:`Form_ItemEditForm_Password_${r}_Holder`,name:`Password[${r}]`,title:t,rightTitle:p,autocomplete:"off"});function n({showOnClick:r,currentPassword:t=!1,open:p=!1,message:h}){const l=[...t?[o("_CurrentPassword","Current Password")]:[],r?o("_Password","New Password"):o("_Password","Password","If this is left blank then a random password will be automatically generated."),o("_ConfirmPassword","Confirm Password")],u=Object.fromEntries(l.map(F=>[F.key,""]));return r&&(u._PasswordFieldVisible=p?"1":""),{id:`${c}/schema/`,schema:{name:"ItemEditForm",id:"Form_ItemEditForm",action:`${c}/ItemEditForm/`,method:"POST",attributes:{},data:[],fields:[{name:"Password",id:"Form_ItemEditForm_Password",type:"text",schemaType:"Custom",component:"SilverStripe\\Forms\\ConfirmedPasswordField",componentCandidates:["SilverStripe\\Forms\\ConfirmedPasswordField","SilverStripe\\Forms\\FormField"],holderId:"Form_ItemEditForm_Password_Holder",title:null,source:null,extraClass:"confirmedpassword",description:null,rightTitle:null,leftTitle:null,readOnly:!1,disabled:!1,customValidationMessage:"",validation:r?{required:!0}:[],attributes:{},autoFocus:!1,data:{inputs:l,showOnClick:r,showOnClickTitle:"Change Password",minStrength:3,strengthUrl:w}}],actions:[]},state:{id:"ItemEditForm",fields:[{name:"Password",id:"Form_ItemEditForm_Password",value:u,message:h??null,data:[]}],messages:[]},errors:[]}}const _={strength:1,message:"Password strength: Weak",tooLow:"The password strength is too low. Please use a stronger password."},e="admin/security/users/EditForm/field/users/item/1/schema",Pt={title:"Chrome/Fields/ConfirmedPasswordField",component:f,decorators:[P],parameters:{chrome:{path:"/security/users/EditForm/field/users/item/1/edit",responses:{[e]:{body:n({showOnClick:!0})},[w]:{body:_}}},docs:{description:{component:"The framework's ConfirmedPasswordField on a member's edit form: a new password and its confirmation, behind a Change Password button for a saved member, with the current password first on the member's own profile. A new member's form shows the inputs at once and sets a random password when they are left empty."}}},args:{schemaUrl:e,headless:!0}},s={},m={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,currentPassword:!0})}}}},play:async({canvasElement:r})=>{(await d(()=>r.querySelector("button[aria-expanded]"),"the Change Password button")).click()}},a={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!1})}}}},play:async({canvasElement:r})=>{const t=await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password"),"the password input");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(t,"secret"),t.dispatchEvent(new Event("input",{bubbles:!0})),await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password_strength")?.textContent?!0:null,"the strength message")}},i={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,open:!0,message:{value:"Passwords don't match",type:"validation"}})}}}}},ft=["ChangePassword","MyProfile","NewMember","PasswordsDontMatch"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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

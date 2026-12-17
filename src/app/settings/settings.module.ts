import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';

import { SettingsRoutingModule } from './settings-routing.module';
import { SettingsComponent } from './settings.component';
import { EditarNombreComponent } from "./editar-nombre.component";

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, SettingsRoutingModule],
  declarations: [SettingsComponent, EditarNombreComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SettingsModule {}

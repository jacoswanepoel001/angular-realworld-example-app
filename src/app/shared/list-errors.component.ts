import { Component, Input, ChangeDetectionStrategy } from "@angular/core";

import { Errors } from "../core";

@Component({
  selector: "app-list-errors",
  templateUrl: "./list-errors.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListErrorsComponent {
  formattedErrors: Array<string> = [];

  @Input()
  set errors(errorList: Errors) {
    if (errorList.errors) {
      this.formattedErrors = Object.keys(errorList.errors).map(
        (key) => `${key} ${errorList.errors[key]}`
      );
    }

    if (errorList.detail) {
      this.formattedErrors = [errorList.detail];
    }
  }

  get errorList() {
    return this.formattedErrors;
  }

  trackByFn(index, item) {
    return index;
  }
}

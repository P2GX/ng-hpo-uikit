import * as i0 from '@angular/core';
import { signal, Injectable, inject, input, output, computed, Component, viewChild, HostListener, ViewChild, model, afterNextRender, effect, EventEmitter, Output, Input, untracked, linkedSignal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import * as i1$1 from '@angular/common';
import { CommonModule } from '@angular/common';
import * as i1 from '@angular/forms';
import { FormsModule, FormControl, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { startWith, map, debounceTime, distinctUntilChanged, switchMap, of, catchError } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

class NotificationService {
    nextId = 0;
    toasts = signal([], ...(ngDevMode ? [{ debugName: "toasts" }] : /* istanbul ignore next */ []));
    showError(message, duration = 8000) {
        this.push(message, 'error', 'Dismiss', duration);
    }
    showSuccess(message, duration = 4000) {
        this.push(message, 'success', 'OK', duration);
    }
    showWarning(message, duration = 6000) {
        this.push(message, 'warning', 'Close', duration);
    }
    dismiss(id) {
        this.toasts.update(list => list.filter(t => t.id !== id));
    }
    push(message, kind, dismissLabel, duration) {
        const id = this.nextId++;
        this.toasts.set([{ id, message, kind, dismissLabel }]); // was: update(list => [...list, ...])
        if (duration > 0) {
            setTimeout(() => this.dismiss(id), duration);
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: NotificationService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: NotificationService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: NotificationService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

class FooterComponent {
    sanitizer = inject(DomSanitizer);
    appName = input.required(...(ngDevMode ? [{ debugName: "appName" }] : /* istanbul ignore next */ []));
    appVersion = input.required(...(ngDevMode ? [{ debugName: "appVersion" }] : /* istanbul ignore next */ []));
    gitHubIssuesUrl = input.required(...(ngDevMode ? [{ debugName: "gitHubIssuesUrl" }] : /* istanbul ignore next */ []));
    currentYear = input(2026, ...(ngDevMode ? [{ debugName: "currentYear" }] : /* istanbul ignore next */ [])); // Sensible default
    helpRequested = output();
    sanitizedIssuesUrl = computed(() => this.sanitizer.bypassSecurityTrustUrl(this.gitHubIssuesUrl()), ...(ngDevMode ? [{ debugName: "sanitizedIssuesUrl" }] : /* istanbul ignore next */ []));
    onHelpClick() {
        this.helpRequested.emit();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: FooterComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.17", type: FooterComponent, isStandalone: true, selector: "hpo-shared-footer", inputs: { appName: { classPropertyName: "appName", publicName: "appName", isSignal: true, isRequired: true, transformFunction: null }, appVersion: { classPropertyName: "appVersion", publicName: "appVersion", isSignal: true, isRequired: true, transformFunction: null }, gitHubIssuesUrl: { classPropertyName: "gitHubIssuesUrl", publicName: "gitHubIssuesUrl", isSignal: true, isRequired: true, transformFunction: null }, currentYear: { classPropertyName: "currentYear", publicName: "currentYear", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { helpRequested: "helpRequested" }, ngImport: i0, template: "<!-- Inside your UI library: shared-footer.component.html -->\n<footer class=\"site-footer\">\n  <div class=\"footer-content\">\n    <p>&copy; {{ currentYear() }} {{ appName() }} v{{ appVersion() }}</p>\n    \n    <button \n      (click)=\"onHelpClick()\"\n      class=\"footer-link\"\n      title=\"Open help documentation\"\n    >\n      <span>Help</span>\n      <svg xmlns=\"http://www.w3.org/2000/svg\" class=\"h-4 w-4\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\">\n        <path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z\" />\n      </svg>\n    </button>\n\n    <!-- The link now uses a reactive input bound to href -->\n    <a\n      [href]=\"sanitizedIssuesUrl()\"\n      target=\"_blank\"\n      rel=\"noopener noreferrer\"\n      class=\"footer-link\"\n      title=\"Report a bug or problem on GitHub\"\n    >\n      <span>Report bug</span>\n      <svg xmlns=\"http://www.w3.org/2000/svg\" class=\"h-4 w-4\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\">\n        <path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M19 8l1.5-1.5M5 8L3.5 6.5M12 1v2M12 5a4 4 0 00-4 4v2H8 a4 4 0 008 0h0V9a4 4 0 00-4-4zM4 13h16M4 17h16M12 21v2\" />\n      </svg>\n    </a>\n  </div>\n</footer>", styles: [".site-footer{background-color:#f3f4f6;text-align:center;padding:1rem 0;font-size:14px;color:#4b5563;box-shadow:inset 0 2px 4px #0000000d}.footer-content{display:flex;align-items:center;justify-content:center;gap:16px}.footer-link{display:flex;align-items:center;gap:4px;color:#2563eb;text-decoration:underline;background:none;border:none;padding:0;cursor:pointer;font-size:inherit;transition:color .2s ease}.footer-link:hover{color:#1e40af}.site-footer .icon{height:16px;width:16px}@media(max-width:480px){.footer-content{flex-direction:column;gap:8px}}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: FooterComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-shared-footer', standalone: true, template: "<!-- Inside your UI library: shared-footer.component.html -->\n<footer class=\"site-footer\">\n  <div class=\"footer-content\">\n    <p>&copy; {{ currentYear() }} {{ appName() }} v{{ appVersion() }}</p>\n    \n    <button \n      (click)=\"onHelpClick()\"\n      class=\"footer-link\"\n      title=\"Open help documentation\"\n    >\n      <span>Help</span>\n      <svg xmlns=\"http://www.w3.org/2000/svg\" class=\"h-4 w-4\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\">\n        <path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z\" />\n      </svg>\n    </button>\n\n    <!-- The link now uses a reactive input bound to href -->\n    <a\n      [href]=\"sanitizedIssuesUrl()\"\n      target=\"_blank\"\n      rel=\"noopener noreferrer\"\n      class=\"footer-link\"\n      title=\"Report a bug or problem on GitHub\"\n    >\n      <span>Report bug</span>\n      <svg xmlns=\"http://www.w3.org/2000/svg\" class=\"h-4 w-4\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\">\n        <path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M19 8l1.5-1.5M5 8L3.5 6.5M12 1v2M12 5a4 4 0 00-4 4v2H8 a4 4 0 008 0h0V9a4 4 0 00-4-4zM4 13h16M4 17h16M12 21v2\" />\n      </svg>\n    </a>\n  </div>\n</footer>", styles: [".site-footer{background-color:#f3f4f6;text-align:center;padding:1rem 0;font-size:14px;color:#4b5563;box-shadow:inset 0 2px 4px #0000000d}.footer-content{display:flex;align-items:center;justify-content:center;gap:16px}.footer-link{display:flex;align-items:center;gap:4px;color:#2563eb;text-decoration:underline;background:none;border:none;padding:0;cursor:pointer;font-size:inherit;transition:color .2s ease}.footer-link:hover{color:#1e40af}.site-footer .icon{height:16px;width:16px}@media(max-width:480px){.footer-content{flex-direction:column;gap:8px}}\n"] }]
        }], propDecorators: { appName: [{ type: i0.Input, args: [{ isSignal: true, alias: "appName", required: true }] }], appVersion: [{ type: i0.Input, args: [{ isSignal: true, alias: "appVersion", required: true }] }], gitHubIssuesUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "gitHubIssuesUrl", required: true }] }], currentYear: [{ type: i0.Input, args: [{ isSignal: true, alias: "currentYear", required: false }] }], helpRequested: [{ type: i0.Output, args: ["helpRequested"] }] } });

const ICON_PATHS = {
    account_circle: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z',
    account_tree: 'M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3z',
    add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    add_circle_outline: 'M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
    arrow_drop_down: 'M7 10l5 5 5-5z',
    assignment: 'M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm7 18H5V5h2v3h10V5h2v16z',
    call_merge: 'M17 20.41 18.41 19 15 15.59 13.59 17 17 20.41zM7.5 8H11v5.59L5.59 19 7 20.41l6-6V8h3.5L12 3.5 7.5 8z',
    cancel: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z',
    check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    check_circle: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    chevron_left: 'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z',
    chevron_right: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    content_copy: 'M16 1H4C2.9 1 2 1.9 2 3v14h2V3h12V1zm3 4H8C6.9 5 6 5.9 6 7v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
    content_cut: 'M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3h-3z',
    delete: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    delete_outline: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    description: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
    done_all: 'M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z',
    edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
    fingerprint: 'M17.81 4.47c-.08.03-.16.07-.25.13C14.95 6.01 13 8.71 13 12c0 3.29 1.95 5.99 4.56 7.4.09.06.17.1.25.13.38.19.53.65.34 1.03-.19.38-.65.53-1.03.34C13.88 19.03 11 15.82 11 12c0-3.82 2.88-7.03 6.36-8.9.38-.19.84-.04 1.03.34.19.38.04.84-.34 1.03zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z',
    group_add: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z', health_and_safety: 'M10.5 13H8v-3h2.5V7.5h3V10H16v3h-2.5v2.5h-3V13zM12 2l-8 3v7c0 5.25 3.43 10.14 8 11.35 4.57-1.21 8-6.1 8-11.35V5l-8-3zm6 9.91C18 15.63 15.36 19.04 12 20.88 8.64 19.04 6 15.63 6 11.91V6.3l6-2.25 6 2.25v5.61z',
    help_outline: 'M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z',
    history: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6a7 7 0 1 1 2.05 4.95l-1.42 1.42A9 9 0 1 0 13 3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
    info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
    medical_services: 'M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm10 15H4V8h16v11zM13 10h-2v3H8v2h3v3h2v-3h3v-2h-3z',
    radio_button_unchecked: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
    save: 'M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z',
    schedule: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
    science: 'M19.36 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.64-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.39 2.78 2.96 0 1.65-1.35 3-3 3zM8 13h2v2H8zm4 0h2v2h-2zm4 0h2v2h-2z',
    sort: 'M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v5z',
    subject: 'M14 17H4v2h10v-2zm6-8H4v2h16V9zM4 13h16v-2H4v2zm0-8v2h16V5H4z',
    table_chart: 'M10 10.02h5V21h-5V10.02zM17 21h3c1.1 0 2-.9 2-2v-9h-5v11zM3 3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h3V3H3zm19 3v2H2V6h20zm-7-3H5v4h10V3z',
    warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
};
class IconComponent {
    name = input.required(...(ngDevMode ? [{ debugName: "name" }] : /* istanbul ignore next */ []));
    size = input(20, ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
    path = computed(() => ICON_PATHS[this.name()] ?? '', ...(ngDevMode ? [{ debugName: "path" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: IconComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.17", type: IconComponent, isStandalone: true, selector: "app-icon", inputs: { name: { classPropertyName: "name", publicName: "name", isSignal: true, isRequired: true, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <svg [attr.viewBox]="'0 0 24 24'" [attr.width]="size()" [attr.height]="size()" fill="currentColor" aria-hidden="true">
      <path [attr.d]="path()" />
    </svg>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: IconComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'app-icon',
                    standalone: true,
                    template: `
    <svg [attr.viewBox]="'0 0 24 24'" [attr.width]="size()" [attr.height]="size()" fill="currentColor" aria-hidden="true">
      <path [attr.d]="path()" />
    </svg>
  `
                }]
        }], propDecorators: { name: [{ type: i0.Input, args: [{ isSignal: true, alias: "name", required: true }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }] } });

// shared/open-external-url.ts
/**
 * Opens an external URL in the user's system browser.
 *
 * This exists because `window.open()` does not reliably do the right thing
 * inside a Tauri webview: depending on the app's CSP and webview configuration,
 * it may open the URL inside the app's own window instead of the OS's default
 * browser, or be blocked outright. Detecting Tauri and routing through the
 * `@tauri-apps/plugin-opener` plugin ensures the link always lands in a real
 * browser tab, both in Tauri builds and in plain web/browser contexts.
 *
 * The `@tauri-apps/plugin-opener` import is dynamic (`await import(...)`) and
 * guarded by the `__TAURI_INTERNALS__` check so that:
 *  - Consumers of this shared library that are NOT Tauri apps are not required
 *    to install `@tauri-apps/plugin-opener` as a hard dependency.
 *  - The plugin code is only loaded (and only needs to exist) when actually
 *    running inside a Tauri shell.
 *
 * @param url - The external URL to open. Assumed to already be a full,
 *              trusted URL (http/https) — this function does not validate
 *              or sanitize it.
 *
 * @remarks
 * Requires `@tauri-apps/plugin-opener` to be listed as an **optional**
 * peer dependency by any consuming app that runs under Tauri. Apps that
 * are not Tauri-based do not need it at all — the dynamic import is only
 * reached when `__TAURI_INTERNALS__` is present on `window`.
 *
 * @example
 * ```ts
 * async openDocs() {
 *   const url = this.helpUrl();
 *   if (url) await openExternalUrl(url);
 * }
 * ```
 */
async function openExternalUrl(url) {
    try {
        if ('__TAURI_INTERNALS__' in window) {
            // Running inside a Tauri webview: hand off to the OS's real
            // browser via the opener plugin, rather than window.open(),
            // which would otherwise navigate inside the app's own window.
            const { openUrl } = await import('@tauri-apps/plugin-opener');
            await openUrl(url);
        }
        else {
            // Plain browser context (e.g. app running as a regular web app,
            // or this component used outside of Tauri entirely): a normal
            // new-tab open is correct and safe here.
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }
    catch (err) {
        // Fail silently from the caller's perspective — opening docs is
        // never critical-path, so we log rather than throw.
        console.error('Failed to open external URL:', url, err);
    }
}

class HelpButtonComponent {
    title = input.required(...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    lines = input.required(...(ngDevMode ? [{ debugName: "lines" }] : /* istanbul ignore next */ []));
    helpUrl = input(...(ngDevMode ? [undefined, { debugName: "helpUrl" }] : /* istanbul ignore next */ []));
    popoverEl = viewChild.required('popoverEl');
    toggle() {
        const el = this.popoverEl().nativeElement;
        if (el.matches(':popover-open')) {
            el.hidePopover();
        }
        else {
            el.showPopover();
        }
    }
    async openDocs() {
        const url = this.helpUrl();
        if (url)
            await openExternalUrl(url);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HelpButtonComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: HelpButtonComponent, isStandalone: true, selector: "hpo-help-button", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: true, transformFunction: null }, lines: { classPropertyName: "lines", publicName: "lines", isSignal: true, isRequired: true, transformFunction: null }, helpUrl: { classPropertyName: "helpUrl", publicName: "helpUrl", isSignal: true, isRequired: false, transformFunction: null } }, viewQueries: [{ propertyName: "popoverEl", first: true, predicate: ["popoverEl"], descendants: true, isSignal: true }], ngImport: i0, template: "<!-- help-button.component.html -->\n<button (click)=\"toggle()\" class=\"help-trigger\" type=\"button\" aria-label=\"Help\">\n   <app-icon name=\"help_outline\" [size]=\"16\" />\n</button>\n\n<div #popoverEl popover=\"auto\" class=\"help-bubble-menu\">\n  <div class=\"help-content\">\n    <h3 class=\"help-title\">{{ title() }}</h3>\n\n    @for (line of lines(); track line) {\n      <p class=\"help-text\" [innerHTML]=\"line\"></p>\n    }\n\n    @if (helpUrl()) {\n      <hr class=\"help-divider\">\n      <button class=\"btn-docs\" (click)=\"openDocs()\">\n        <span>Learn more</span>\n      </button>\n    }\n  </div>\n</div>", styles: [".help-bubble-menu{position:fixed;margin:0;padding:0;border:none;inset:auto;overflow:visible;max-width:280px;border-radius:8px;background-color:#fff;box-shadow:0 4px 12px #00000026}.help-bubble-menu .help-content{padding:12px 16px}.help-bubble-menu .help-content .help-title{margin:0 0 8px;font-size:.95rem;font-weight:600;color:#333}.help-bubble-menu .help-content .help-text{margin:0 0 6px;font-size:.85rem;line-height:1.4;color:#555}.help-bubble-menu .help-content .help-text:last-of-type{margin-bottom:0}.help-bubble-menu .help-content .help-divider{border:0;border-top:1px solid #eef0f2;margin:10px 0}.help-bubble-menu .help-content .btn-docs{display:flex;align-items:center;gap:6px;background:none;border:none;color:#0288d1;font-size:.85rem;font-weight:500;cursor:pointer;padding:4px 0;width:100%;text-align:left}.help-bubble-menu .help-content .btn-docs svg{width:16px;height:16px;flex-shrink:0}.help-bubble-menu .help-content .btn-docs:hover{color:#01579b;text-decoration:underline}\n"], dependencies: [{ kind: "component", type: IconComponent, selector: "app-icon", inputs: ["name", "size"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HelpButtonComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-help-button', standalone: true, imports: [IconComponent], template: "<!-- help-button.component.html -->\n<button (click)=\"toggle()\" class=\"help-trigger\" type=\"button\" aria-label=\"Help\">\n   <app-icon name=\"help_outline\" [size]=\"16\" />\n</button>\n\n<div #popoverEl popover=\"auto\" class=\"help-bubble-menu\">\n  <div class=\"help-content\">\n    <h3 class=\"help-title\">{{ title() }}</h3>\n\n    @for (line of lines(); track line) {\n      <p class=\"help-text\" [innerHTML]=\"line\"></p>\n    }\n\n    @if (helpUrl()) {\n      <hr class=\"help-divider\">\n      <button class=\"btn-docs\" (click)=\"openDocs()\">\n        <span>Learn more</span>\n      </button>\n    }\n  </div>\n</div>", styles: [".help-bubble-menu{position:fixed;margin:0;padding:0;border:none;inset:auto;overflow:visible;max-width:280px;border-radius:8px;background-color:#fff;box-shadow:0 4px 12px #00000026}.help-bubble-menu .help-content{padding:12px 16px}.help-bubble-menu .help-content .help-title{margin:0 0 8px;font-size:.95rem;font-weight:600;color:#333}.help-bubble-menu .help-content .help-text{margin:0 0 6px;font-size:.85rem;line-height:1.4;color:#555}.help-bubble-menu .help-content .help-text:last-of-type{margin-bottom:0}.help-bubble-menu .help-content .help-divider{border:0;border-top:1px solid #eef0f2;margin:10px 0}.help-bubble-menu .help-content .btn-docs{display:flex;align-items:center;gap:6px;background:none;border:none;color:#0288d1;font-size:.85rem;font-weight:500;cursor:pointer;padding:4px 0;width:100%;text-align:left}.help-bubble-menu .help-content .btn-docs svg{width:16px;height:16px;flex-shrink:0}.help-bubble-menu .help-content .btn-docs:hover{color:#01579b;text-decoration:underline}\n"] }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: true }] }], lines: [{ type: i0.Input, args: [{ isSignal: true, alias: "lines", required: true }] }], helpUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "helpUrl", required: false }] }], popoverEl: [{ type: i0.ViewChild, args: ['popoverEl', { isSignal: true }] }] } });

// regexes for human strings such as 4y2m and 4yrs 2nth
const RE_YEAR = /(\d+(?:\.\d+)?)\s*y/i;
const RE_MONTH = /(\d+(?:\.\d+)?)\s*m/i;
const RE_WEEK = /(\d+(?:\.\d+)?)\s*w/i;
const RE_DAY = /(\d+)\s*d/i;
// Matches ISO8601 durations like "P1Y6M3D" or "P0D" (at least one of years, months, days)
const ISO8601_RE = /^P(?=\d)(?:\d+Y)?(?:\d+M)?(?:\d+D)?$/;
// Matches G35w1d etc.
const GESTATIONAL_AGE_RE = /^G\d{1,2}w(?:([0-6])d)?$/i;
// Same, but captures the weeks and the (optional) days
const GESTATIONAL_PARTS_RE = /^G(\d{1,2})w(?:([0-6])d)?$/i;
/** Longest pregnancy we accept when a gestational age is built from weeks and days (in weeks). */
const MAX_GESTATIONAL_WEEKS = 42;
/** Length of a gestational age in days, for sorting. Gestational ages are validated before they get here. */
function gestationalDays(term) {
    const m = GESTATIONAL_PARTS_RE.exec(term);
    return m ? Number(m[1]) * 7 + (m[2] ? Number(m[2]) : 0) : Number.POSITIVE_INFINITY;
}
class AgeService {
    ALLOWED_AGE_LABELS = new Set(['na', 'Antenatal onset',
        'Embryonal onset', 'Fetal onset',
        'Late first trimester onset', 'Second trimester onset', 'Third trimester onset',
        'Congenital onset',
        'Pediatric onset',
        'Neonatal onset', 'Infantile onset', 'Childhood onset', 'Juvenile onset',
        'Adult onset', 'Young adult onset', 'Early young adult onset', 'Intermediate young adult onset', 'Late young adult onset',
        'Middle age onset', 'Late onset']);
    AGE_TERM_MAP = {
        antenatal: "Antenatal onset",
        neonate: "Neonatal onset",
        neonatal: "Neonatal onset",
        birth: "Congenital onset",
        congenital: "Congenital onset",
        childhood: "Childhood onset",
        adult: "Adult onset",
        unk: "na",
        na: "na",
    };
    /** The source of truth for user-selected age strings.*/
    _selectedTerms = signal(["na"], ...(ngDevMode ? [{ debugName: "_selectedTerms" }] : /* istanbul ignore next */ []));
    /** Expose the signal as read-only for components */
    selectedTerms = this._selectedTerms.asReadonly();
    /** for autocomplete lists */
    allAvailableTerms = computed(() => {
        return Array.from(new Set([...this.ALLOWED_AGE_LABELS, ...this._selectedTerms()]));
    }, ...(ngDevMode ? [{ debugName: "allAvailableTerms" }] : /* istanbul ignore next */ []));
    /** The remembered gestational ages (such as "G18w1d"), youngest first. For quick-pick lists. */
    gestationalTerms = computed(() => this._selectedTerms()
        .filter(t => GESTATIONAL_AGE_RE.test(t))
        .sort((a, b) => gestationalDays(a) - gestationalDays(b)), ...(ngDevMode ? [{ debugName: "gestationalTerms" }] : /* istanbul ignore next */ []));
    /** Upper limit, in weeks, that formatGestationalAge accepts. */
    maxGestationalWeeks = MAX_GESTATIONAL_WEEKS;
    // keep track of last age applied by user, often we apply it to a series of HPO terms
    _lastApplied = signal(undefined, ...(ngDevMode ? [{ debugName: "_lastApplied" }] : /* istanbul ignore next */ []));
    lastApplied = this._lastApplied.asReadonly();
    /**
     * Returns true if the input is
     * 1. A valid ISO8601 age string.
     * 2. A gestational age string.
     * 3. A known HPO onset term ("na" is also an allowed entry)
     */
    validateAgeInput(input) {
        return input === "na" ||
            this.ALLOWED_AGE_LABELS.has(input) ||
            ISO8601_RE.test(input) ||
            GESTATIONAL_AGE_RE.test(input);
    }
    /** True for a gestational age string such as "G18w" or "G18w1d". */
    isGestationalAge(term) {
        return GESTATIONAL_AGE_RE.test(term);
    }
    /**
     * Builds the canonical gestational age string: "G18w1d", or "G18w" when days is 0.
     * Returns null unless weeks is a whole number from 1 to 42 and days a whole number from 0 to 6.
     */
    formatGestationalAge(weeks, days = 0) {
        if (!Number.isInteger(weeks) || !Number.isInteger(days))
            return null;
        if (weeks < 1 || weeks > MAX_GESTATIONAL_WEEKS || days < 0 || days > 6)
            return null;
        return days === 0 ? `G${weeks}w` : `G${weeks}w${days}d`;
    }
    /** Inverse of formatGestationalAge: "G18w1d" gives { weeks: 18, days: 1 }. Null if it is not a gestational age. */
    parseGestationalAge(term) {
        const m = GESTATIONAL_PARTS_RE.exec(term);
        return m ? { weeks: Number(m[1]), days: m[2] ? Number(m[2]) : 0 } : null;
    }
    /** Expose an Angular validator that uses the same logic */
    validator() {
        return (control) => {
            const value = control.value;
            if (!value)
                return null; // don't mark empty as invalid, let required handle that
            return this.validateAgeInput(value) ? null : { invalid: true };
        };
    }
    /** always present "na" as the first value. These are the age terms that are selectable for the phenotypic features */
    addSelectedTerms(terms) {
        this._selectedTerms.update(current => Array.from(new Set([...current, ...terms])));
    }
    addSelectedTerm(term) {
        this._selectedTerms.update(current => Array.from(new Set([...current, term])));
    }
    removeSelectedTerm(term) {
        this._selectedTerms.update(current => current.filter(t => t !== term));
    }
    removeSelectedTerms(terms) {
        const removeSet = new Set(terms);
        this._selectedTerms.update(current => current.filter(t => !removeSet.has(t)));
    }
    clearSelectedTerms() {
        this._selectedTerms.set(["na"]);
    }
    mapAgeStringToSymbolic(input) {
        const lower = input.toLowerCase();
        if (this.AGE_TERM_MAP[lower])
            return this.AGE_TERM_MAP[lower];
        if (this.ALLOWED_AGE_LABELS.has(input))
            return input;
        return null;
    }
    // transform strings like 11 and 11.2 (years) into ISO format
    numericYearToIso(input) {
        const yVal = parseFloat(input) ?? 0;
        const years = Math.floor(yVal);
        const monthsFromY = Math.round((yVal - years) * 12);
        let res = "P";
        if (years > 0)
            res += `${years}Y`;
        if (monthsFromY > 0)
            res += `${monthsFromY}M`;
        return res === "P" ? undefined : res;
    }
    // Lenient parser: unanchored on purpose. It accepts any text with a number and a unit
    mapYmdToIso(input) {
        const yMatch = RE_YEAR.exec(input);
        const mMatch = RE_MONTH.exec(input);
        const wMatch = RE_WEEK.exec(input);
        const dMatch = RE_DAY.exec(input);
        const yVal = yMatch ? parseFloat(yMatch[1]) : 0;
        const mVal = mMatch ? parseFloat(mMatch[1]) : 0;
        const wVal = wMatch ? parseFloat(wMatch[1]) : 0;
        const dVal = dMatch ? parseFloat(dMatch[1]) : 0;
        if (yVal === 0 && mVal === 0 && wVal === 0 && dVal === 0)
            return undefined;
        const years = Math.floor(yVal);
        const monthsFromY = Math.round((yVal - years) * 12);
        const totalMonths = Math.floor(mVal) + monthsFromY;
        const daysFromW = Math.round(wVal * 7);
        const totalDays = Math.floor(dVal) + daysFromW;
        let res = "P";
        if (years > 0)
            res += `${years}Y`;
        if (totalMonths > 0)
            res += `${totalMonths}M`;
        if (totalDays > 0)
            res += `${totalDays}D`;
        return res === "P" ? undefined : res;
    }
    /**
     * Normalize free-text age input (e.g. "childhood", "4y2m", "g35w1d") and validate it.
     * Returns the canonical string, or null if the input cannot be interpreted.
     */
    normalizeAgeInput(raw) {
        const trimmed = raw.trim();
        if (!trimmed)
            return null;
        const normalized = this.mapEtlAgeString(trimmed);
        return normalized && this.validateAgeInput(normalized) ? normalized : null;
    }
    mapEtlAgeString(input) {
        if (!input)
            return undefined;
        const symbolic = this.mapAgeStringToSymbolic(input);
        if (symbolic)
            return symbolic;
        const normalized = 'G' + input.slice(1).toLowerCase();
        if (GESTATIONAL_AGE_RE.test(normalized))
            return normalized;
        const upper = input.toUpperCase();
        if (ISO8601_RE.test(upper))
            return upper;
        return this.mapYmdToIso(input);
    }
    /** Called by the age dialog only (not on cohort load), so it means "last thing the curator chose". */
    setLastApplied(term) {
        if (term && term.trim().toLowerCase() !== 'na') {
            this._lastApplied.set(term);
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: AgeService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: AgeService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: AgeService, decorators: [{
            type: Injectable,
            args: [{
                    providedIn: 'root'
                }]
        }] });

class HpoAgeSelectorDialogComponent {
    dialogRef;
    currentSelection = input(null, ...(ngDevMode ? [{ debugName: "currentSelection" }] : /* istanbul ignore next */ []));
    selected = output();
    dismissed = output();
    ageService = inject(AgeService);
    notificationService = inject(NotificationService);
    customAge = signal('', ...(ngDevMode ? [{ debugName: "customAge" }] : /* istanbul ignore next */ []));
    showSuggestions = signal(false, ...(ngDevMode ? [{ debugName: "showSuggestions" }] : /* istanbul ignore next */ []));
    existingAgeStrings = computed(() => this.ageService.selectedTerms(), ...(ngDevMode ? [{ debugName: "existingAgeStrings" }] : /* istanbul ignore next */ []));
    lastApplied = this.ageService.lastApplied;
    showUseLast = computed(() => !!this.lastApplied() && !this.customAge().trim(), ...(ngDevMode ? [{ debugName: "showUseLast" }] : /* istanbul ignore next */ []));
    filteredTerms = computed(() => {
        const typed = this.customAge().trim().toLowerCase();
        if (!typed)
            return [];
        return this.ageService.allAvailableTerms()
            .filter(t => t.toLowerCase().includes(typed))
            .sort((a, b) => {
            const ap = a.toLowerCase().startsWith(typed) ? 0 : 1;
            const bp = b.toLowerCase().startsWith(typed) ? 0 : 1;
            return ap - bp || a.length - b.length;
        })
            .slice(0, 6);
    }, ...(ngDevMode ? [{ debugName: "filteredTerms" }] : /* istanbul ignore next */ []));
    /** The typed text, if it parses to a valid age that is not already in the list. */
    newValidTerm = computed(() => {
        const typed = this.customAge().trim();
        if (!typed)
            return null;
        const normalized = this.ageService.normalizeAgeInput(typed);
        if (!normalized)
            return null;
        const exists = this.ageService.allAvailableTerms()
            .some(t => t.toLowerCase() === normalized.toLowerCase());
        return exists ? null : normalized;
    }, ...(ngDevMode ? [{ debugName: "newValidTerm" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        const current = this.currentSelection();
        if (current) {
            this.customAge.set(current);
        }
    }
    open() {
        this.customAge.set('');
        this.dialogRef.nativeElement.showModal();
        this.showSuggestions.set(false);
    }
    close() {
        this.dialogRef.nativeElement.close();
        this.showSuggestions.set(false);
    }
    onInputChange(value) {
        this.customAge.set(value);
        this.showSuggestions.set(true);
    }
    onSelectExisting(term) {
        if (term) {
            this.showSuggestions.set(false);
            this.ageService.addSelectedTerm(term);
            this.ageService.setLastApplied(term);
            this.selected.emit(term);
            this.close();
        }
    }
    onSubmitCustom() {
        if (!this.customAge().trim())
            return;
        const processedVal = this.ageService.normalizeAgeInput(this.customAge());
        this.showSuggestions.set(false);
        if (processedVal) {
            this.ageService.addSelectedTerm(processedVal);
            this.selected.emit(processedVal);
            this.ageService.setLastApplied(processedVal);
            this.close();
        }
        else {
            this.notificationService.showError('Invalid format. Please use standard HPO terms, ISO8601 (e.g., P1Y), or Gestational (e.g., G20w).');
        }
    }
    onCancel() {
        this.showSuggestions.set(false);
        this.dismissed.emit();
        this.close();
    }
    onBackdropClick(event) {
        const rect = this.dialogRef.nativeElement.getBoundingClientRect();
        if (event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom) {
            this.onCancel();
        }
    }
    // Close suggestions if clicking completely outside the input area
    onDocumentClick(event) {
        const target = event.target;
        if (!target.closest('.manual-entry')) {
            this.showSuggestions.set(false);
        }
    }
    onUseLast() {
        const term = this.lastApplied();
        if (term) {
            this.showSuggestions.set(false);
            this.ageService.addSelectedTerm(term);
            this.ageService.setLastApplied(term);
            this.selected.emit(term);
            this.close();
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoAgeSelectorDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: HpoAgeSelectorDialogComponent, isStandalone: true, selector: "hpo-age-selector-dialog", inputs: { currentSelection: { classPropertyName: "currentSelection", publicName: "currentSelection", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { selected: "selected", dismissed: "dismissed" }, host: { listeners: { "document:click": "onDocumentClick($event)" } }, viewQueries: [{ propertyName: "dialogRef", first: true, predicate: ["ageSelectorDialog"], descendants: true }], ngImport: i0, template: "<dialog \n  #ageSelectorDialog \n  class=\"compact-dialog-overlay\" \n  (click)=\"onBackdropClick($event)\" \n  (cancel)=\"onCancel()\">\n  <h2 class=\"dialog-title\">Select Age</h2>\n\n  <div class=\"dialog-content\">\n    <div class=\"dialog-stack\">\n      @if (showUseLast(); as last) {\n        <button type=\"button\" class=\"btn-use-last\" (click)=\"onUseLast()\"\n                title=\"Re-apply the age you set most recently\">\n          Use last: {{ lastApplied() }}\n        </button>\n      }\n      @if (existingAgeStrings().length > 0) {\n        <div class=\"selection-section\">\n          <label class=\"section-label\">Choose Existing</label>\n          <div class=\"age-tag-cloud\">\n            @for (term of existingAgeStrings(); track term) {\n              <button \n                type=\"button\"\n                (click)=\"onSelectExisting(term)\"\n                class=\"age-tag\">\n                {{ term }}\n              </button>\n            }\n          </div>\n        </div>\n\n        <div class=\"divider\">\n            <div class=\"divider-line\"></div>\n            <span class=\"divider-text\">OR CREATE NEW</span>\n            <div class=\"divider-line\"></div>\n        </div>\n      }\n\n      <!-- Manual Entry Layout -->\n      <div class=\"manual-entry\">\n        <div class=\"custom-form-field position-relative\">\n          <label class=\"field-label\" for=\"new-age-input\">New Age String</label>\n          <input \n                id=\"new-age-input\"\n                type=\"text\"\n                class=\"native-input\"\n                [ngModel]=\"customAge()\" \n                (ngModelChange)=\"onInputChange($event)\"\n                (keyup.enter)=\"onSubmitCustom()\"\n                autofocus\n                autocapitalize=\"none\"\n                spellcheck=\"false\"\n                autocomplete=\"off\"\n                placeholder=\"e.g. P35Y\">\n        @if (showSuggestions() && (newValidTerm() || filteredTerms().length > 0)) {\n          <ul class=\"native-autocomplete-list\">\n            @if (newValidTerm(); as nv) {\n              <li class=\"autocomplete-option new-option\" (click)=\"onSubmitCustom()\">\n                Use \u201C{{ nv }}\u201D <span class=\"new-badge\">new</span>\n              </li>\n            }\n            @for (term of filteredTerms(); track term) {\n              <li class=\"autocomplete-option\" (click)=\"onSelectExisting(term)\">{{ term }}</li>\n            }\n          </ul>\n        }\n        </div>\n        <div class=\"action-row\">\n          <button type=\"button\" class=\"btn-outline-primary\" (click)=\"onSubmitCustom()\">Use</button>\n          @if (showUseLast()) {\n            <button type=\"button\" class=\"btn-use-last\" (click)=\"onUseLast()\">Use last: {{ lastApplied() }}</button>\n          }\n          <button type=\"button\" class=\"btn-outline-cancel\" (click)=\"onCancel()\">Cancel</button>\n        </div>\n      </div>\n\n    </div>\n  </div>\n</dialog>", styles: ["dialog.compact-dialog-overlay{position:fixed;inset:0;margin:auto;width:440px;max-width:90vw;padding:24px;min-height:220px;max-height:85vh;overflow-y:auto;border:none;border-radius:8px;background:#fff;box-shadow:0 4px 20px #00000026;z-index:200000}dialog.compact-dialog-overlay::backdrop{background-color:#00000080;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);z-index:199999}.dialog-title{margin-top:0;margin-bottom:16px;font-size:1.25rem;font-weight:600;color:#1f2937}.dialog-content{display:flex;flex-direction:column}.dialog-stack{display:flex;flex-direction:column;gap:16px}.selection-section{display:flex;flex-direction:column;gap:8px}.selection-section .section-label{font-size:.85rem;font-weight:500;color:#4b5563}.selection-section .age-tag-cloud{display:flex;flex-wrap:wrap;gap:6px}.selection-section .age-tag-cloud .age-tag{padding:4px 10px;font-size:.85rem;background-color:#f3f4f6;border:1px solid #d1d5db;border-radius:4px;cursor:pointer;transition:background-color .2s}.selection-section .age-tag-cloud .age-tag:hover{background-color:#e5e7eb}.divider{display:flex;align-items:center;text-align:center;margin:4px 0}.divider .divider-line{flex-grow:1;height:1px;background-color:#e5e7eb}.divider .divider-text{padding:0 10px;font-size:.75rem;font-weight:600;color:#9ca3af}.manual-entry{display:flex;flex-direction:column;gap:12px}.custom-form-field{display:flex;flex-direction:column;gap:4px}.custom-form-field .field-label{font-size:.85rem;font-weight:500;color:#4b5563}.custom-form-field .native-input{padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:.95rem;outline:none;transition:border-color .2s}.custom-form-field .native-input:focus{border-color:#2563eb;box-shadow:0 0 0 2px #2563eb1a}.native-autocomplete-list{position:static;top:100%;left:0;right:0;background:#fff;border:1px solid #d1d5db;border-radius:6px;box-shadow:0 4px 12px #0000001a;list-style:none;padding:0;margin:2px 0 0;max-height:150px;overflow-y:auto;z-index:10}.native-autocomplete-list .autocomplete-option{padding:8px 12px;font-size:.9rem;cursor:pointer}.native-autocomplete-list .autocomplete-option:hover{background-color:#f3f4f6;color:#2563eb}.native-autocomplete-list .autocomplete-option.new-option{font-weight:600;color:#2563eb}.native-autocomplete-list .new-badge{font-size:.7rem;margin-left:6px;padding:1px 6px;border-radius:999px;background:#dbeafe}.action-row{display:flex;justify-content:flex-end;gap:8px;margin-top:8px}.action-row button{padding:6px 14px;border-radius:6px;font-size:.9rem;cursor:pointer;font-weight:500}.action-row .btn-outline-primary{background-color:#2563eb;color:#fff;border:none}.action-row .btn-outline-primary:hover{background-color:#1d4ed8}.action-row .btn-outline-cancel{background-color:transparent;color:#4b5563;border:1px solid #d1d5db}.action-row .btn-outline-cancel:hover{background-color:#f3f4f6}.btn-use-last{padding:.4rem .9rem;border:1px solid #c0392b;border-radius:4px;background:#fdecea;color:#c0392b;font-weight:600;cursor:pointer}.btn-use-last:hover{background:#c0392b;color:#fff}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoAgeSelectorDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-age-selector-dialog', standalone: true, imports: [
                        CommonModule,
                        FormsModule
                    ], template: "<dialog \n  #ageSelectorDialog \n  class=\"compact-dialog-overlay\" \n  (click)=\"onBackdropClick($event)\" \n  (cancel)=\"onCancel()\">\n  <h2 class=\"dialog-title\">Select Age</h2>\n\n  <div class=\"dialog-content\">\n    <div class=\"dialog-stack\">\n      @if (showUseLast(); as last) {\n        <button type=\"button\" class=\"btn-use-last\" (click)=\"onUseLast()\"\n                title=\"Re-apply the age you set most recently\">\n          Use last: {{ lastApplied() }}\n        </button>\n      }\n      @if (existingAgeStrings().length > 0) {\n        <div class=\"selection-section\">\n          <label class=\"section-label\">Choose Existing</label>\n          <div class=\"age-tag-cloud\">\n            @for (term of existingAgeStrings(); track term) {\n              <button \n                type=\"button\"\n                (click)=\"onSelectExisting(term)\"\n                class=\"age-tag\">\n                {{ term }}\n              </button>\n            }\n          </div>\n        </div>\n\n        <div class=\"divider\">\n            <div class=\"divider-line\"></div>\n            <span class=\"divider-text\">OR CREATE NEW</span>\n            <div class=\"divider-line\"></div>\n        </div>\n      }\n\n      <!-- Manual Entry Layout -->\n      <div class=\"manual-entry\">\n        <div class=\"custom-form-field position-relative\">\n          <label class=\"field-label\" for=\"new-age-input\">New Age String</label>\n          <input \n                id=\"new-age-input\"\n                type=\"text\"\n                class=\"native-input\"\n                [ngModel]=\"customAge()\" \n                (ngModelChange)=\"onInputChange($event)\"\n                (keyup.enter)=\"onSubmitCustom()\"\n                autofocus\n                autocapitalize=\"none\"\n                spellcheck=\"false\"\n                autocomplete=\"off\"\n                placeholder=\"e.g. P35Y\">\n        @if (showSuggestions() && (newValidTerm() || filteredTerms().length > 0)) {\n          <ul class=\"native-autocomplete-list\">\n            @if (newValidTerm(); as nv) {\n              <li class=\"autocomplete-option new-option\" (click)=\"onSubmitCustom()\">\n                Use \u201C{{ nv }}\u201D <span class=\"new-badge\">new</span>\n              </li>\n            }\n            @for (term of filteredTerms(); track term) {\n              <li class=\"autocomplete-option\" (click)=\"onSelectExisting(term)\">{{ term }}</li>\n            }\n          </ul>\n        }\n        </div>\n        <div class=\"action-row\">\n          <button type=\"button\" class=\"btn-outline-primary\" (click)=\"onSubmitCustom()\">Use</button>\n          @if (showUseLast()) {\n            <button type=\"button\" class=\"btn-use-last\" (click)=\"onUseLast()\">Use last: {{ lastApplied() }}</button>\n          }\n          <button type=\"button\" class=\"btn-outline-cancel\" (click)=\"onCancel()\">Cancel</button>\n        </div>\n      </div>\n\n    </div>\n  </div>\n</dialog>", styles: ["dialog.compact-dialog-overlay{position:fixed;inset:0;margin:auto;width:440px;max-width:90vw;padding:24px;min-height:220px;max-height:85vh;overflow-y:auto;border:none;border-radius:8px;background:#fff;box-shadow:0 4px 20px #00000026;z-index:200000}dialog.compact-dialog-overlay::backdrop{background-color:#00000080;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);z-index:199999}.dialog-title{margin-top:0;margin-bottom:16px;font-size:1.25rem;font-weight:600;color:#1f2937}.dialog-content{display:flex;flex-direction:column}.dialog-stack{display:flex;flex-direction:column;gap:16px}.selection-section{display:flex;flex-direction:column;gap:8px}.selection-section .section-label{font-size:.85rem;font-weight:500;color:#4b5563}.selection-section .age-tag-cloud{display:flex;flex-wrap:wrap;gap:6px}.selection-section .age-tag-cloud .age-tag{padding:4px 10px;font-size:.85rem;background-color:#f3f4f6;border:1px solid #d1d5db;border-radius:4px;cursor:pointer;transition:background-color .2s}.selection-section .age-tag-cloud .age-tag:hover{background-color:#e5e7eb}.divider{display:flex;align-items:center;text-align:center;margin:4px 0}.divider .divider-line{flex-grow:1;height:1px;background-color:#e5e7eb}.divider .divider-text{padding:0 10px;font-size:.75rem;font-weight:600;color:#9ca3af}.manual-entry{display:flex;flex-direction:column;gap:12px}.custom-form-field{display:flex;flex-direction:column;gap:4px}.custom-form-field .field-label{font-size:.85rem;font-weight:500;color:#4b5563}.custom-form-field .native-input{padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:.95rem;outline:none;transition:border-color .2s}.custom-form-field .native-input:focus{border-color:#2563eb;box-shadow:0 0 0 2px #2563eb1a}.native-autocomplete-list{position:static;top:100%;left:0;right:0;background:#fff;border:1px solid #d1d5db;border-radius:6px;box-shadow:0 4px 12px #0000001a;list-style:none;padding:0;margin:2px 0 0;max-height:150px;overflow-y:auto;z-index:10}.native-autocomplete-list .autocomplete-option{padding:8px 12px;font-size:.9rem;cursor:pointer}.native-autocomplete-list .autocomplete-option:hover{background-color:#f3f4f6;color:#2563eb}.native-autocomplete-list .autocomplete-option.new-option{font-weight:600;color:#2563eb}.native-autocomplete-list .new-badge{font-size:.7rem;margin-left:6px;padding:1px 6px;border-radius:999px;background:#dbeafe}.action-row{display:flex;justify-content:flex-end;gap:8px;margin-top:8px}.action-row button{padding:6px 14px;border-radius:6px;font-size:.9rem;cursor:pointer;font-weight:500}.action-row .btn-outline-primary{background-color:#2563eb;color:#fff;border:none}.action-row .btn-outline-primary:hover{background-color:#1d4ed8}.action-row .btn-outline-cancel{background-color:transparent;color:#4b5563;border:1px solid #d1d5db}.action-row .btn-outline-cancel:hover{background-color:#f3f4f6}.btn-use-last{padding:.4rem .9rem;border:1px solid #c0392b;border-radius:4px;background:#fdecea;color:#c0392b;font-weight:600;cursor:pointer}.btn-use-last:hover{background:#c0392b;color:#fff}\n"] }]
        }], propDecorators: { dialogRef: [{
                type: ViewChild,
                args: ['ageSelectorDialog']
            }], currentSelection: [{ type: i0.Input, args: [{ isSignal: true, alias: "currentSelection", required: false }] }], selected: [{ type: i0.Output, args: ["selected"] }], dismissed: [{ type: i0.Output, args: ["dismissed"] }], onDocumentClick: [{
                type: HostListener,
                args: ['document:click', ['$event']]
            }] } });

class HpoAgeSelectorComponent {
    dialogComponent;
    selectedOnset = input(null, ...(ngDevMode ? [{ debugName: "selectedOnset" }] : /* istanbul ignore next */ []));
    size = input('normal', ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    onsetChanged = output();
    openSelectorDialog() {
        if (this.disabled())
            return;
        this.dialogComponent.open();
    }
    onDialogSelected(result) {
        if (result) {
            this.onsetChanged.emit(result);
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoAgeSelectorComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.17", type: HpoAgeSelectorComponent, isStandalone: true, selector: "hpo-age-selector", inputs: { selectedOnset: { classPropertyName: "selectedOnset", publicName: "selectedOnset", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onsetChanged: "onsetChanged" }, viewQueries: [{ propertyName: "dialogComponent", first: true, predicate: HpoAgeSelectorDialogComponent, descendants: true }], ngImport: i0, template: "<button\n  type=\"button\"\n  [disabled]=\"disabled()\"\n  [class]=\"selectedOnset() ? 'age-picker-trigger' : 'annotation-action'\"\n  [class.annotation-value-small]=\"size() === 'small'\"\n  (click)=\"openSelectorDialog()\">\n  {{ selectedOnset() || '+Add Age of Onset' }}\n</button>\n\n<hpo-age-selector-dialog\n  [currentSelection]=\"selectedOnset()\"\n  (selected)=\"onDialogSelected($event)\">\n</hpo-age-selector-dialog>\n\n", styles: [".age-picker-trigger{background:transparent;border:none;padding:4px 8px;cursor:pointer;text-align:left;font-family:inherit;font-size:13px;border-radius:4px;width:100%}.age-picker-trigger:hover{background-color:#f3f4f6}.age-picker-small{font-size:11px;padding:2px 6px}.age-value{color:#1f2937;font-weight:500}.placeholder-text{color:#9ca3af;font-style:italic}\n"], dependencies: [{ kind: "component", type: HpoAgeSelectorDialogComponent, selector: "hpo-age-selector-dialog", inputs: ["currentSelection"], outputs: ["selected", "dismissed"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoAgeSelectorComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-age-selector', standalone: true, imports: [HpoAgeSelectorDialogComponent], template: "<button\n  type=\"button\"\n  [disabled]=\"disabled()\"\n  [class]=\"selectedOnset() ? 'age-picker-trigger' : 'annotation-action'\"\n  [class.annotation-value-small]=\"size() === 'small'\"\n  (click)=\"openSelectorDialog()\">\n  {{ selectedOnset() || '+Add Age of Onset' }}\n</button>\n\n<hpo-age-selector-dialog\n  [currentSelection]=\"selectedOnset()\"\n  (selected)=\"onDialogSelected($event)\">\n</hpo-age-selector-dialog>\n\n", styles: [".age-picker-trigger{background:transparent;border:none;padding:4px 8px;cursor:pointer;text-align:left;font-family:inherit;font-size:13px;border-radius:4px;width:100%}.age-picker-trigger:hover{background-color:#f3f4f6}.age-picker-small{font-size:11px;padding:2px 6px}.age-value{color:#1f2937;font-weight:500}.placeholder-text{color:#9ca3af;font-style:italic}\n"] }]
        }], propDecorators: { dialogComponent: [{
                type: ViewChild,
                args: [HpoAgeSelectorDialogComponent]
            }], selectedOnset: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectedOnset", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], onsetChanged: [{ type: i0.Output, args: ["onsetChanged"] }] } });

const SEVERITY_TERM_IDS = new Set([
    'HP:0012825', // Mild
    'HP:0012826', // Moderate
    'HP:0012828', // Severe
]);
class HpoModifierComponent {
    availableModifiers = input.required(...(ngDevMode ? [{ debugName: "availableModifiers" }] : /* istanbul ignore next */ []));
    selectedModifiers = model([], ...(ngDevMode ? [{ debugName: "selectedModifiers" }] : /* istanbul ignore next */ []));
    placeholder = input('Search modifiers...', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
    modifierToggled = output();
    menuClosed = output();
    quickModifiers = computed(() => this.availableModifiers().filter(t => SEVERITY_TERM_IDS.has(t.hpoId)), ...(ngDevMode ? [{ debugName: "quickModifiers" }] : /* istanbul ignore next */ []));
    control = new FormControl('', {
        validators: [this.mustBeKnownTerm.bind(this)]
    });
    searchQuery = signal('', ...(ngDevMode ? [{ debugName: "searchQuery" }] : /* istanbul ignore next */ []));
    isOpen = signal(false, ...(ngDevMode ? [{ debugName: "isOpen" }] : /* istanbul ignore next */ []));
    activeIndex = signal(-1, ...(ngDevMode ? [{ debugName: "activeIndex" }] : /* istanbul ignore next */ []));
    filteredOptions = computed(() => {
        const query = this.searchQuery().trim().toLowerCase();
        const all = this.availableModifiers();
        if (!query)
            return all;
        return all.filter(t => t.hpoLabel.toLowerCase().includes(query) || t.hpoId.toLowerCase().includes(query));
    }, ...(ngDevMode ? [{ debugName: "filteredOptions" }] : /* istanbul ignore next */ []));
    constructor() {
        this.control.valueChanges.subscribe(value => {
            const query = typeof value === 'string' ? value : value?.hpoLabel ?? '';
            this.searchQuery.set(query);
            this.activeIndex.set(-1);
            if (typeof value === 'string') {
                this.isOpen.set(value.length > 0);
            }
        });
    }
    mustBeKnownTerm(ctrl) {
        const value = ctrl.value;
        if (!value)
            return null;
        return typeof value === 'string' ? { invalidSelection: true } : null;
    }
    isSelected(term) {
        return this.selectedModifiers().some(t => t.hpoId === term.hpoId);
    }
    selectQuickModifier(mod) {
        this.addModifier(mod);
    }
    onFocus() {
        this.isOpen.set(true);
    }
    onFocusOut(event) {
        const wrapper = event.currentTarget;
        const next = event.relatedTarget;
        if (!next || !wrapper.contains(next)) {
            this.isOpen.set(false);
        }
    }
    onKeydown(event) {
        const options = this.filteredOptions();
        if (!options.length)
            return;
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                this.isOpen.set(true);
                this.activeIndex.set((this.activeIndex() + 1) % options.length);
                break;
            case 'ArrowUp':
                event.preventDefault();
                this.isOpen.set(true);
                this.activeIndex.set((this.activeIndex() - 1 + options.length) % options.length);
                break;
            case 'Enter': {
                const active = this.activeIndex();
                if (active >= 0 && active < options.length) {
                    event.preventDefault();
                    this.onOptionSelected(options[active]);
                }
                break;
            }
            case 'Escape':
                this.isOpen.set(false);
                break;
        }
    }
    onOptionSelected(option) {
        this.addModifier(option);
        this.clear();
        this.isOpen.set(false);
        this.menuClosed.emit();
    }
    removeModifier(term) {
        this.selectedModifiers.set(this.selectedModifiers().filter(t => t.hpoId !== term.hpoId));
        this.modifierToggled.emit({ modifier: term, selected: false });
    }
    addModifier(term) {
        if (this.isSelected(term))
            return;
        this.selectedModifiers.set([...this.selectedModifiers(), term]);
        this.modifierToggled.emit({ modifier: term, selected: true });
    }
    clear() {
        this.control.setValue('');
    }
    closeMenu() {
        this.menuClosed.emit();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoModifierComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: HpoModifierComponent, isStandalone: true, selector: "hpo-modifier", inputs: { availableModifiers: { classPropertyName: "availableModifiers", publicName: "availableModifiers", isSignal: true, isRequired: true, transformFunction: null }, selectedModifiers: { classPropertyName: "selectedModifiers", publicName: "selectedModifiers", isSignal: true, isRequired: false, transformFunction: null }, placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { selectedModifiers: "selectedModifiersChange", modifierToggled: "modifierToggled", menuClosed: "menuClosed" }, ngImport: i0, template: "<div class=\"modifier-menu-card\">\n\n  @if (quickModifiers().length) {\n    <label class=\"section-label\">Severity</label>\n    <div class=\"quick-select-row\">\n      @for (mod of quickModifiers(); track mod.hpoId) {\n        <button\n          type=\"button\"\n          class=\"btn-small\"\n          [class.is-selected]=\"isSelected(mod)\"\n          (click)=\"selectQuickModifier(mod)\">\n          {{ mod.hpoLabel }}\n        </button>\n      }\n    </div>\n  }\n\n  @if (selectedModifiers().length) {\n    <div class=\"selected-chips-row\">\n      @for (mod of selectedModifiers(); track mod.hpoId) {\n        <span class=\"modifier-chip\">\n          {{ mod.hpoLabel }}\n          <button type=\"button\" class=\"chip-remove-btn\" (click)=\"removeModifier(mod)\" aria-label=\"Remove modifier\">\n            <app-icon name=\"close\" [size]=\"14\" />\n          </button>\n        </span>\n      }\n    </div>\n  }\n\n  <div class=\"inline-modifier-header\">\n    <span class=\"inline-label\">Modifiers</span>\n\n    <div class=\"combobox-wrapper\" (focusout)=\"onFocusOut($event)\">\n      <input\n        type=\"text\"\n        #hpoInput\n        class=\"combobox-input\"\n        [class.has-error]=\"control.hasError('invalidSelection') && control.touched\"\n        [placeholder]=\"placeholder()\"\n        [formControl]=\"control\"\n        role=\"combobox\"\n        [attr.aria-expanded]=\"isOpen()\"\n        aria-autocomplete=\"list\"\n        aria-controls=\"modifier-listbox\"\n        (focus)=\"onFocus()\"\n        (keydown)=\"onKeydown($event)\"\n        (blur)=\"control.markAsTouched()\"\n        spellcheck=\"false\"\n        autocomplete=\"off\">\n\n      @if (control.value) {\n        <button type=\"button\" class=\"clear-btn\" aria-label=\"Clear\" (click)=\"clear()\">\n          <app-icon name=\"close\" [size]=\"16\" />\n        </button>\n      }\n\n      @if (isOpen() && filteredOptions().length) {\n        <ul id=\"modifier-listbox\" class=\"combobox-listbox\" role=\"listbox\">\n          @for (option of filteredOptions(); track option.hpoId; let i = $index) {\n            <li\n              role=\"option\"\n              class=\"combobox-option\"\n              [class.is-active]=\"i === activeIndex()\"\n              (mousedown)=\"$event.preventDefault(); onOptionSelected(option)\">\n              <span class=\"option-matched-text\">{{ option.hpoLabel }}</span>\n              <small class=\"option-id\"> ({{ option.hpoId }})</small>\n            </li>\n          }\n        </ul>\n      }\n    </div>\n  </div>\n\n  @if (control.hasError('invalidSelection') && control.touched) {\n    <div class=\"error-text-fallback\">Please select a term from the list</div>\n  }\n\n  <div class=\"modifier-menu-footer\">\n    <button type=\"button\" class=\"btn-close-menu\" (click)=\"closeMenu()\">Done</button>\n  </div>\n\n</div>", styles: [".modifier-menu-card{display:flex;flex-direction:column;gap:1rem;padding:1.25rem;background-color:#fff;font-size:.9rem}.section-label{display:block;font-size:.8rem;font-weight:600;color:#475569;text-transform:uppercase;letter-spacing:.03em;margin-bottom:.5rem}.quick-select-row{display:flex;gap:.5rem;flex-wrap:wrap}.btn-small{font-size:.8rem;line-height:1.2;padding:.4rem .75rem;min-width:0;background:transparent;border:1px solid #cbd5e1;border-radius:6px;color:#334155;cursor:pointer}.btn-small:hover{background-color:#f8fafc}.btn-small.is-selected{background-color:#eff6ff;border-color:#2563eb;color:#2563eb}.selected-chips-row{display:flex;flex-wrap:wrap;gap:.4rem}.modifier-chip{display:inline-flex;align-items:center;gap:.3rem;padding:.25rem .4rem .25rem .65rem;background-color:#f0f9ff;border:1px solid #bae6fd;border-radius:999px;color:#0369a1;font-size:.8rem;line-height:1.2}.chip-remove-btn{display:inline-flex;align-items:center;justify-content:center;width:1.1rem;height:1.1rem;padding:0;border:none;background:transparent;color:#0369a1;cursor:pointer;border-radius:50%}.chip-remove-btn:hover{background-color:#bae6fd}.inline-modifier-header{display:flex;flex-direction:column;gap:.4rem}.inline-label{font-size:.8rem;font-weight:600;color:#475569;text-transform:uppercase;letter-spacing:.03em}.combobox-wrapper{position:relative;width:100%}.combobox-input{width:100%;box-sizing:border-box;padding:.5rem 2rem .5rem .75rem;font-size:.9rem;border:1px solid #cbd5e1;border-radius:6px;outline:none;min-height:2.25rem;transition:border-color .15s}.combobox-input:focus{border-color:#2563eb}.combobox-input.has-error{border-color:#dc2626}.clear-btn{position:absolute;right:.4rem;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:1.5rem;height:1.5rem;padding:0;border:none;background:transparent;color:#64748b;cursor:pointer;border-radius:50%}.clear-btn:hover{background-color:#f1f5f9}.combobox-listbox{position:absolute;top:calc(100% + 4px);left:0;right:0;z-index:10;margin:0;padding:.25rem;list-style:none;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 4px 12px #0000001a;max-height:240px;overflow-y:auto}.combobox-option{display:flex;align-items:baseline;gap:.4rem;padding:.5rem .6rem;border-radius:6px;cursor:pointer}.combobox-option:hover,.combobox-option.is-active{background-color:#f1f5f9}.option-matched-text{color:#0f172a}.option-id{color:#94a3b8;font-family:monospace;font-size:.75rem}.error-text-fallback{color:#991b1b;font-size:.8rem;margin-top:-.5rem}.modifier-menu-footer{display:flex;justify-content:flex-end;padding-top:.5rem;border-top:1px solid #e2e8f0}.btn-close-menu{padding:.5rem 1.25rem;background-color:#0f172a;color:#fff;border:none;border-radius:6px;font-size:.9rem;cursor:pointer}.btn-close-menu:hover{background-color:#1e293b}\n"], dependencies: [{ kind: "ngmodule", type: ReactiveFormsModule }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.FormControlDirective, selector: "[formControl]", inputs: ["formControl", "disabled", "ngModel"], outputs: ["ngModelChange"], exportAs: ["ngForm"] }, { kind: "component", type: IconComponent, selector: "app-icon", inputs: ["name", "size"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoModifierComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-modifier', standalone: true, imports: [ReactiveFormsModule, IconComponent], template: "<div class=\"modifier-menu-card\">\n\n  @if (quickModifiers().length) {\n    <label class=\"section-label\">Severity</label>\n    <div class=\"quick-select-row\">\n      @for (mod of quickModifiers(); track mod.hpoId) {\n        <button\n          type=\"button\"\n          class=\"btn-small\"\n          [class.is-selected]=\"isSelected(mod)\"\n          (click)=\"selectQuickModifier(mod)\">\n          {{ mod.hpoLabel }}\n        </button>\n      }\n    </div>\n  }\n\n  @if (selectedModifiers().length) {\n    <div class=\"selected-chips-row\">\n      @for (mod of selectedModifiers(); track mod.hpoId) {\n        <span class=\"modifier-chip\">\n          {{ mod.hpoLabel }}\n          <button type=\"button\" class=\"chip-remove-btn\" (click)=\"removeModifier(mod)\" aria-label=\"Remove modifier\">\n            <app-icon name=\"close\" [size]=\"14\" />\n          </button>\n        </span>\n      }\n    </div>\n  }\n\n  <div class=\"inline-modifier-header\">\n    <span class=\"inline-label\">Modifiers</span>\n\n    <div class=\"combobox-wrapper\" (focusout)=\"onFocusOut($event)\">\n      <input\n        type=\"text\"\n        #hpoInput\n        class=\"combobox-input\"\n        [class.has-error]=\"control.hasError('invalidSelection') && control.touched\"\n        [placeholder]=\"placeholder()\"\n        [formControl]=\"control\"\n        role=\"combobox\"\n        [attr.aria-expanded]=\"isOpen()\"\n        aria-autocomplete=\"list\"\n        aria-controls=\"modifier-listbox\"\n        (focus)=\"onFocus()\"\n        (keydown)=\"onKeydown($event)\"\n        (blur)=\"control.markAsTouched()\"\n        spellcheck=\"false\"\n        autocomplete=\"off\">\n\n      @if (control.value) {\n        <button type=\"button\" class=\"clear-btn\" aria-label=\"Clear\" (click)=\"clear()\">\n          <app-icon name=\"close\" [size]=\"16\" />\n        </button>\n      }\n\n      @if (isOpen() && filteredOptions().length) {\n        <ul id=\"modifier-listbox\" class=\"combobox-listbox\" role=\"listbox\">\n          @for (option of filteredOptions(); track option.hpoId; let i = $index) {\n            <li\n              role=\"option\"\n              class=\"combobox-option\"\n              [class.is-active]=\"i === activeIndex()\"\n              (mousedown)=\"$event.preventDefault(); onOptionSelected(option)\">\n              <span class=\"option-matched-text\">{{ option.hpoLabel }}</span>\n              <small class=\"option-id\"> ({{ option.hpoId }})</small>\n            </li>\n          }\n        </ul>\n      }\n    </div>\n  </div>\n\n  @if (control.hasError('invalidSelection') && control.touched) {\n    <div class=\"error-text-fallback\">Please select a term from the list</div>\n  }\n\n  <div class=\"modifier-menu-footer\">\n    <button type=\"button\" class=\"btn-close-menu\" (click)=\"closeMenu()\">Done</button>\n  </div>\n\n</div>", styles: [".modifier-menu-card{display:flex;flex-direction:column;gap:1rem;padding:1.25rem;background-color:#fff;font-size:.9rem}.section-label{display:block;font-size:.8rem;font-weight:600;color:#475569;text-transform:uppercase;letter-spacing:.03em;margin-bottom:.5rem}.quick-select-row{display:flex;gap:.5rem;flex-wrap:wrap}.btn-small{font-size:.8rem;line-height:1.2;padding:.4rem .75rem;min-width:0;background:transparent;border:1px solid #cbd5e1;border-radius:6px;color:#334155;cursor:pointer}.btn-small:hover{background-color:#f8fafc}.btn-small.is-selected{background-color:#eff6ff;border-color:#2563eb;color:#2563eb}.selected-chips-row{display:flex;flex-wrap:wrap;gap:.4rem}.modifier-chip{display:inline-flex;align-items:center;gap:.3rem;padding:.25rem .4rem .25rem .65rem;background-color:#f0f9ff;border:1px solid #bae6fd;border-radius:999px;color:#0369a1;font-size:.8rem;line-height:1.2}.chip-remove-btn{display:inline-flex;align-items:center;justify-content:center;width:1.1rem;height:1.1rem;padding:0;border:none;background:transparent;color:#0369a1;cursor:pointer;border-radius:50%}.chip-remove-btn:hover{background-color:#bae6fd}.inline-modifier-header{display:flex;flex-direction:column;gap:.4rem}.inline-label{font-size:.8rem;font-weight:600;color:#475569;text-transform:uppercase;letter-spacing:.03em}.combobox-wrapper{position:relative;width:100%}.combobox-input{width:100%;box-sizing:border-box;padding:.5rem 2rem .5rem .75rem;font-size:.9rem;border:1px solid #cbd5e1;border-radius:6px;outline:none;min-height:2.25rem;transition:border-color .15s}.combobox-input:focus{border-color:#2563eb}.combobox-input.has-error{border-color:#dc2626}.clear-btn{position:absolute;right:.4rem;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:1.5rem;height:1.5rem;padding:0;border:none;background:transparent;color:#64748b;cursor:pointer;border-radius:50%}.clear-btn:hover{background-color:#f1f5f9}.combobox-listbox{position:absolute;top:calc(100% + 4px);left:0;right:0;z-index:10;margin:0;padding:.25rem;list-style:none;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 4px 12px #0000001a;max-height:240px;overflow-y:auto}.combobox-option{display:flex;align-items:baseline;gap:.4rem;padding:.5rem .6rem;border-radius:6px;cursor:pointer}.combobox-option:hover,.combobox-option.is-active{background-color:#f1f5f9}.option-matched-text{color:#0f172a}.option-id{color:#94a3b8;font-family:monospace;font-size:.75rem}.error-text-fallback{color:#991b1b;font-size:.8rem;margin-top:-.5rem}.modifier-menu-footer{display:flex;justify-content:flex-end;padding-top:.5rem;border-top:1px solid #e2e8f0}.btn-close-menu{padding:.5rem 1.25rem;background-color:#0f172a;color:#fff;border:none;border-radius:6px;font-size:.9rem;cursor:pointer}.btn-close-menu:hover{background-color:#1e293b}\n"] }]
        }], ctorParameters: () => [], propDecorators: { availableModifiers: [{ type: i0.Input, args: [{ isSignal: true, alias: "availableModifiers", required: true }] }], selectedModifiers: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectedModifiers", required: false }] }, { type: i0.Output, args: ["selectedModifiersChange"] }], placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], modifierToggled: [{ type: i0.Output, args: ["modifierToggled"] }], menuClosed: [{ type: i0.Output, args: ["menuClosed"] }] } });

class HpoModifierDialogComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : /* istanbul ignore next */ []));
    done = output();
    currentSelection = signal([], ...(ngDevMode ? [{ debugName: "currentSelection" }] : /* istanbul ignore next */ []));
    dialogEl;
    emitted = false;
    constructor() {
        afterNextRender(() => {
            this.currentSelection.set(this.data().selectedModifiers);
            this.dialogEl?.nativeElement.showModal();
        });
    }
    onDone() {
        this.dialogEl?.nativeElement.close();
        this.done.emit({ selectedModifiers: this.currentSelection() });
    }
    close() {
        const modal = this.dialogEl?.nativeElement;
        if (modal?.open) {
            modal.close();
        }
    }
    /** Single emission point: fires for the Done button, Esc, and backdrop alike. */
    onNativeClose() {
        if (this.emitted)
            return;
        this.emitted = true;
        this.done.emit({ selectedModifiers: this.currentSelection() });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoModifierDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.17", type: HpoModifierDialogComponent, isStandalone: true, selector: "hpo-modifier-dialog", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { done: "done" }, viewQueries: [{ propertyName: "dialogEl", first: true, predicate: ["modifierDialogEl"], descendants: true }], ngImport: i0, template: `
    <dialog #modifierDialogEl (close)="onNativeClose()" class="orcid-modal modifier-dialog-modal">
      <div class="modifier-dialog-shell">
        <hpo-modifier
          [availableModifiers]="data().availableModifiers"
          [(selectedModifiers)]="currentSelection"
          (menuClosed)="onDone()"
        />
      </div>
    </dialog>
  `, isInline: true, styles: [":host{display:contents}.orcid-modal{border:none;border-radius:8px;padding:0;width:380px;max-width:90vw;box-shadow:0 8px 24px #0003}.orcid-modal::backdrop{background:#00000080}.modifier-dialog-shell{display:flex;flex-direction:column}\n"], dependencies: [{ kind: "component", type: HpoModifierComponent, selector: "hpo-modifier", inputs: ["availableModifiers", "selectedModifiers", "placeholder"], outputs: ["selectedModifiersChange", "modifierToggled", "menuClosed"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoModifierDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-modifier-dialog', standalone: true, imports: [HpoModifierComponent], template: `
    <dialog #modifierDialogEl (close)="onNativeClose()" class="orcid-modal modifier-dialog-modal">
      <div class="modifier-dialog-shell">
        <hpo-modifier
          [availableModifiers]="data().availableModifiers"
          [(selectedModifiers)]="currentSelection"
          (menuClosed)="onDone()"
        />
      </div>
    </dialog>
  `, styles: [":host{display:contents}.orcid-modal{border:none;border-radius:8px;padding:0;width:380px;max-width:90vw;box-shadow:0 8px 24px #0003}.orcid-modal::backdrop{background:#00000080}.modifier-dialog-shell{display:flex;flex-direction:column}\n"] }]
        }], ctorParameters: () => [], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], done: [{ type: i0.Output, args: ["done"] }], dialogEl: [{
                type: ViewChild,
                args: ['modifierDialogEl']
            }] } });

/*
 * This component provides one row in the HPO annotation table and allows users to "polish" the
 * annotations by toggling observed/excluded, setting onsets, adding modifiers, deleting annotations,
 * and adding new annotations via autocompletion.
*/
class HpoPolishRowComponent {
    annotation = model.required(...(ngDevMode ? [{ debugName: "annotation" }] : /* istanbul ignore next */ []));
    hierarchy = signal(null, ...(ngDevMode ? [{ debugName: "hierarchy" }] : /* istanbul ignore next */ []));
    hierarchyProvider = input.required(...(ngDevMode ? [{ debugName: "hierarchyProvider" }] : /* istanbul ignore next */ []));
    availableModifiers = input([], ...(ngDevMode ? [{ debugName: "availableModifiers" }] : /* istanbul ignore next */ []));
    updated = output();
    deleteRequested = output();
    termClick = output();
    // Local autocomplete search inputs
    modifierSearchQuery = signal('', ...(ngDevMode ? [{ debugName: "modifierSearchQuery" }] : /* istanbul ignore next */ []));
    triggerEl = viewChild.required('hierarchyTrigger');
    menuPosition = signal({ top: 0, left: 0 }, ...(ngDevMode ? [{ debugName: "menuPosition" }] : /* istanbul ignore next */ []));
    showHierarchyMenu = signal(false, ...(ngDevMode ? [{ debugName: "showHierarchyMenu" }] : /* istanbul ignore next */ []));
    showModifierMenu = signal(false, ...(ngDevMode ? [{ debugName: "showModifierMenu" }] : /* istanbul ignore next */ []));
    isModifierDialogOpen = signal(false, ...(ngDevMode ? [{ debugName: "isModifierDialogOpen" }] : /* istanbul ignore next */ []));
    filteredModifiers = computed(() => {
        const query = this.modifierSearchQuery().toLowerCase().trim();
        const available = this.availableModifiers();
        const currentSelected = this.annotation().modifiers || [];
        return available.filter(mod => !currentSelected.includes(mod) &&
            mod.hpoLabel.includes(query));
    }, ...(ngDevMode ? [{ debugName: "filteredModifiers" }] : /* istanbul ignore next */ []));
    formattedModifierOptions = computed(() => {
        return this.availableModifiers().map(m => ({ id: m, label: m }));
    }, ...(ngDevMode ? [{ debugName: "formattedModifierOptions" }] : /* istanbul ignore next */ []));
    remainingModifierLabels = computed(() => {
        const mods = this.annotation().modifiers ?? [];
        return mods
            .slice(2)
            .map(m => m.hpoLabel)
            .join('\n');
    }, ...(ngDevMode ? [{ debugName: "remainingModifierLabels" }] : /* istanbul ignore next */ []));
    modifierButtonText = computed(() => {
        const count = this.annotation().modifiers?.length ?? 0;
        return count === 0 ? '+Add modifier' : 'Edit';
    }, ...(ngDevMode ? [{ debugName: "modifierButtonText" }] : /* istanbul ignore next */ []));
    toggleModifierModal() {
        this.isModifierDialogOpen.update(v => !v);
    }
    onModifierDialogDone(result) {
        this.isModifierDialogOpen.set(false);
        this.updateModifiers(result.selectedModifiers);
    }
    updateModifiers(updatedMods) {
        const updatedAnnotation = {
            ...this.annotation(),
            modifiers: updatedMods
        };
        this.annotation.set(updatedAnnotation);
        this.updated.emit(updatedAnnotation);
    }
    toggleHierarchyMenu() {
        this.showHierarchyMenu.update(v => !v);
    }
    async openHierarchyMenu() {
        const rect = this.triggerEl().nativeElement.getBoundingClientRect();
        this.menuPosition.set({
            top: rect.bottom + 4,
            left: rect.left,
        });
        const provider = this.hierarchyProvider();
        const data = await provider(this.annotation().termId);
        this.hierarchy.set(data);
        this.showHierarchyMenu.set(true);
    }
    /* replace a term with a parent or child from the hierarchy menu */
    async replaceTerm(target) {
        const updatedAnnotation = {
            ...this.annotation(),
            termId: target.hpoId,
            label: target.hpoLabel
        };
        this.annotation.set(updatedAnnotation);
        this.updated.emit(updatedAnnotation);
        //  fetch fresh data for the new term immediately
        // this prevents the menu from showing stale data on the next open
        const provider = this.hierarchyProvider();
        const data = await provider(target.hpoId);
        this.hierarchy.set(data);
        this.showHierarchyMenu.set(false);
    }
    toggleObserved() {
        const currentlyExcluded = this.annotation().excluded;
        const willBeExcluded = !currentlyExcluded; // we are about to toggle from observed to excluded
        const updatedAnnotation = {
            ...this.annotation(),
            excluded: willBeExcluded,
            // clear modifiers and onset if we are about to exclude a term
            onsetString: willBeExcluded ? undefined : this.annotation().onsetString,
            modifiers: willBeExcluded ? [] : this.annotation().modifiers
        };
        this.annotation.set(updatedAnnotation);
        this.updated.emit(updatedAnnotation);
    }
    removeModifier(idx) {
        const currentMods = this.annotation().modifiers || [];
        const updatedMods = currentMods.filter((_, i) => i !== idx);
        const updatedAnnotation = {
            ...this.annotation(),
            modifiers: updatedMods
        };
        this.annotation.set(updatedAnnotation);
        this.updated.emit(updatedAnnotation);
    }
    changeOnset(newOnset) {
        const updatedAnnotation = {
            ...this.annotation(),
            onsetString: newOnset || undefined
        };
        this.annotation.set(updatedAnnotation);
        this.updated.emit(updatedAnnotation);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoPolishRowComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: HpoPolishRowComponent, isStandalone: true, selector: "tr[hpo-polisher-row]", inputs: { annotation: { classPropertyName: "annotation", publicName: "annotation", isSignal: true, isRequired: true, transformFunction: null }, hierarchyProvider: { classPropertyName: "hierarchyProvider", publicName: "hierarchyProvider", isSignal: true, isRequired: true, transformFunction: null }, availableModifiers: { classPropertyName: "availableModifiers", publicName: "availableModifiers", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { annotation: "annotationChange", updated: "updated", deleteRequested: "deleteRequested", termClick: "termClick" }, viewQueries: [{ propertyName: "triggerEl", first: true, predicate: ["hierarchyTrigger"], descendants: true, isSignal: true }], ngImport: i0, template: "  <td class=\"hpo-id-cell\" [class.excluded-annotation]=\"annotation().excluded\">\n     <a \n      [href]=\"'https://hpo.jax.org/browse/term/' + annotation().termId\"\n      target=\"_blank\"\n      rel=\"noopener\"\n      class=\"link-text\">\n      {{ annotation().termId }}\n    </a>\n  </td>\n\n  <td class=\"label-cell\" [class.excluded-annotation]=\"annotation().excluded\">\n    <div class=\"dropdown-wrapper\">\n    <span\n      #hierarchyTrigger\n      (click)=\"openHierarchyMenu()\"\n      class=\"dropdown-trigger\">\n        {{ annotation().label }} <span class=\"caret\">\u25BC</span>\n    </span>\n\n    @if (showHierarchyMenu()) {\n  <div class=\"local-context-menu\" [style.top.px]=\"menuPosition().top\" [style.left.px]=\"menuPosition().left\" (mouseleave)=\"showHierarchyMenu.set(false)\">\n    @if (hierarchy()?.parents?.length) {\n        <div class=\"menu-section-title\">Parents</div>\n        <ul>\n        @for (p of hierarchy()?.parents; track p.hpoId) {\n            <li (click)=\"replaceTerm(p)\" class=\"menu-item\">{{ p.hpoLabel }} ({{ p.hpoId }})</li>\n        }\n        </ul>\n    }\n    @if (hierarchy()?.children?.length) {\n        <div class=\"menu-section-title\">Children</div>\n        <ul>\n        @for (c of hierarchy()?.children; track c.hpoId) {\n            <li (click)=\"replaceTerm(c)\" class=\"menu-item\">{{ c.hpoLabel }} ({{ c.hpoId }})</li>\n        }\n        </ul>\n    }\n    @if (!hierarchy()) {\n      <div class=\"menu-item-empty\">Loading\u2026</div>\n    } @else if (!hierarchy()?.parents?.length && !hierarchy()?.children?.length) {\n      <div class=\"menu-item-empty\">No related terms found</div>\n    }\n  </div>\n}\n    </div>\n</td>\n\n  <td>\n      <span class=\"badge\" [ngClass]=\"annotation().excluded ?  'badge-red' : 'badge-green'\">\n      {{ annotation().excluded ?  'EXC' : 'OBS' }}\n      </span>\n  </td>\n\n  <td class=\"onset-cell\">\n    <hpo-age-selector\n      size=\"small\"\n      [selectedOnset]=\"annotation().onsetString || null\"\n      [disabled]=\"annotation().excluded\"\n      (onsetChanged)=\"changeOnset($event)\"\n    />\n  </td>\n\n  <td class=\"modifier-cell\">\n    <div class=\"active-modifiers-preview\" \n    [class.disabled-section]=\"annotation().excluded\"\n    (click)=\"!annotation().excluded && toggleModifierModal()\">\n      @for (mod of annotation().modifiers?.slice(0,2) ?? []; track mod.hpoId) {\n        <span class=\"modifier-chip\"\n                [title]=\"mod.hpoLabel\">\n             {{ mod.hpoLabel.length > 10 ? mod.hpoLabel.slice(0, 10) + '\u2026' : mod.hpoLabel }}\n        </span>\n        }\n\n        @if ((annotation().modifiers?.length ?? 0) > 2) {\n        <span\n            class=\"modifier-chip more\"\n            [title]=\"remainingModifierLabels()\">\n            +{{ (annotation().modifiers?.length ?? 0) - 2 }}\n        </span>\n        }\n        <button\n            class=\"annotation-action\"\n            [disabled]=\"annotation().excluded\"\n            (click)=\"toggleModifierModal(); $event.stopPropagation()\">\n            {{ modifierButtonText() }}\n        </button>\n    </div>\n    @if (isModifierDialogOpen()) {\n        <hpo-modifier-dialog\n            [data]=\"{ availableModifiers: availableModifiers(), selectedModifiers: annotation().modifiers ?? [] }\"\n            (done)=\"onModifierDialogDone($event)\"\n        />\n    }\n  </td>\n\n  <td class=\"action-cell\">\n      <div class=\"action-group\">\n        <button\n            title=\"Toggle observed/excluded\"\n            (click)=\"toggleObserved()\">\n            <svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"currentColor\">\n                <path d=\"M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z\"/>\n            </svg>\n        </button>\n\n        <button\n            color=\"warn\"\n            title=\"Delete annotation\"\n            (click)=\"deleteRequested.emit()\">\n            \uD83D\uDDD1\n        </button>\n    </div>\n  </td>", styles: [":host{display:table-row;--border-color: #e5e7eb;--bg-gray-light: #f9fafb;--text-gray-dark: #374151;--text-gray-muted: #6b7280;--green-bg: #dcfce7;--green-text: #15803d;--red-bg: #fee2e2;--red-text: #b91c1c;--blue-primary: #2563eb;--blue-hover: #1d4ed8;--shadow: 0 4px 6px -1px rgba(0, 0, 0, .1), 0 2px 4px -1px rgba(0, 0, 0, .06)}.label-cell{position:relative}.dropdown-wrapper{position:relative;display:inline-block}.dropdown-trigger{cursor:pointer;color:#0d6efd;font-weight:500}.dropdown-trigger:hover{text-decoration:underline}.local-context-menu{position:fixed;z-index:20;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 4px 12px #00000026;min-width:260px;max-height:300px;overflow-y:auto}.menu-section-title{background:#f8f9fa;padding:6px 12px;font-weight:700;font-size:11px;text-transform:uppercase;color:#6c757d}.menu-item{padding:4px 6px;font-size:13px;cursor:pointer;list-style:none}.menu-item:hover{background-color:#f1f3f5}td{padding:4px 8px;vertical-align:middle}.modifiers-container{display:flex;flex-wrap:wrap;gap:4px;align-items:center}.modifier-chip{background:#e9ecef;border-radius:12px;padding:1px 6px;font-size:8px;display:inline-flex;align-items:center;gap:4px;max-width:90px}.modifier-chip.more{cursor:help}.remove-mod-btn{border:none;background:transparent;cursor:pointer;font-weight:700;color:#dc3545}.modifier-select,.onset-select{padding:4px;border-radius:4px;border:1px solid #ced4da;font-size:11px}.active-modifiers-preview{display:flex;flex-wrap:wrap;gap:2px;align-items:center;min-height:22px}.active-modifiers-preview.disabled-section{opacity:.5;pointer-events:none;cursor:not-allowed}.active-modifiers-preview.disabled-section .modifier-chip{background-color:var(var(--bg-gray-light));color:var(--text-gray-muted)}.active-modifiers-preview.disabled-section .annotation-action{color:var(--text-gray-muted);cursor:not-allowed}.badge{padding:.125rem .375rem;border-radius:9999px;font-size:8px;font-weight:700;padding:1px 5px}.badge.badge-green{background:var(--green-bg);color:var(--green-text)}.badge.badge-red{background:var(--red-bg);color:var(--red-text)}.action-group{display:flex;gap:8px;align-items:center}.action-group button{background:none;border:none;cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;border-radius:4px}.action-group button:hover{background-color:#f0f0f0}.hpo-id-cell{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}button:disabled{opacity:.4;cursor:not-allowed;pointer-events:none}td.excluded-annotation,td.excluded-annotation a,td.excluded-annotation .dropdown-trigger{color:#dc2626;text-decoration:line-through}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: i1$1.NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "ngmodule", type: FormsModule }, { kind: "component", type: HpoAgeSelectorComponent, selector: "hpo-age-selector", inputs: ["selectedOnset", "size", "disabled"], outputs: ["onsetChanged"] }, { kind: "component", type: HpoModifierDialogComponent, selector: "hpo-modifier-dialog", inputs: ["data"], outputs: ["done"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoPolishRowComponent, decorators: [{
            type: Component,
            args: [{ selector: 'tr[hpo-polisher-row]', standalone: true, imports: [
                        CommonModule,
                        FormsModule,
                        HpoAgeSelectorComponent,
                        HpoModifierDialogComponent
                    ], template: "  <td class=\"hpo-id-cell\" [class.excluded-annotation]=\"annotation().excluded\">\n     <a \n      [href]=\"'https://hpo.jax.org/browse/term/' + annotation().termId\"\n      target=\"_blank\"\n      rel=\"noopener\"\n      class=\"link-text\">\n      {{ annotation().termId }}\n    </a>\n  </td>\n\n  <td class=\"label-cell\" [class.excluded-annotation]=\"annotation().excluded\">\n    <div class=\"dropdown-wrapper\">\n    <span\n      #hierarchyTrigger\n      (click)=\"openHierarchyMenu()\"\n      class=\"dropdown-trigger\">\n        {{ annotation().label }} <span class=\"caret\">\u25BC</span>\n    </span>\n\n    @if (showHierarchyMenu()) {\n  <div class=\"local-context-menu\" [style.top.px]=\"menuPosition().top\" [style.left.px]=\"menuPosition().left\" (mouseleave)=\"showHierarchyMenu.set(false)\">\n    @if (hierarchy()?.parents?.length) {\n        <div class=\"menu-section-title\">Parents</div>\n        <ul>\n        @for (p of hierarchy()?.parents; track p.hpoId) {\n            <li (click)=\"replaceTerm(p)\" class=\"menu-item\">{{ p.hpoLabel }} ({{ p.hpoId }})</li>\n        }\n        </ul>\n    }\n    @if (hierarchy()?.children?.length) {\n        <div class=\"menu-section-title\">Children</div>\n        <ul>\n        @for (c of hierarchy()?.children; track c.hpoId) {\n            <li (click)=\"replaceTerm(c)\" class=\"menu-item\">{{ c.hpoLabel }} ({{ c.hpoId }})</li>\n        }\n        </ul>\n    }\n    @if (!hierarchy()) {\n      <div class=\"menu-item-empty\">Loading\u2026</div>\n    } @else if (!hierarchy()?.parents?.length && !hierarchy()?.children?.length) {\n      <div class=\"menu-item-empty\">No related terms found</div>\n    }\n  </div>\n}\n    </div>\n</td>\n\n  <td>\n      <span class=\"badge\" [ngClass]=\"annotation().excluded ?  'badge-red' : 'badge-green'\">\n      {{ annotation().excluded ?  'EXC' : 'OBS' }}\n      </span>\n  </td>\n\n  <td class=\"onset-cell\">\n    <hpo-age-selector\n      size=\"small\"\n      [selectedOnset]=\"annotation().onsetString || null\"\n      [disabled]=\"annotation().excluded\"\n      (onsetChanged)=\"changeOnset($event)\"\n    />\n  </td>\n\n  <td class=\"modifier-cell\">\n    <div class=\"active-modifiers-preview\" \n    [class.disabled-section]=\"annotation().excluded\"\n    (click)=\"!annotation().excluded && toggleModifierModal()\">\n      @for (mod of annotation().modifiers?.slice(0,2) ?? []; track mod.hpoId) {\n        <span class=\"modifier-chip\"\n                [title]=\"mod.hpoLabel\">\n             {{ mod.hpoLabel.length > 10 ? mod.hpoLabel.slice(0, 10) + '\u2026' : mod.hpoLabel }}\n        </span>\n        }\n\n        @if ((annotation().modifiers?.length ?? 0) > 2) {\n        <span\n            class=\"modifier-chip more\"\n            [title]=\"remainingModifierLabels()\">\n            +{{ (annotation().modifiers?.length ?? 0) - 2 }}\n        </span>\n        }\n        <button\n            class=\"annotation-action\"\n            [disabled]=\"annotation().excluded\"\n            (click)=\"toggleModifierModal(); $event.stopPropagation()\">\n            {{ modifierButtonText() }}\n        </button>\n    </div>\n    @if (isModifierDialogOpen()) {\n        <hpo-modifier-dialog\n            [data]=\"{ availableModifiers: availableModifiers(), selectedModifiers: annotation().modifiers ?? [] }\"\n            (done)=\"onModifierDialogDone($event)\"\n        />\n    }\n  </td>\n\n  <td class=\"action-cell\">\n      <div class=\"action-group\">\n        <button\n            title=\"Toggle observed/excluded\"\n            (click)=\"toggleObserved()\">\n            <svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"currentColor\">\n                <path d=\"M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z\"/>\n            </svg>\n        </button>\n\n        <button\n            color=\"warn\"\n            title=\"Delete annotation\"\n            (click)=\"deleteRequested.emit()\">\n            \uD83D\uDDD1\n        </button>\n    </div>\n  </td>", styles: [":host{display:table-row;--border-color: #e5e7eb;--bg-gray-light: #f9fafb;--text-gray-dark: #374151;--text-gray-muted: #6b7280;--green-bg: #dcfce7;--green-text: #15803d;--red-bg: #fee2e2;--red-text: #b91c1c;--blue-primary: #2563eb;--blue-hover: #1d4ed8;--shadow: 0 4px 6px -1px rgba(0, 0, 0, .1), 0 2px 4px -1px rgba(0, 0, 0, .06)}.label-cell{position:relative}.dropdown-wrapper{position:relative;display:inline-block}.dropdown-trigger{cursor:pointer;color:#0d6efd;font-weight:500}.dropdown-trigger:hover{text-decoration:underline}.local-context-menu{position:fixed;z-index:20;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 4px 12px #00000026;min-width:260px;max-height:300px;overflow-y:auto}.menu-section-title{background:#f8f9fa;padding:6px 12px;font-weight:700;font-size:11px;text-transform:uppercase;color:#6c757d}.menu-item{padding:4px 6px;font-size:13px;cursor:pointer;list-style:none}.menu-item:hover{background-color:#f1f3f5}td{padding:4px 8px;vertical-align:middle}.modifiers-container{display:flex;flex-wrap:wrap;gap:4px;align-items:center}.modifier-chip{background:#e9ecef;border-radius:12px;padding:1px 6px;font-size:8px;display:inline-flex;align-items:center;gap:4px;max-width:90px}.modifier-chip.more{cursor:help}.remove-mod-btn{border:none;background:transparent;cursor:pointer;font-weight:700;color:#dc3545}.modifier-select,.onset-select{padding:4px;border-radius:4px;border:1px solid #ced4da;font-size:11px}.active-modifiers-preview{display:flex;flex-wrap:wrap;gap:2px;align-items:center;min-height:22px}.active-modifiers-preview.disabled-section{opacity:.5;pointer-events:none;cursor:not-allowed}.active-modifiers-preview.disabled-section .modifier-chip{background-color:var(var(--bg-gray-light));color:var(--text-gray-muted)}.active-modifiers-preview.disabled-section .annotation-action{color:var(--text-gray-muted);cursor:not-allowed}.badge{padding:.125rem .375rem;border-radius:9999px;font-size:8px;font-weight:700;padding:1px 5px}.badge.badge-green{background:var(--green-bg);color:var(--green-text)}.badge.badge-red{background:var(--red-bg);color:var(--red-text)}.action-group{display:flex;gap:8px;align-items:center}.action-group button{background:none;border:none;cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;border-radius:4px}.action-group button:hover{background-color:#f0f0f0}.hpo-id-cell{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}button:disabled{opacity:.4;cursor:not-allowed;pointer-events:none}td.excluded-annotation,td.excluded-annotation a,td.excluded-annotation .dropdown-trigger{color:#dc2626;text-decoration:line-through}\n"] }]
        }], propDecorators: { annotation: [{ type: i0.Input, args: [{ isSignal: true, alias: "annotation", required: true }] }, { type: i0.Output, args: ["annotationChange"] }], hierarchyProvider: [{ type: i0.Input, args: [{ isSignal: true, alias: "hierarchyProvider", required: true }] }], availableModifiers: [{ type: i0.Input, args: [{ isSignal: true, alias: "availableModifiers", required: false }] }], updated: [{ type: i0.Output, args: ["updated"] }], deleteRequested: [{ type: i0.Output, args: ["deleteRequested"] }], termClick: [{ type: i0.Output, args: ["termClick"] }], triggerEl: [{ type: i0.ViewChild, args: ['hierarchyTrigger', { isSignal: true }] }] } });

class ModifierSelectorComponent {
    availableModifiers = input.required(...(ngDevMode ? [{ debugName: "availableModifiers" }] : /* istanbul ignore next */ []));
    selectedModifiers = input.required(...(ngDevMode ? [{ debugName: "selectedModifiers" }] : /* istanbul ignore next */ []));
    selectionChanged = output();
    close = output();
    select(mod) { }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: ModifierSelectorComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: ModifierSelectorComponent, isStandalone: true, selector: "app-modifier-selector", inputs: { availableModifiers: { classPropertyName: "availableModifiers", publicName: "availableModifiers", isSignal: true, isRequired: true, transformFunction: null }, selectedModifiers: { classPropertyName: "selectedModifiers", publicName: "selectedModifiers", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { selectionChanged: "selectionChanged", close: "close" }, ngImport: i0, template: `
    <div class="modifier-menu">
       @for (mod of availableModifiers(); track mod.hpoId) {
         <button (click)="select(mod)">{{ mod.hpoLabel }}</button>
       }
       <button (click)="close.emit()">Done</button>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: ModifierSelectorComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'app-modifier-selector',
                    standalone: true,
                    template: `
    <div class="modifier-menu">
       @for (mod of availableModifiers(); track mod.hpoId) {
         <button (click)="select(mod)">{{ mod.hpoLabel }}</button>
       }
       <button (click)="close.emit()">Done</button>
    </div>
  `
                }]
        }], propDecorators: { availableModifiers: [{ type: i0.Input, args: [{ isSignal: true, alias: "availableModifiers", required: true }] }], selectedModifiers: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectedModifiers", required: true }] }], selectionChanged: [{ type: i0.Output, args: ["selectionChanged"] }], close: [{ type: i0.Output, args: ["close"] }] } });

class OntologyAutocompleteComponent {
    elRef;
    placeholder = input('Search ontology term...', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
    inputString = input('', ...(ngDevMode ? [{ debugName: "inputString" }] : /* istanbul ignore next */ []));
    autocompleteProvider = input.required(...(ngDevMode ? [{ debugName: "autocompleteProvider" }] : /* istanbul ignore next */ []));
    requireConfirmation = input.required(...(ngDevMode ? [{ debugName: "requireConfirmation" }] : /* istanbul ignore next */ []));
    confirmPosition = input('right', ...(ngDevMode ? [{ debugName: "confirmPosition" }] : /* istanbul ignore next */ []));
    popupMenuDirection = input('up', ...(ngDevMode ? [{ debugName: "popupMenuDirection" }] : /* istanbul ignore next */ []));
    selected = output();
    inputElement = viewChild('ontologyInput', ...(ngDevMode ? [{ debugName: "inputElement" }] : /* istanbul ignore next */ []));
    control = new FormControl('', { nonNullable: true });
    isOpen = signal(false, ...(ngDevMode ? [{ debugName: "isOpen" }] : /* istanbul ignore next */ []));
    activeHighlightIndex = signal(-1, ...(ngDevMode ? [{ debugName: "activeHighlightIndex" }] : /* istanbul ignore next */ []));
    activeSelection = signal(null, ...(ngDevMode ? [{ debugName: "activeSelection" }] : /* istanbul ignore next */ []));
    hasValidSelection = computed(() => this.activeSelection() !== null, ...(ngDevMode ? [{ debugName: "hasValidSelection" }] : /* istanbul ignore next */ []));
    constructor(elRef) {
        this.elRef = elRef;
        effect(() => {
            const val = this.inputString();
            const inputRef = this.inputElement();
            if (val && inputRef) {
                this.control.setValue(val, { emitEvent: true });
                setTimeout(() => {
                    inputRef.nativeElement.focus();
                    inputRef.nativeElement.select();
                }, 0);
            }
        });
        // Reset keyboard highlight whenever choices update
        effect(() => {
            this.options();
            this.activeHighlightIndex.set(-1);
        });
        // Automatically clear the input and reset state if the parent clears the inputString
        effect(() => {
            const text = this.inputString();
            if (!text) {
                this.clear(); // Calls your existing clear method inside the autocomplete component
            }
        });
    }
    isValid = toSignal(this.control.valueChanges.pipe(startWith(this.control.value), map(val => {
        const text = typeof val === 'string' ? val.trim() : '';
        // Valid if empty, or if the current text matches the active selection label
        return text === '' || text === this.activeSelection()?.label;
    })), { initialValue: true });
    // Computed error flag for your template
    hasError = computed(() => {
        const text = this.control.value.trim();
        // Show error if there's text typed in, it's touched/dirty, and it doesn't match a selected term
        return text.length > 0 && text !== this.activeSelection()?.label && this.control.touched;
    }, ...(ngDevMode ? [{ debugName: "hasError" }] : /* istanbul ignore next */ []));
    cache = new Map();
    options = toSignal(this.control.valueChanges.pipe(startWith(this.control.value), map(v => (typeof v === 'string' ? v.trim() : '')), debounceTime(400), distinctUntilChanged(), switchMap(query => {
        if (!query) {
            this.activeSelection.set(null);
            return of([]);
        }
        if (query === this.activeSelection()?.label)
            return of([]);
        if (this.activeSelection() !== null)
            this.activeSelection.set(null);
        if (query.length < 3)
            return of([]);
        const hit = this.cache.get(query);
        if (hit)
            return of(hit);
        return this.autocompleteProvider()(query).pipe(map(res => { this.cache.set(query, res); return res; }), catchError(() => of([])) // one failure must not kill the stream
        );
    })), { initialValue: [] });
    // Close the dropdown cleanly when clicking completely outside the host element
    onDocumentClick(event) {
        if (!this.elRef.nativeElement.contains(event.target)) {
            this.hideDropdown();
        }
    }
    truncatedSelectionLabel = computed(() => {
        const label = this.activeSelection()?.label ?? '';
        return label.length > 20 ? label.slice(0, 20) + '…' : label;
    }, ...(ngDevMode ? [{ debugName: "truncatedSelectionLabel" }] : /* istanbul ignore next */ []));
    showDropdown() {
        this.isOpen.set(true);
    }
    hideDropdown() {
        this.isOpen.set(false);
    }
    selectOption(option) {
        this.activeSelection.set(option);
        this.control.setValue(option.label, { emitEvent: true });
        this.control.markAsPristine();
        if (!this.requireConfirmation()) {
            this.selected.emit(option);
        }
        this.hideDropdown();
    }
    confirmSelection() {
        const current = this.activeSelection();
        if (current) {
            this.selected.emit(current);
            this.clear();
        }
    }
    onKeyDown(event) {
        if (!this.isOpen() || this.options().length === 0)
            return;
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                this.activeHighlightIndex.update(idx => (idx + 1) % this.options().length);
                break;
            case 'ArrowUp':
                event.preventDefault();
                this.activeHighlightIndex.update(idx => (idx - 1 + this.options().length) % this.options().length);
                break;
            case 'Enter':
                event.preventDefault();
                if (this.activeHighlightIndex() >= 0) {
                    this.selectOption(this.options()[this.activeHighlightIndex()]);
                }
                break;
            case 'Escape':
                this.hideDropdown();
                break;
        }
    }
    clear() {
        this.control.setValue('', { emitEvent: false });
        this.control.markAsUntouched();
        this.control.markAsPristine();
        this.control.setErrors(null);
        this.activeSelection.set(null);
        this.activeHighlightIndex.set(-1);
        this.hideDropdown();
        const inputRef = this.inputElement();
        if (inputRef) {
            inputRef.nativeElement.value = '';
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: OntologyAutocompleteComponent, deps: [{ token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: OntologyAutocompleteComponent, isStandalone: true, selector: "hpo-ontology-autocomplete", inputs: { placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, inputString: { classPropertyName: "inputString", publicName: "inputString", isSignal: true, isRequired: false, transformFunction: null }, autocompleteProvider: { classPropertyName: "autocompleteProvider", publicName: "autocompleteProvider", isSignal: true, isRequired: true, transformFunction: null }, requireConfirmation: { classPropertyName: "requireConfirmation", publicName: "requireConfirmation", isSignal: true, isRequired: true, transformFunction: null }, confirmPosition: { classPropertyName: "confirmPosition", publicName: "confirmPosition", isSignal: true, isRequired: false, transformFunction: null }, popupMenuDirection: { classPropertyName: "popupMenuDirection", publicName: "popupMenuDirection", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { selected: "selected" }, host: { listeners: { "document:click": "onDocumentClick($event)" } }, viewQueries: [{ propertyName: "inputElement", first: true, predicate: ["ontologyInput"], descendants: true, isSignal: true }], ngImport: i0, template: "<div class=\"autocomplete-wrapper\">\n  <!-- Dynamic container class based on confirmPosition input -->\n  <div class=\"autocomplete-injection-box\" [class.layout-right]=\"confirmPosition() === 'right'\">\n    \n    <div class=\"input-container-wrapper\">\n      <div class=\"input-container\">\n        <input type=\"text\"\n          #ontologyInput\n          [placeholder]=\"placeholder()\"\n          [formControl]=\"control\"\n          [class.error-border]=\"hasError()\"\n          [title]=\"hasError() ? 'Please select a term from the list' : ''\"\n          (focus)=\"showDropdown()\"\n          (input)=\"showDropdown()\"\n          (keydown)=\"onKeyDown($event)\"\n          spellcheck=\"false\"\n          autocomplete=\"off\"\n          autocorrect=\"off\"\n          autocapitalize=\"off\">\n\n        @if (control.value) {\n          <button type=\"button\" class=\"clear-btn\" aria-label=\"Clear input\" (click)=\"clear()\">\n            <span class=\"close-icon\">&times;</span>\n          </button>\n        }\n      </div>\n\n      <!-- Dropdown Menu -->\n      @if (isOpen() && control.value && options().length > 0) {\n        <ul class=\"dropdown-menu\" \n          [class.dropdown-down]=\"popupMenuDirection() === 'down'\" \n          role=\"listbox\">\n          @for (option of options(); track option.id + '|' + option.matchedText; let i = $index) {\n            <li \n              role=\"option\"\n              [class.active-highlight]=\"i === activeHighlightIndex()\"\n              [attr.aria-selected]=\"i === activeHighlightIndex()\"\n              (click)=\"selectOption(option)\"\n              (mouseenter)=\"activeHighlightIndex.set(i)\">\n              \n              <div class=\"option-container\">\n                <span class=\"option-matched-text\">{{ option.matchedText }}</span>\n                @if (option.matchedText !== option.label) {\n                  <small class=\"option-primary-label\">Primary: {{ option.label }}</small>\n                }\n                <small class=\"option-id\">{{ option.id }}</small>\n              </div>\n            </li>\n          }\n        </ul>\n      }\n    </div>\n\n    <!-- Confirm Action Section (Rendered inline when position is 'right', or stacked when 'bottom') -->\n    @if (requireConfirmation()) {\n      <div class=\"confirmation-actions\">\n        <button type=\"button\" \n          class=\"confirm-btn btn-workspace-add\" \n          [disabled]=\"!activeSelection()\"\n          (click)=\"confirmSelection()\">\n          <svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"currentColor\">\n            <path d=\"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z\"/>\n          </svg>\n          @if (activeSelection(); as current) {\n            Confirm \"{{ current.label }}\"\n          } @else {\n            Add Term\n          }\n        </button>\n      </div>\n    }\n  </div>\n</div>", styles: [".autocomplete-injection-box{display:flex;flex-direction:column;gap:8px;width:100%}.autocomplete-injection-box.layout-right{flex-direction:row;align-items:center;gap:10px}.autocomplete-injection-box.layout-right .input-container-wrapper{flex:1}.input-container-wrapper{position:relative;width:100%}.input-container input.error-border{border:2px solid #ef4444}.confirmation-actions{display:flex;align-items:center}.btn-workspace-add{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;white-space:nowrap;height:41px}.btn-workspace-add:disabled{opacity:.5;cursor:not-allowed}.autocomplete-wrapper{position:relative;width:100%;font-family:inherit}.input-container{position:relative;display:flex;align-items:center}.input-container input{width:100%;padding:10px 35px 10px 12px;color:#2a66e8;background-color:#fff;font-size:14px;border:1px solid var(--border-color, #ccc);border-radius:4px;outline:none;transition:border-color .2s ease}.input-container input.error-border{border:2px solid #e53935}.input-container input:focus{border-color:#06c;box-shadow:0 0 0 2px #06c3}.clear-btn{position:absolute;right:10px;background:none;border:none;cursor:pointer;font-size:18px;color:#888;padding:0}.clear-btn:hover{color:#333}.dropdown-menu{position:absolute;bottom:100%;left:0;width:100%;max-height:250px;overflow-y:auto;margin:0 0 4px;padding:0;background:#fff;border:1px solid #ccc;border-radius:4px;box-shadow:0 -4px 6px #0000001a;list-style:none;z-index:1000}.dropdown-menu.dropdown-down{bottom:auto;top:100%;margin:4px 0 0;box-shadow:0 4px 6px #0000001a}.dropdown-menu li{padding:8px 12px;cursor:pointer}.dropdown-menu li.active-highlight{background-color:#f0f7ff}.option-container{display:flex;flex-direction:column;gap:2px}.option-container .option-matched-text{font-size:14px;color:#333}.option-container .option-primary-label,.option-container .option-id{font-size:11px;color:#666}.error-message{display:block;font-size:12px;color:#dc3545;margin-top:4px}.confirmation-actions{margin-top:12px}.confirmation-actions .confirm-btn{padding:8px 16px;background-color:#06c;color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:500}.confirmation-actions .confirm-btn:hover{background-color:#0052a3}\n"], dependencies: [{ kind: "ngmodule", type: ReactiveFormsModule }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.FormControlDirective, selector: "[formControl]", inputs: ["formControl", "disabled", "ngModel"], outputs: ["ngModelChange"], exportAs: ["ngForm"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: OntologyAutocompleteComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-ontology-autocomplete', standalone: true, imports: [ReactiveFormsModule] // Complete removal of all Material dependencies
                    , template: "<div class=\"autocomplete-wrapper\">\n  <!-- Dynamic container class based on confirmPosition input -->\n  <div class=\"autocomplete-injection-box\" [class.layout-right]=\"confirmPosition() === 'right'\">\n    \n    <div class=\"input-container-wrapper\">\n      <div class=\"input-container\">\n        <input type=\"text\"\n          #ontologyInput\n          [placeholder]=\"placeholder()\"\n          [formControl]=\"control\"\n          [class.error-border]=\"hasError()\"\n          [title]=\"hasError() ? 'Please select a term from the list' : ''\"\n          (focus)=\"showDropdown()\"\n          (input)=\"showDropdown()\"\n          (keydown)=\"onKeyDown($event)\"\n          spellcheck=\"false\"\n          autocomplete=\"off\"\n          autocorrect=\"off\"\n          autocapitalize=\"off\">\n\n        @if (control.value) {\n          <button type=\"button\" class=\"clear-btn\" aria-label=\"Clear input\" (click)=\"clear()\">\n            <span class=\"close-icon\">&times;</span>\n          </button>\n        }\n      </div>\n\n      <!-- Dropdown Menu -->\n      @if (isOpen() && control.value && options().length > 0) {\n        <ul class=\"dropdown-menu\" \n          [class.dropdown-down]=\"popupMenuDirection() === 'down'\" \n          role=\"listbox\">\n          @for (option of options(); track option.id + '|' + option.matchedText; let i = $index) {\n            <li \n              role=\"option\"\n              [class.active-highlight]=\"i === activeHighlightIndex()\"\n              [attr.aria-selected]=\"i === activeHighlightIndex()\"\n              (click)=\"selectOption(option)\"\n              (mouseenter)=\"activeHighlightIndex.set(i)\">\n              \n              <div class=\"option-container\">\n                <span class=\"option-matched-text\">{{ option.matchedText }}</span>\n                @if (option.matchedText !== option.label) {\n                  <small class=\"option-primary-label\">Primary: {{ option.label }}</small>\n                }\n                <small class=\"option-id\">{{ option.id }}</small>\n              </div>\n            </li>\n          }\n        </ul>\n      }\n    </div>\n\n    <!-- Confirm Action Section (Rendered inline when position is 'right', or stacked when 'bottom') -->\n    @if (requireConfirmation()) {\n      <div class=\"confirmation-actions\">\n        <button type=\"button\" \n          class=\"confirm-btn btn-workspace-add\" \n          [disabled]=\"!activeSelection()\"\n          (click)=\"confirmSelection()\">\n          <svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"currentColor\">\n            <path d=\"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z\"/>\n          </svg>\n          @if (activeSelection(); as current) {\n            Confirm \"{{ current.label }}\"\n          } @else {\n            Add Term\n          }\n        </button>\n      </div>\n    }\n  </div>\n</div>", styles: [".autocomplete-injection-box{display:flex;flex-direction:column;gap:8px;width:100%}.autocomplete-injection-box.layout-right{flex-direction:row;align-items:center;gap:10px}.autocomplete-injection-box.layout-right .input-container-wrapper{flex:1}.input-container-wrapper{position:relative;width:100%}.input-container input.error-border{border:2px solid #ef4444}.confirmation-actions{display:flex;align-items:center}.btn-workspace-add{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;white-space:nowrap;height:41px}.btn-workspace-add:disabled{opacity:.5;cursor:not-allowed}.autocomplete-wrapper{position:relative;width:100%;font-family:inherit}.input-container{position:relative;display:flex;align-items:center}.input-container input{width:100%;padding:10px 35px 10px 12px;color:#2a66e8;background-color:#fff;font-size:14px;border:1px solid var(--border-color, #ccc);border-radius:4px;outline:none;transition:border-color .2s ease}.input-container input.error-border{border:2px solid #e53935}.input-container input:focus{border-color:#06c;box-shadow:0 0 0 2px #06c3}.clear-btn{position:absolute;right:10px;background:none;border:none;cursor:pointer;font-size:18px;color:#888;padding:0}.clear-btn:hover{color:#333}.dropdown-menu{position:absolute;bottom:100%;left:0;width:100%;max-height:250px;overflow-y:auto;margin:0 0 4px;padding:0;background:#fff;border:1px solid #ccc;border-radius:4px;box-shadow:0 -4px 6px #0000001a;list-style:none;z-index:1000}.dropdown-menu.dropdown-down{bottom:auto;top:100%;margin:4px 0 0;box-shadow:0 4px 6px #0000001a}.dropdown-menu li{padding:8px 12px;cursor:pointer}.dropdown-menu li.active-highlight{background-color:#f0f7ff}.option-container{display:flex;flex-direction:column;gap:2px}.option-container .option-matched-text{font-size:14px;color:#333}.option-container .option-primary-label,.option-container .option-id{font-size:11px;color:#666}.error-message{display:block;font-size:12px;color:#dc3545;margin-top:4px}.confirmation-actions{margin-top:12px}.confirmation-actions .confirm-btn{padding:8px 16px;background-color:#06c;color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:500}.confirmation-actions .confirm-btn:hover{background-color:#0052a3}\n"] }]
        }], ctorParameters: () => [{ type: i0.ElementRef }], propDecorators: { placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], inputString: [{ type: i0.Input, args: [{ isSignal: true, alias: "inputString", required: false }] }], autocompleteProvider: [{ type: i0.Input, args: [{ isSignal: true, alias: "autocompleteProvider", required: true }] }], requireConfirmation: [{ type: i0.Input, args: [{ isSignal: true, alias: "requireConfirmation", required: true }] }], confirmPosition: [{ type: i0.Input, args: [{ isSignal: true, alias: "confirmPosition", required: false }] }], popupMenuDirection: [{ type: i0.Input, args: [{ isSignal: true, alias: "popupMenuDirection", required: false }] }], selected: [{ type: i0.Output, args: ["selected"] }], inputElement: [{ type: i0.ViewChild, args: ['ontologyInput', { isSignal: true }] }], onDocumentClick: [{
                type: HostListener,
                args: ['document:click', ['$event']]
            }] } });

function ui_from_fenominal(hit, id) {
    const ui_hit = {
        id: id,
        termId: hit.termId,
        label: hit.label,
        span: hit.span,
        severity: undefined,
        onset: undefined,
        excluded: hit.excluded,
        modifiers: []
    };
    return ui_hit;
}

/** Gestational age at term birth, in days (40 weeks, LMP convention). */
const TERM_GESTATION_DAYS = 280;
const gestWeeksToRelativeDays = (weeks) => weeks * 7 - TERM_GESTATION_DAYS;
/**
 * Representative "days relative to birth" for each categorical HPO onset term
 * (descendants of HP:0003674). Birth = 0, negative = prenatal, positive = postnatal.
 * Values are midpoints/typical points within each term's defined range — approximate
 * by construction, since a category is being collapsed to a single sortable point.
 */
const CATEGORICAL_ONSET_DAYS = {
    // Prenatal
    'hp:0030674': gestWeeksToRelativeDays(20), 'antenatal onset': gestWeeksToRelativeDays(20),
    'hp:0011460': gestWeeksToRelativeDays(4), 'embryonal onset': gestWeeksToRelativeDays(4),
    'hp:0011461': gestWeeksToRelativeDays(24), 'fetal onset': gestWeeksToRelativeDays(24),
    'hp:0034198': gestWeeksToRelativeDays(21), 'second trimester onset': gestWeeksToRelativeDays(21),
    'hp:0034199': gestWeeksToRelativeDays(34), 'third trimester onset': gestWeeksToRelativeDays(34),
    // Postnatal
    'hp:0003577': 0, 'congenital onset': 0,
    'hp:0003623': 14, 'neonatal onset': 14,
    'hp:0003593': 180, 'infantile onset': 180,
    'hp:0011463': 365 * 3, 'childhood onset': 365 * 3,
    'hp:0003621': 365 * 10, 'juvenile onset': 365 * 10,
    'hp:0003581': 365 * 25, 'adult onset': 365 * 25,
    'hp:0011462': 365 * 22, 'young adult onset': 365 * 22,
    'hp:0025708': 365 * 17.5, 'early young adult onset': 365 * 17.5,
    'hp:0025709': 365 * 22, 'intermediate young adult onset': 365 * 22,
    'hp:0025710': 365 * 32, 'late young adult onset': 365 * 32,
    'hp:0003596': 365 * 50, 'middle age onset': 365 * 50,
    'hp:0003584': 365 * 70, 'late onset': 365 * 70,
};
/** Parses ISO 8601 durations like "P32Y1M", "P2D" — always postnatal, always ≥ 0. */
function parseIsoDurationDays(raw) {
    const m = /^P(?:(\d+(?:\.\d+)?)Y)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+(?:\.\d+)?)W)?(?:(\d+(?:\.\d+)?)D)?$/i.exec(raw);
    if (!m || raw.toUpperCase() === 'P')
        return null;
    const [, y, mo, w, d] = m;
    if (!y && !mo && !w && !d)
        return null;
    const years = parseFloat(y ?? '0');
    const months = parseFloat(mo ?? '0');
    const weeks = parseFloat(w ?? '0');
    const days = parseFloat(d ?? '0');
    return years * 365.25 + months * 30.44 + weeks * 7 + days;
}
/** Parses gestational age strings like "G23w1d", "G23w" — always prenatal (negative). */
function parseGestationalAgeDays(raw) {
    const m = /^G(\d+)W(?:(\d+)D)?$/i.exec(raw);
    if (!m)
        return null;
    const weeks = parseInt(m[1], 10);
    const days = m[2] ? parseInt(m[2], 10) : 0;
    return (weeks * 7 + days) - TERM_GESTATION_DAYS;
}
/** Resolves any of the three onset vocabularies to "days relative to birth", or null if unrecognized. */
function parseOnsetToDays(onset) {
    if (onset == null)
        return null;
    const raw = onset.trim();
    if (isEmptyOnsetToken(raw))
        return null;
    const categorical = CATEGORICAL_ONSET_DAYS[raw.toLowerCase()];
    if (categorical !== undefined)
        return categorical;
    const gestational = parseGestationalAgeDays(raw);
    if (gestational !== null)
        return gestational;
    return parseIsoDurationDays(raw);
}
function isEmptyOnsetToken(raw) {
    if (!raw)
        return true;
    return raw === "na";
}
class OnsetSortService {
    /** True if the onset string is any recognized form (categorical, ISO duration, or gestational age). */
    isKnown(onset) {
        return parseOnsetToDays(onset) !== null;
    }
    /** Earliest onset first, then alphabetical by label. Unrecognized onset sorts last. */
    compare = (a, b) => {
        const daysA = parseOnsetToDays(a.onsetString) ?? Number.POSITIVE_INFINITY;
        const daysB = parseOnsetToDays(b.onsetString) ?? Number.POSITIVE_INFINITY;
        if (daysA !== daysB)
            return daysA - daysB;
        const labelA = (a.label ?? a.termId).toLowerCase();
        const labelB = (b.label ?? b.termId).toLowerCase();
        return labelA.localeCompare(labelB);
    };
    sorted(annotations) {
        return [...annotations].sort(this.compare);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: OnsetSortService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: OnsetSortService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: OnsetSortService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

function tokenize(text) {
    const tokens = [];
    const re = /[\p{L}\p{N}]+|[^\s\p{L}\p{N}]+|\s+/gu;
    let match;
    while ((match = re.exec(text)) !== null) {
        const raw = match[0];
        const isWhitespace = /^\s+$/u.test(raw);
        const isPunctuation = !isWhitespace && /^[^\p{L}\p{N}]+$/u.test(raw);
        tokens.push({
            text: raw,
            startOffset: match.index,
            endOffset: match.index + raw.length,
            isWhitespace,
            isPunctuation,
        });
    }
    return tokens;
}
class SentenceAnnotationDialogComponent {
    segment = input.required(...(ngDevMode ? [{ debugName: "segment" }] : /* istanbul ignore next */ []));
    autocompleteProvider = input.required(...(ngDevMode ? [{ debugName: "autocompleteProvider" }] : /* istanbul ignore next */ []));
    close = output();
    tokens = signal([], ...(ngDevMode ? [{ debugName: "tokens" }] : /* istanbul ignore next */ []));
    selectedIndices = signal(new Set(), ...(ngDevMode ? [{ debugName: "selectedIndices" }] : /* istanbul ignore next */ []));
    chosenTerm = signal(null, ...(ngDevMode ? [{ debugName: "chosenTerm" }] : /* istanbul ignore next */ []));
    isDragging = signal(false, ...(ngDevMode ? [{ debugName: "isDragging" }] : /* istanbul ignore next */ []));
    dragStartIndex = signal(null, ...(ngDevMode ? [{ debugName: "dragStartIndex" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(() => {
            this.tokens.set(tokenize(this.segment().text));
        });
    }
    selectedText = computed(() => {
        const idxs = [...this.selectedIndices()].sort((a, b) => a - b);
        if (idxs.length === 0)
            return '';
        const toks = this.tokens();
        return toks
            .slice(idxs[0], idxs[idxs.length - 1] + 1)
            .map((t) => t.text)
            .join('');
    }, ...(ngDevMode ? [{ debugName: "selectedText" }] : /* istanbul ignore next */ []));
    handleAutocompleteSelection(match) {
        this.chosenTerm.set(match);
        this.confirm();
    }
    textSegment(text, start, end) {
        return { kind: 'text', text, span: { start, end } };
    }
    hitSegment(text, match, start, end) {
        const hit = {
            termId: match.id,
            label: match.label,
            span: { start, end },
            excluded: false,
        };
        return { kind: 'hit', text, hit };
    }
    confirm() {
        // Use the signal inputs
        const seg = this.segment();
        const idxs = [...this.selectedIndices()].sort((a, b) => a - b);
        const toks = this.tokens();
        const segStart = seg.span.start;
        const match = this.chosenTerm();
        const result = [];
        const firstTok = toks[idxs[0]];
        const lastTok = toks[idxs[idxs.length - 1]];
        if (firstTok.startOffset > 0) {
            result.push(this.textSegment(seg.text.slice(0, firstTok.startOffset), segStart, segStart + firstTok.startOffset));
        }
        result.push(this.hitSegment(seg.text.slice(firstTok.startOffset, lastTok.endOffset), match, segStart + firstTok.startOffset, segStart + lastTok.endOffset));
        if (lastTok.endOffset < seg.text.length) {
            result.push(this.textSegment(seg.text.slice(lastTok.endOffset), segStart + lastTok.endOffset, seg.span.end));
        }
        this.close.emit(result);
    }
    cancel() {
        this.close.emit(null);
    }
    onWordMouseDown(index, event) {
        const tok = this.tokens()[index];
        if (tok.isWhitespace || tok.isPunctuation)
            return;
        event.preventDefault(); // avoid native text selection while dragging
        this.isDragging.set(true);
        this.dragStartIndex.set(index);
        this.selectedIndices.set(new Set([index]));
        this.chosenTerm.set(null);
    }
    onWordMouseEnter(index) {
        if (!this.isDragging())
            return;
        const start = this.dragStartIndex();
        if (start === null)
            return;
        const [lo, hi] = start <= index ? [start, index] : [index, start];
        const toks = this.tokens();
        // Collect all non-whitespace tokens in the dragged range.
        let indices = [];
        for (let i = lo; i <= hi; i++) {
            if (!toks[i].isWhitespace)
                indices.push(i);
        }
        // Trim leading/trailing punctuation so a mark never begins or ends
        // on a punctuation token, even if the drag physically covers one.
        let s = 0;
        let e = indices.length - 1;
        while (s <= e && toks[indices[s]].isPunctuation)
            s++;
        while (e >= s && toks[indices[e]].isPunctuation)
            e--;
        indices = indices.slice(s, e + 1);
        this.selectedIndices.set(new Set(indices));
    }
    onMouseUp() {
        this.isDragging.set(false);
        this.dragStartIndex.set(null);
    }
    clearSelection() {
        this.selectedIndices.set(new Set());
        this.chosenTerm.set(null);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: SentenceAnnotationDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: SentenceAnnotationDialogComponent, isStandalone: true, selector: "app-sentence-annotation-dialog", inputs: { segment: { classPropertyName: "segment", publicName: "segment", isSignal: true, isRequired: true, transformFunction: null }, autocompleteProvider: { classPropertyName: "autocompleteProvider", publicName: "autocompleteProvider", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { close: "close" }, host: { listeners: { "document:mouseup": "onMouseUp()" } }, ngImport: i0, template: "<div class=\"manual-annotation-dialog\">\n  <div class=\"dialog-header\">\n    <h2>Manual HPO Annotation</h2>\n  </div>\n\n  <div class=\"dialog-body\">\n    <p class=\"dialog-hint\">Mark words to select the span that matches an HPO term.</p>\n\n    <div class=\"word-picker\" [class.is-dragging]=\"isDragging()\" (mouseleave)=\"onMouseUp()\">\n      @for (tok of tokens(); track $index) {\n        @if (tok.isWhitespace) {\n          <span class=\"word-space\">{{ tok.text }}</span>\n        } @else if (tok.isPunctuation) {\n          <span\n            class=\"word-token punctuation-token\"\n            [class.selected]=\"selectedIndices().has($index)\"\n            (mouseenter)=\"onWordMouseEnter($index)\"\n            >{{ tok.text }}</span\n          >\n        } @else {\n          <span\n            class=\"word-token\"\n            [class.selected]=\"selectedIndices().has($index)\"\n            (mousedown)=\"onWordMouseDown($index, $event)\"\n            (mouseenter)=\"onWordMouseEnter($index)\"\n          >\n            {{ tok.text }}</span\n          >\n        }\n      }\n    </div>\n<div class=\"selection-section\" [class.has-selection]=\"selectedText()\">\n    @if (selectedText() && !isDragging()) {\n      <p class=\"selected-preview\">\n        Selected: <strong>{{ selectedText() }}</strong>\n      </p>\n    } @else {\n        <p class=\"selected-preview placeholder-text\">\n          <em>Highlight text above to search for matching HPO terms...</em>\n        </p>\n      }\n       <hpo-ontology-autocomplete\n        [inputString]=\"selectedText()\"\n        [autocompleteProvider]=\"autocompleteProvider()\"\n        [requireConfirmation]=\"true\"\n        (selected)=\"handleAutocompleteSelection($event)\"\n      >\n      </hpo-ontology-autocomplete>\n  </div>\n\n  <div class=\"dialog-footer\">\n    @if (selectedIndices().size > 0) {\n      <button class=\"btn-outline-cancel\" (click)=\"clearSelection()\">Clear selection</button>\n    }\n    <button class=\"btn-outline-cancel\" (click)=\"cancel()\">Cancel</button>\n  </div>\n</div>\n", styles: [":host{display:flex;flex-direction:column;height:100%;width:100%}.manual-annotation-dialog{display:flex;flex-direction:column;height:100%;width:100%;background:#fff;box-sizing:border-box}.dialog-header{padding:16px 24px;border-bottom:1px solid #e2e8f0;display:flex;flex-shrink:0}.dialog-header h2{margin:0;font-size:1.25rem;font-weight:600}.dialog-body{padding:24px;flex:1 1 auto;overflow-y:auto;min-height:0}.dialog-footer{padding:16px 24px;border-top:1px solid #e2e8f0;display:flex;justify-content:flex-end;gap:8px;flex-shrink:0}.dialog-hint{margin:0 0 12px;font-size:.85rem;color:#64748b}.word-picker{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 0;padding:12px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;line-height:1.6;-webkit-user-select:none;user-select:none}.word-picker.is-dragging{cursor:crosshair}.word-space{white-space:pre}.word-token{cursor:pointer;padding:1px 4px;border-radius:4px;transition:background-color .1s ease,color .1s ease}.word-token:hover{background:#e2e8f0}.word-token.selected{background-color:#bae6fd;color:#0369a1;font-weight:500}.selected-preview{margin:16px 0 8px;font-size:.85rem;color:#475569}.selected-preview strong{color:#0f172a}mat-dialog-content{max-height:60vh;overflow-y:auto}hpo-ontology-autocomplete{display:block;margin-top:8px}\n"], dependencies: [{ kind: "component", type: OntologyAutocompleteComponent, selector: "hpo-ontology-autocomplete", inputs: ["placeholder", "inputString", "autocompleteProvider", "requireConfirmation", "confirmPosition", "popupMenuDirection"], outputs: ["selected"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: SentenceAnnotationDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-sentence-annotation-dialog', standalone: true, imports: [OntologyAutocompleteComponent], template: "<div class=\"manual-annotation-dialog\">\n  <div class=\"dialog-header\">\n    <h2>Manual HPO Annotation</h2>\n  </div>\n\n  <div class=\"dialog-body\">\n    <p class=\"dialog-hint\">Mark words to select the span that matches an HPO term.</p>\n\n    <div class=\"word-picker\" [class.is-dragging]=\"isDragging()\" (mouseleave)=\"onMouseUp()\">\n      @for (tok of tokens(); track $index) {\n        @if (tok.isWhitespace) {\n          <span class=\"word-space\">{{ tok.text }}</span>\n        } @else if (tok.isPunctuation) {\n          <span\n            class=\"word-token punctuation-token\"\n            [class.selected]=\"selectedIndices().has($index)\"\n            (mouseenter)=\"onWordMouseEnter($index)\"\n            >{{ tok.text }}</span\n          >\n        } @else {\n          <span\n            class=\"word-token\"\n            [class.selected]=\"selectedIndices().has($index)\"\n            (mousedown)=\"onWordMouseDown($index, $event)\"\n            (mouseenter)=\"onWordMouseEnter($index)\"\n          >\n            {{ tok.text }}</span\n          >\n        }\n      }\n    </div>\n<div class=\"selection-section\" [class.has-selection]=\"selectedText()\">\n    @if (selectedText() && !isDragging()) {\n      <p class=\"selected-preview\">\n        Selected: <strong>{{ selectedText() }}</strong>\n      </p>\n    } @else {\n        <p class=\"selected-preview placeholder-text\">\n          <em>Highlight text above to search for matching HPO terms...</em>\n        </p>\n      }\n       <hpo-ontology-autocomplete\n        [inputString]=\"selectedText()\"\n        [autocompleteProvider]=\"autocompleteProvider()\"\n        [requireConfirmation]=\"true\"\n        (selected)=\"handleAutocompleteSelection($event)\"\n      >\n      </hpo-ontology-autocomplete>\n  </div>\n\n  <div class=\"dialog-footer\">\n    @if (selectedIndices().size > 0) {\n      <button class=\"btn-outline-cancel\" (click)=\"clearSelection()\">Clear selection</button>\n    }\n    <button class=\"btn-outline-cancel\" (click)=\"cancel()\">Cancel</button>\n  </div>\n</div>\n", styles: [":host{display:flex;flex-direction:column;height:100%;width:100%}.manual-annotation-dialog{display:flex;flex-direction:column;height:100%;width:100%;background:#fff;box-sizing:border-box}.dialog-header{padding:16px 24px;border-bottom:1px solid #e2e8f0;display:flex;flex-shrink:0}.dialog-header h2{margin:0;font-size:1.25rem;font-weight:600}.dialog-body{padding:24px;flex:1 1 auto;overflow-y:auto;min-height:0}.dialog-footer{padding:16px 24px;border-top:1px solid #e2e8f0;display:flex;justify-content:flex-end;gap:8px;flex-shrink:0}.dialog-hint{margin:0 0 12px;font-size:.85rem;color:#64748b}.word-picker{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 0;padding:12px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;line-height:1.6;-webkit-user-select:none;user-select:none}.word-picker.is-dragging{cursor:crosshair}.word-space{white-space:pre}.word-token{cursor:pointer;padding:1px 4px;border-radius:4px;transition:background-color .1s ease,color .1s ease}.word-token:hover{background:#e2e8f0}.word-token.selected{background-color:#bae6fd;color:#0369a1;font-weight:500}.selected-preview{margin:16px 0 8px;font-size:.85rem;color:#475569}.selected-preview strong{color:#0f172a}mat-dialog-content{max-height:60vh;overflow-y:auto}hpo-ontology-autocomplete{display:block;margin-top:8px}\n"] }]
        }], ctorParameters: () => [], propDecorators: { segment: [{ type: i0.Input, args: [{ isSignal: true, alias: "segment", required: true }] }], autocompleteProvider: [{ type: i0.Input, args: [{ isSignal: true, alias: "autocompleteProvider", required: true }] }], close: [{ type: i0.Output, args: ["close"] }], onMouseUp: [{
                type: HostListener,
                args: ['document:mouseup']
            }] } });

class TextMiningContainerComponent {
    dialogRef;
    notificationService = inject(NotificationService);
    selectedSentence = signal(null, ...(ngDevMode ? [{ debugName: "selectedSentence" }] : /* istanbul ignore next */ []));
    selectedSegment = signal(null, ...(ngDevMode ? [{ debugName: "selectedSegment" }] : /* istanbul ignore next */ []));
    selectedIndex = signal(null, ...(ngDevMode ? [{ debugName: "selectedIndex" }] : /* istanbul ignore next */ []));
    sentences = input([], ...(ngDevMode ? [{ debugName: "sentences" }] : /* istanbul ignore next */ []));
    deleteHitRequested = output();
    autocompleteProvider = input.required(...(ngDevMode ? [{ debugName: "autocompleteProvider" }] : /* istanbul ignore next */ []));
    segmentsReplaced = output();
    /* Show sentences above this index in collapsed mode to save space */
    collapsedUntilIndex = signal(null, ...(ngDevMode ? [{ debugName: "collapsedUntilIndex" }] : /* istanbul ignore next */ []));
    collapseUpTo(sentenceStart) {
        this.collapsedUntilIndex.set(sentenceStart);
    }
    /** Resets layout back to the full text mapping */
    resetCollapse() {
        this.collapsedUntilIndex.set(null);
    }
    isSentenceCollapsed(sentenceStart) {
        const cutoff = this.collapsedUntilIndex();
        if (cutoff === null)
            return false;
        return sentenceStart <= cutoff;
    }
    deleteHit(sentence, hit) {
        this.deleteHitRequested.emit({
            sentenceStart: sentence.start,
            hit,
        });
    }
    openManualAnnotationDialog(sentence, segmentIndex) {
        const segment = sentence.segments[segmentIndex];
        if (segment.kind !== 'text')
            return;
        this.selectedSentence.set(sentence);
        this.selectedIndex.set(segmentIndex);
        this.selectedSegment.set(segment);
        this.dialogRef.nativeElement.showModal();
    }
    handleDialogResult(result) {
        this.dialogRef.nativeElement.close();
        const sentence = this.selectedSentence();
        const idx = this.selectedIndex();
        this.selectedSentence.set(null);
        this.selectedIndex.set(null);
        if (!result) {
            return;
        }
        if (!sentence || idx === null) {
            this.notificationService.showError("Could not retrieve sentence context for annotation.");
            return;
        }
        this.segmentsReplaced.emit({
            sentence,
            segmentIndex: idx,
            newSegments: result,
        });
    }
    punctuationOnlyPattern = /^[\p{P}\p{S}\s]+$/u;
    isPunctuationOnly(text) {
        return this.punctuationOnlyPattern.test(text);
    }
    getTooltipText(hit) {
        const status = hit.excluded ? ' (excluded)' : '';
        return `${hit.label}${status}\nID: ${hit.termId}`;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: TextMiningContainerComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: TextMiningContainerComponent, isStandalone: true, selector: "hpo-text-mining-container", inputs: { sentences: { classPropertyName: "sentences", publicName: "sentences", isSignal: true, isRequired: false, transformFunction: null }, autocompleteProvider: { classPropertyName: "autocompleteProvider", publicName: "autocompleteProvider", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { deleteHitRequested: "deleteHitRequested", segmentsReplaced: "segmentsReplaced" }, viewQueries: [{ propertyName: "dialogRef", first: true, predicate: ["annotationDialog"], descendants: true }], ngImport: i0, template: "<div class=\"text-mining-workspace\">\n  \n  @for (sentence of sentences(); track sentence.start) {\n    <span class=\"sentence-row\" [class.is-collapsed-view]=\"isSentenceCollapsed(sentence.start)\">\n      \n      @if (isSentenceCollapsed(sentence.start)) {\n        <span class=\"compact-token-line\">\n          @for (segment of sentence.segments; track $index) {\n            @if (segment.kind === 'hit') {\n              <span \n              class=\"annotation-badge compact-token\" \n              [class.is-excluded]=\"segment.hit?.excluded\" \n              [attr.title]=\"getTooltipText(segment.hit)\">\n                <span class=\"annotated-text\">{{ segment.text }}</span>\n              </span>\n            }\n          }\n        </span>\n      } @else {\n        <span class=\"sentence-line\">\n          @for (segment of sentence.segments; track $index) {\n            @if (segment.kind === 'text') {\n              <span class=\"plain-text\">{{ segment.text }}</span>\n              @if (!isPunctuationOnly(segment.text)) {\n                <button\n                  class=\"manual-annotate-btn\"\n                  (click)=\"openManualAnnotationDialog(sentence, $index)\"\n                  title=\"Manually add HPO term\"\n                  aria-label=\"Manually add HPO term\">\n                  <svg viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"currentColor\">\n                    <path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z\"/>\n                  </svg>\n                </button>\n              }\n            } @else if (segment.kind === 'hit') {\n              <span \n                class=\"annotation-badge\"\n                [class.is-excluded]=\"segment.hit?.excluded\"\n                [attr.data-term-id]=\"segment.hit.termId\"\n                [attr.title]=\"getTooltipText(segment.hit)\">\n                <span class=\"annotated-text\">{{ segment.text }}</span>\n                  <span class=\"badge-overlay-controls\">\n                  <button class=\"collapse-above-btn\" (click)=\"collapseUpTo(sentence.start); $event.stopPropagation()\" title=\"Collapse all text above this line\">\n                    Collapse Above\n                  </button>\n                </span>\n                <button\n                  class=\"delete-hit-icon\"\n                  (click)=\"deleteHit(sentence, segment.hit); $event.stopPropagation()\"\n                  title=\"Delete annotation\">x</button>\n              </span>\n            }\n          }\n        </span>\n      }\n\n    </span>\n  }\n\n  @if (collapsedUntilIndex() !== null) {\n    <button class=\"reset-view-btn\" (click)=\"resetCollapse()\">Show Full Document</button>\n  }\n\n  <dialog #annotationDialog class=\"hpo-annotation-dialog\">\n    @if (selectedSentence(); as sentence) {\n    @let segment = sentence.segments[selectedIndex()!];\n    \n    @if (segment.kind === 'text') {\n      <app-sentence-annotation-dialog\n        [segment]=\"segment\"\n        [autocompleteProvider]=\"autocompleteProvider()\"\n        (close)=\"handleDialogResult($event)\">\n      </app-sentence-annotation-dialog>\n    }\n  }\n  </dialog>\n</div>", styles: [":host{display:flex;flex-direction:column;height:100%;width:100%;overflow:hidden}.text-mining-workspace{line-height:1.35;font-family:system-ui,-apple-system,sans-serif;color:#1e293b;padding:12px;background:#fff}.sentence-row{display:inline;transition:opacity .2s ease}.sentence-row.is-collapsed-view{opacity:.6;border-left:2px solid #e2e8f0;padding-left:8px}.sentence-row+.sentence-row:before{content:\" \"}.compact-token-line{display:inline-flex;flex-wrap:wrap;gap:4px}.compact-token-line .compact-token{font-size:.75rem;padding:1px 4px;background-color:#f1f5f9;color:#475569;border-bottom:none;cursor:default}.badge-overlay-controls{display:none;position:absolute;top:-22px;left:50%;transform:translate(-50%);background:#0f172a;color:#fff;padding:2px 4px;border-radius:4px;align-items:center;gap:4px;z-index:50;white-space:nowrap;box-shadow:0 2px 8px -1px #00000040}.badge-overlay-controls:before{content:\"\";position:absolute;bottom:-8px;left:0;width:100%;height:8px;background:transparent}.annotation-badge-pill{position:relative;display:inline-flex;align-items:center;justify-content:center;font-weight:500;padding:2px 22px 2px 8px;border-radius:12px;margin:0 4px;line-height:1.2;background-color:#e0f2fe;color:#0369a1}.annotation-badge-pill .annotated-text{padding-right:18px}.annotation-badge-pill.is-excluded{background-color:#fee2e2;color:#b91c1c}.annotation-badge-pill .delete-hit-icon{position:absolute;right:4px;width:14px;height:14px;display:flex;align-items:center;justify-content:center;background:transparent;border:1px solid #b91c1c;color:#b91c1c;border-radius:50%;font-size:9px;font-weight:900;cursor:pointer;padding:0;margin:0;transition:all .2s ease}.annotation-badge-pill .delete-hit-icon:hover{background:#b91c1c;color:#fff}.annotation-badge-pill .delete-hit-icon:focus-visible{outline:2px solid currentColor;outline-offset:1px;opacity:1}.annotation-badge-pill .badge-overlay-controls{display:none}.reset-view-btn{display:block;margin-top:16px;background:#fff;border:1px solid #cbd5e1;color:#64748b;font-size:.75rem;font-weight:500;padding:4px 12px;border-radius:6px;cursor:pointer;transition:all .1s ease}.reset-view-btn:hover{background:#f8fafc;color:#334155;border-color:#94a3b8}.sentence-line{margin:0;display:inline}.plain-text{color:#334155;white-space:normal}.annotation-badge{position:relative;display:inline;background-color:#e0f2fe;color:#0369a1;padding:2px 0;border-radius:2px;box-decoration-break:clone;-webkit-box-decoration-break:clone;cursor:help}.annotation-badge:hover{background-color:#bae6fd}.annotation-badge:hover .badge-overlay-controls{display:inline-flex}.annotation-badge.is-excluded{background-color:#fee2e2;color:#b91c1c}.annotation-badge.is-excluded .annotated-text{text-decoration:line-through}.annotated-text{font-weight:500}.badge-overlay-controls{display:none;position:absolute;top:-24px;left:50%;transform:translate(-50%);background:#0f172a;color:#fff;padding:2px 4px;border-radius:4px;align-items:center;gap:4px;z-index:20;box-shadow:0 4px 6px -1px #00000026;white-space:nowrap}.badge-overlay-controls .span-handle{font-size:.6rem;color:#38bdf8;cursor:pointer;padding:0 2px;-webkit-user-select:none;user-select:none}.badge-overlay-controls .span-handle:hover{color:#bae6fd}.badge-overlay-controls .shift-btn{background:transparent;border:none;color:#fff;font-size:.65rem;cursor:pointer;padding:0 2px}.badge-overlay-controls .shift-btn:hover{color:#38bdf8}.manual-annotate-btn{background:none;border:none;cursor:pointer;padding:0 4px;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;color:#64748b;transition:all .2s ease;border-radius:50%}.manual-annotate-btn:hover{color:#2563eb;background-color:#f1f5f9}.manual-annotate-btn svg{display:block}.hpo-annotation-dialog{padding:0;border:none;border-radius:8px;width:750px;height:400px;max-height:600px;overflow:hidden;box-shadow:0 20px 25px -5px #0000001a}.hpo-annotation-dialog::backdrop{background:#0006}.dialog-container{display:flex;flex-direction:column;max-height:90vh}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "component", type: SentenceAnnotationDialogComponent, selector: "app-sentence-annotation-dialog", inputs: ["segment", "autocompleteProvider"], outputs: ["close"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: TextMiningContainerComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-text-mining-container', standalone: true, imports: [CommonModule, SentenceAnnotationDialogComponent], template: "<div class=\"text-mining-workspace\">\n  \n  @for (sentence of sentences(); track sentence.start) {\n    <span class=\"sentence-row\" [class.is-collapsed-view]=\"isSentenceCollapsed(sentence.start)\">\n      \n      @if (isSentenceCollapsed(sentence.start)) {\n        <span class=\"compact-token-line\">\n          @for (segment of sentence.segments; track $index) {\n            @if (segment.kind === 'hit') {\n              <span \n              class=\"annotation-badge compact-token\" \n              [class.is-excluded]=\"segment.hit?.excluded\" \n              [attr.title]=\"getTooltipText(segment.hit)\">\n                <span class=\"annotated-text\">{{ segment.text }}</span>\n              </span>\n            }\n          }\n        </span>\n      } @else {\n        <span class=\"sentence-line\">\n          @for (segment of sentence.segments; track $index) {\n            @if (segment.kind === 'text') {\n              <span class=\"plain-text\">{{ segment.text }}</span>\n              @if (!isPunctuationOnly(segment.text)) {\n                <button\n                  class=\"manual-annotate-btn\"\n                  (click)=\"openManualAnnotationDialog(sentence, $index)\"\n                  title=\"Manually add HPO term\"\n                  aria-label=\"Manually add HPO term\">\n                  <svg viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"currentColor\">\n                    <path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z\"/>\n                  </svg>\n                </button>\n              }\n            } @else if (segment.kind === 'hit') {\n              <span \n                class=\"annotation-badge\"\n                [class.is-excluded]=\"segment.hit?.excluded\"\n                [attr.data-term-id]=\"segment.hit.termId\"\n                [attr.title]=\"getTooltipText(segment.hit)\">\n                <span class=\"annotated-text\">{{ segment.text }}</span>\n                  <span class=\"badge-overlay-controls\">\n                  <button class=\"collapse-above-btn\" (click)=\"collapseUpTo(sentence.start); $event.stopPropagation()\" title=\"Collapse all text above this line\">\n                    Collapse Above\n                  </button>\n                </span>\n                <button\n                  class=\"delete-hit-icon\"\n                  (click)=\"deleteHit(sentence, segment.hit); $event.stopPropagation()\"\n                  title=\"Delete annotation\">x</button>\n              </span>\n            }\n          }\n        </span>\n      }\n\n    </span>\n  }\n\n  @if (collapsedUntilIndex() !== null) {\n    <button class=\"reset-view-btn\" (click)=\"resetCollapse()\">Show Full Document</button>\n  }\n\n  <dialog #annotationDialog class=\"hpo-annotation-dialog\">\n    @if (selectedSentence(); as sentence) {\n    @let segment = sentence.segments[selectedIndex()!];\n    \n    @if (segment.kind === 'text') {\n      <app-sentence-annotation-dialog\n        [segment]=\"segment\"\n        [autocompleteProvider]=\"autocompleteProvider()\"\n        (close)=\"handleDialogResult($event)\">\n      </app-sentence-annotation-dialog>\n    }\n  }\n  </dialog>\n</div>", styles: [":host{display:flex;flex-direction:column;height:100%;width:100%;overflow:hidden}.text-mining-workspace{line-height:1.35;font-family:system-ui,-apple-system,sans-serif;color:#1e293b;padding:12px;background:#fff}.sentence-row{display:inline;transition:opacity .2s ease}.sentence-row.is-collapsed-view{opacity:.6;border-left:2px solid #e2e8f0;padding-left:8px}.sentence-row+.sentence-row:before{content:\" \"}.compact-token-line{display:inline-flex;flex-wrap:wrap;gap:4px}.compact-token-line .compact-token{font-size:.75rem;padding:1px 4px;background-color:#f1f5f9;color:#475569;border-bottom:none;cursor:default}.badge-overlay-controls{display:none;position:absolute;top:-22px;left:50%;transform:translate(-50%);background:#0f172a;color:#fff;padding:2px 4px;border-radius:4px;align-items:center;gap:4px;z-index:50;white-space:nowrap;box-shadow:0 2px 8px -1px #00000040}.badge-overlay-controls:before{content:\"\";position:absolute;bottom:-8px;left:0;width:100%;height:8px;background:transparent}.annotation-badge-pill{position:relative;display:inline-flex;align-items:center;justify-content:center;font-weight:500;padding:2px 22px 2px 8px;border-radius:12px;margin:0 4px;line-height:1.2;background-color:#e0f2fe;color:#0369a1}.annotation-badge-pill .annotated-text{padding-right:18px}.annotation-badge-pill.is-excluded{background-color:#fee2e2;color:#b91c1c}.annotation-badge-pill .delete-hit-icon{position:absolute;right:4px;width:14px;height:14px;display:flex;align-items:center;justify-content:center;background:transparent;border:1px solid #b91c1c;color:#b91c1c;border-radius:50%;font-size:9px;font-weight:900;cursor:pointer;padding:0;margin:0;transition:all .2s ease}.annotation-badge-pill .delete-hit-icon:hover{background:#b91c1c;color:#fff}.annotation-badge-pill .delete-hit-icon:focus-visible{outline:2px solid currentColor;outline-offset:1px;opacity:1}.annotation-badge-pill .badge-overlay-controls{display:none}.reset-view-btn{display:block;margin-top:16px;background:#fff;border:1px solid #cbd5e1;color:#64748b;font-size:.75rem;font-weight:500;padding:4px 12px;border-radius:6px;cursor:pointer;transition:all .1s ease}.reset-view-btn:hover{background:#f8fafc;color:#334155;border-color:#94a3b8}.sentence-line{margin:0;display:inline}.plain-text{color:#334155;white-space:normal}.annotation-badge{position:relative;display:inline;background-color:#e0f2fe;color:#0369a1;padding:2px 0;border-radius:2px;box-decoration-break:clone;-webkit-box-decoration-break:clone;cursor:help}.annotation-badge:hover{background-color:#bae6fd}.annotation-badge:hover .badge-overlay-controls{display:inline-flex}.annotation-badge.is-excluded{background-color:#fee2e2;color:#b91c1c}.annotation-badge.is-excluded .annotated-text{text-decoration:line-through}.annotated-text{font-weight:500}.badge-overlay-controls{display:none;position:absolute;top:-24px;left:50%;transform:translate(-50%);background:#0f172a;color:#fff;padding:2px 4px;border-radius:4px;align-items:center;gap:4px;z-index:20;box-shadow:0 4px 6px -1px #00000026;white-space:nowrap}.badge-overlay-controls .span-handle{font-size:.6rem;color:#38bdf8;cursor:pointer;padding:0 2px;-webkit-user-select:none;user-select:none}.badge-overlay-controls .span-handle:hover{color:#bae6fd}.badge-overlay-controls .shift-btn{background:transparent;border:none;color:#fff;font-size:.65rem;cursor:pointer;padding:0 2px}.badge-overlay-controls .shift-btn:hover{color:#38bdf8}.manual-annotate-btn{background:none;border:none;cursor:pointer;padding:0 4px;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;color:#64748b;transition:all .2s ease;border-radius:50%}.manual-annotate-btn:hover{color:#2563eb;background-color:#f1f5f9}.manual-annotate-btn svg{display:block}.hpo-annotation-dialog{padding:0;border:none;border-radius:8px;width:750px;height:400px;max-height:600px;overflow:hidden;box-shadow:0 20px 25px -5px #0000001a}.hpo-annotation-dialog::backdrop{background:#0006}.dialog-container{display:flex;flex-direction:column;max-height:90vh}\n"] }]
        }], propDecorators: { dialogRef: [{
                type: ViewChild,
                args: ['annotationDialog']
            }], sentences: [{ type: i0.Input, args: [{ isSignal: true, alias: "sentences", required: false }] }], deleteHitRequested: [{ type: i0.Output, args: ["deleteHitRequested"] }], autocompleteProvider: [{ type: i0.Input, args: [{ isSignal: true, alias: "autocompleteProvider", required: true }] }], segmentsReplaced: [{ type: i0.Output, args: ["segmentsReplaced"] }] } });

class HpoPolishingWorkspaceComponent {
    onsetSort = inject(OnsetSortService);
    sentences = input([], ...(ngDevMode ? [{ debugName: "sentences" }] : /* istanbul ignore next */ []));
    // relay change signal to data owner outside of the library
    segmentsReplaced = output();
    availableModifiers = input([], ...(ngDevMode ? [{ debugName: "availableModifiers" }] : /* istanbul ignore next */ []));
    hierarchyProvider = input.required(...(ngDevMode ? [{ debugName: "hierarchyProvider" }] : /* istanbul ignore next */ []));
    autocompleteProvider = input.required(...(ngDevMode ? [{ debugName: "autocompleteProvider" }] : /* istanbul ignore next */ []));
    activeTermId = signal(null, ...(ngDevMode ? [{ debugName: "activeTermId" }] : /* istanbul ignore next */ []));
    complete = output();
    cancel = output();
    badgeMoved = output();
    localSentences = signal([], ...(ngDevMode ? [{ debugName: "localSentences" }] : /* istanbul ignore next */ []));
    // Autocomplete variables
    hpoInputString = '';
    selectedHpoMatch = signal(null, ...(ngDevMode ? [{ debugName: "selectedHpoMatch" }] : /* istanbul ignore next */ []));
    // Computed state to extract unique table annotations dynamically from sentence arrays
    // TODO check if there are conflicting UiHits, e.g., observed/excluded
    uniqueTableAnnotations = computed(() => {
        const uniqueMap = new Map();
        for (const sentence of this.localSentences()) {
            for (const segment of sentence.segments) {
                if (segment.kind === 'hit') {
                    const uiHit = segment.hit;
                    if (!uniqueMap.has(uiHit.termId)) {
                        uniqueMap.set(uiHit.termId, {
                            termId: uiHit.termId,
                            label: uiHit.label,
                            excluded: uiHit.excluded,
                            onsetString: uiHit.onset,
                            modifiers: uiHit.modifiers || []
                        });
                    }
                }
            }
        }
        return this.onsetSort.sorted(Array.from(uniqueMap.values()));
    }, ...(ngDevMode ? [{ debugName: "uniqueTableAnnotations" }] : /* istanbul ignore next */ []));
    hasInitialized = false;
    constructor() {
        effect(() => {
            const rawSentences = this.sentences();
            if (rawSentences && rawSentences.length > 0 && !this.hasInitialized) {
                const uiSentences = rawSentences.map((s, sIdx) => ({
                    start: s.start,
                    originalText: s.originalText,
                    segments: s.segments.map((seg, segIdx) => {
                        if (seg.kind === 'hit') {
                            const trackingId = `hit-${sIdx}-${segIdx}-${seg.hit.termId}`;
                            return {
                                kind: 'hit',
                                text: seg.text,
                                hit: ui_from_fenominal(seg.hit, trackingId)
                            };
                        }
                        return seg;
                    })
                }));
                this.localSentences.set(uiSentences);
                this.hasInitialized = true; // Prevents subsequent internal mutations from being overwritten
            }
        });
    }
    handleAnnotationUpdate(oldItem, newItem) {
        this.localSentences.update(sentences => {
            let matched = 0;
            const next = sentences.map(sentence => ({
                ...sentence,
                segments: sentence.segments.map(segment => {
                    if (segment.kind === 'hit' && segment.hit.termId === oldItem.termId) {
                        matched++;
                        return { ...segment, hit: { ...segment.hit, termId: newItem.termId, label: newItem.label, excluded: newItem.excluded, onset: newItem.onsetString, modifiers: newItem.modifiers } };
                    }
                    return segment;
                })
            }));
            return next;
        });
    }
    // remove the highlight from the original text that had been matched to termId
    deleteAnnotationEverywhere(termId) {
        this.localSentences.update(sentences => sentences.map(s => ({
            ...s,
            segments: s.segments.map(seg => seg.kind === 'hit' && seg.hit.termId === termId
                ? { kind: 'text', text: seg.text, span: { ...seg.hit.span } }
                : seg)
        })));
    }
    handleAutocompleteSelection(match) {
        this.selectedHpoMatch.set(match);
        this.injectManualHpoToken();
    }
    /**
     * Transforms the currently selected autocomplete search result into a structured clinical hit
     * and appends it to the workspace state loop.
     *
     * This method maps an {@link OntologyMatch} into an augmented {@link FenominalHit} payload.
     * Rather than updating the layout table directly, it introduces a synthetic sentence envelope into
     * the underlying `localSentences` tracking signal. Because the data table updates reactively via
     * the `uniqueTableAnnotations` computed signal, the newly injected concept instantly computes into
     * a fresh table row ready for modifier curation.
     *
     * Workflow side-effects:
     * - Appends a mock sentence tracking chunk into the `localSentences` signal.
     * - Instantiates default uncurated properties (`is_observed: true`, empty modifiers) for the entry.
     * - Resets the internal `selectedHpoMatch` state signal to `null`.
     * - Empties the `hpoInputString` bounding model to prepare the autocomplete search input field for subsequent queries.
     *
     * @protected
     * @returns {void}
     */
    injectManualHpoToken() {
        const match = this.selectedHpoMatch();
        if (!match)
            return;
        // Build the hit structure matching how handleBadgeUpdated handles UI additions
        const newUiHit = {
            id: `manual-${Date.now()}-${match.id}`,
            termId: match.id,
            label: match.label,
            excluded: false,
            span: { start: 0, end: match.label.length },
            modifiers: []
        };
        // Append a synthetic sentence block to display the new manual add token
        this.localSentences.update(list => [
            ...list,
            {
                start: Date.now(),
                originalText: match.label,
                segments: [{ kind: 'hit', text: match.label, hit: newUiHit }]
            }
        ]);
        // Reset autocomplete inputs
        this.selectedHpoMatch.set(null);
        this.hpoInputString = '';
    }
    deleteHit(request) {
        this.localSentences.update(sentences => sentences.map(sentence => {
            if (sentence.start !== request.sentenceStart) {
                return sentence;
            }
            return {
                ...sentence,
                segments: sentence.segments.map(segment => {
                    if (segment.kind === 'hit' &&
                        segment.hit.span.start === request.hit.span.start &&
                        segment.hit.span.end === request.hit.span.end) {
                        return {
                            kind: 'text',
                            text: segment.text,
                            span: { ...segment.hit.span }
                        };
                    }
                    return segment;
                })
            };
        }));
    }
    /* This is called as a result of manual editing of a text segment that did not get a correct HPO */
    onSegmentsReplaced(event) {
        // Update local display state directly — the one-shot init effect above
        // won't pick this up since `hasInitialized` is already true by this point.
        this.localSentences.update(sentences => sentences.map(s => {
            if (s.start !== event.sentence.start)
                return s;
            const uiNewSegments = event.newSegments.map((seg, i) => {
                if (seg.kind === 'text')
                    return seg;
                const trackingId = `hit-${s.start}-${event.segmentIndex}-${i}-${seg.hit.termId}`;
                return { kind: 'hit', text: seg.text, hit: ui_from_fenominal(seg.hit, trackingId) };
            });
            return {
                ...s,
                segments: [
                    ...s.segments.slice(0, event.segmentIndex),
                    ...uiNewSegments,
                    ...s.segments.slice(event.segmentIndex + 1),
                ],
            };
        }));
        this.segmentsReplaced.emit(event);
    }
    saveAndFinish() {
        this.complete.emit(this.uniqueTableAnnotations());
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoPolishingWorkspaceComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: HpoPolishingWorkspaceComponent, isStandalone: true, selector: "hpo-polishing-workspace", inputs: { sentences: { classPropertyName: "sentences", publicName: "sentences", isSignal: true, isRequired: false, transformFunction: null }, availableModifiers: { classPropertyName: "availableModifiers", publicName: "availableModifiers", isSignal: true, isRequired: false, transformFunction: null }, hierarchyProvider: { classPropertyName: "hierarchyProvider", publicName: "hierarchyProvider", isSignal: true, isRequired: true, transformFunction: null }, autocompleteProvider: { classPropertyName: "autocompleteProvider", publicName: "autocompleteProvider", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { segmentsReplaced: "segmentsReplaced", complete: "complete", cancel: "cancel", badgeMoved: "badgeMoved" }, ngImport: i0, template: "<div class=\"workspace-layout\">\n  <div class=\"document-preview-pane\">\n    <div class=\"document-preview-pane\">\n    <hpo-text-mining-container\n      [sentences]=\"localSentences()\"\n      (deleteHitRequested)=\"deleteHit($event)\"\n      [autocompleteProvider]=\"autocompleteProvider()\"\n      (segmentsReplaced)=\"onSegmentsReplaced($event)\"\n      >\n    </hpo-text-mining-container>\n</div>\n  </div>\n\n  <div class=\"table-viewport\">\n    <table class=\"data-table\">\n      <thead>\n        <tr>\n          <th class=\"col-id\">Ontology ID</th>\n          <th class=\"col-label\">Phenotypic Term Label</th>\n          <th class=\"col-status\">Status</th>\n          <th class=\"col-onset\">Onset</th>\n          <th class=\"col-modifiers\">Clinical Modifiers</th>\n          <th class=\"col-actions\">Actions</th>\n        </tr>\n      </thead>\n      <tbody>\n        @for (rowItem of uniqueTableAnnotations(); track rowItem.termId) {\n          <tr \n            hpo-polisher-row\n            [annotation]=\"rowItem\"\n            [hierarchyProvider]=\"hierarchyProvider()\"\n            [availableModifiers]=\"availableModifiers()\"\n            (updated)=\"handleAnnotationUpdate(rowItem, $event)\"\n            (deleteRequested)=\"deleteAnnotationEverywhere(rowItem.termId)\">\n          </tr>\n        } @empty {\n          <tr>\n            <td colspan=\"6\" class=\"empty-table-state\">\n              No clinical features currently parsed inside this annotation scope.\n            </td>\n          </tr>\n        }\n      </tbody>\n    </table>\n  </div>\n\n  <div class=\"workspace-footer\">\n    @if (autocompleteProvider(); as provider) {\n      <div class=\"autocomplete-injection-box\">\n        <hpo-ontology-autocomplete\n          [inputString]=\"hpoInputString\"\n          [autocompleteProvider]=\"provider\"\n          [requireConfirmation]=\"true\"\n          (selected)=\"handleAutocompleteSelection($event)\">\n        </hpo-ontology-autocomplete>\n      </div>\n    }\n    \n    <div class=\"action-btn-cluster\">\n      <button class=\"btn-outline-cancel\" (click)=\"cancel.emit()\">Discard</button>\n      <button class=\"btn-outline-primary\" (click)=\"saveAndFinish()\">Commit Curation Changes</button>\n    </div>\n  </div>\n\n</div>\n\n", styles: [".workspace-layout{display:flex;flex-direction:column;gap:20px;height:100%;overflow:hidden;font-family:system-ui,-apple-system,sans-serif}.document-preview-pane{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;max-height:200px;overflow-y:auto}.sentence-flow-line{margin-bottom:6px;line-height:1.5}.plain-text{color:#334155}.highlight-token{background:#e0f2fe;color:#0369a1;font-weight:500;padding:1px 4px;border-radius:4px}.highlight-token.is-excluded{background:#fee2e2;color:#b91c1c;text-decoration:line-through}.table-viewport{flex:1;min-height:0;border:1px solid #e2e8f0;border-radius:8px;overflow:auto}.data-table{width:100%;border-collapse:collapse;text-align:left;font-size:.8rem}.data-table th{background:#f1f5f9;color:#475569;padding:6px 10px;font-weight:600;font-size:.7rem;position:sticky;text-transform:uppercase;letter-spacing:.03em;top:0;z-index:5}.data-table td{padding:4px 10px;border-bottom:1px solid #e2e8f0;vertical-align:middle;line-height:1.3}.dropdown-trigger-span{color:#0f172a;cursor:pointer;font-weight:500;border-bottom:1px dashed #cbd5e1}.dropdown-trigger-span:hover{color:#2563eb;border-color:#2563eb}.dropdown-trigger-span .caret-icon{font-size:.7rem;color:#64748b}.badge{font-size:.68rem;font-weight:700;padding:1px 6px;border-radius:10px}.badge.badge-green{background:#dcfce7;color:#15803d}.badge.badge-red{background:#fee2e2;color:#b91c1c}.action-group-layout{display:flex;gap:4px}.btn-table-action{display:inline-flex;align-items:center;gap:3px;background:#fff;border:1px solid #cbd5e1;padding:2px 6px;border-radius:4px;font-size:.72rem;cursor:pointer}.btn-table-action mat-icon{font-size:.85rem;width:14px;height:14px}.btn-table-action:hover{background:#f8fafc;color:#2563eb}.btn-table-action.btn-delete:hover{color:#dc2626;border-color:#fca5a5;background:#fff5f5}.workspace-footer{display:flex;justify-content:space-between;align-items:center;padding-top:14px;border-top:1px solid #e2e8f0;flex-shrink:0;min-height:100px}.autocomplete-injection-box{display:flex;align-items:center;gap:12px;flex:1;max-width:600px}.action-btn-cluster{display:flex;justify-content:flex-end;align-items:center;gap:4px}.ontology-context-menu{position:fixed;background:#fff;border:1px solid #cbd5e1;border-radius:8px;box-shadow:0 10px 15px -3px #0000001a;width:280px;z-index:2000;max-height:300px;overflow-y:auto}.menu-section-title{background:#f8fafc;padding:6px 12px;font-size:.7rem;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:.05em;border-bottom:1px solid #e2e8f0}.menu-list{list-style:none;padding:0;margin:0}.menu-item-row{padding:8px 12px;font-size:.85rem;color:#334155;cursor:pointer}.menu-item-row .sub-id{color:#94a3b8;font-size:.75rem}.menu-item-row:hover{background:#f1f5f9;color:#2563eb}.menu-item-empty{padding:8px 12px;font-size:.8rem;color:#94a3b8;font-style:italic}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: FormsModule }, { kind: "component", type: OntologyAutocompleteComponent, selector: "hpo-ontology-autocomplete", inputs: ["placeholder", "inputString", "autocompleteProvider", "requireConfirmation", "confirmPosition", "popupMenuDirection"], outputs: ["selected"] }, { kind: "component", type: HpoPolishRowComponent, selector: "tr[hpo-polisher-row]", inputs: ["annotation", "hierarchyProvider", "availableModifiers"], outputs: ["annotationChange", "updated", "deleteRequested", "termClick"] }, { kind: "component", type: TextMiningContainerComponent, selector: "hpo-text-mining-container", inputs: ["sentences", "autocompleteProvider"], outputs: ["deleteHitRequested", "segmentsReplaced"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoPolishingWorkspaceComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-polishing-workspace', standalone: true, imports: [
                        CommonModule,
                        FormsModule,
                        OntologyAutocompleteComponent,
                        HpoPolishRowComponent,
                        TextMiningContainerComponent
                    ], template: "<div class=\"workspace-layout\">\n  <div class=\"document-preview-pane\">\n    <div class=\"document-preview-pane\">\n    <hpo-text-mining-container\n      [sentences]=\"localSentences()\"\n      (deleteHitRequested)=\"deleteHit($event)\"\n      [autocompleteProvider]=\"autocompleteProvider()\"\n      (segmentsReplaced)=\"onSegmentsReplaced($event)\"\n      >\n    </hpo-text-mining-container>\n</div>\n  </div>\n\n  <div class=\"table-viewport\">\n    <table class=\"data-table\">\n      <thead>\n        <tr>\n          <th class=\"col-id\">Ontology ID</th>\n          <th class=\"col-label\">Phenotypic Term Label</th>\n          <th class=\"col-status\">Status</th>\n          <th class=\"col-onset\">Onset</th>\n          <th class=\"col-modifiers\">Clinical Modifiers</th>\n          <th class=\"col-actions\">Actions</th>\n        </tr>\n      </thead>\n      <tbody>\n        @for (rowItem of uniqueTableAnnotations(); track rowItem.termId) {\n          <tr \n            hpo-polisher-row\n            [annotation]=\"rowItem\"\n            [hierarchyProvider]=\"hierarchyProvider()\"\n            [availableModifiers]=\"availableModifiers()\"\n            (updated)=\"handleAnnotationUpdate(rowItem, $event)\"\n            (deleteRequested)=\"deleteAnnotationEverywhere(rowItem.termId)\">\n          </tr>\n        } @empty {\n          <tr>\n            <td colspan=\"6\" class=\"empty-table-state\">\n              No clinical features currently parsed inside this annotation scope.\n            </td>\n          </tr>\n        }\n      </tbody>\n    </table>\n  </div>\n\n  <div class=\"workspace-footer\">\n    @if (autocompleteProvider(); as provider) {\n      <div class=\"autocomplete-injection-box\">\n        <hpo-ontology-autocomplete\n          [inputString]=\"hpoInputString\"\n          [autocompleteProvider]=\"provider\"\n          [requireConfirmation]=\"true\"\n          (selected)=\"handleAutocompleteSelection($event)\">\n        </hpo-ontology-autocomplete>\n      </div>\n    }\n    \n    <div class=\"action-btn-cluster\">\n      <button class=\"btn-outline-cancel\" (click)=\"cancel.emit()\">Discard</button>\n      <button class=\"btn-outline-primary\" (click)=\"saveAndFinish()\">Commit Curation Changes</button>\n    </div>\n  </div>\n\n</div>\n\n", styles: [".workspace-layout{display:flex;flex-direction:column;gap:20px;height:100%;overflow:hidden;font-family:system-ui,-apple-system,sans-serif}.document-preview-pane{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;max-height:200px;overflow-y:auto}.sentence-flow-line{margin-bottom:6px;line-height:1.5}.plain-text{color:#334155}.highlight-token{background:#e0f2fe;color:#0369a1;font-weight:500;padding:1px 4px;border-radius:4px}.highlight-token.is-excluded{background:#fee2e2;color:#b91c1c;text-decoration:line-through}.table-viewport{flex:1;min-height:0;border:1px solid #e2e8f0;border-radius:8px;overflow:auto}.data-table{width:100%;border-collapse:collapse;text-align:left;font-size:.8rem}.data-table th{background:#f1f5f9;color:#475569;padding:6px 10px;font-weight:600;font-size:.7rem;position:sticky;text-transform:uppercase;letter-spacing:.03em;top:0;z-index:5}.data-table td{padding:4px 10px;border-bottom:1px solid #e2e8f0;vertical-align:middle;line-height:1.3}.dropdown-trigger-span{color:#0f172a;cursor:pointer;font-weight:500;border-bottom:1px dashed #cbd5e1}.dropdown-trigger-span:hover{color:#2563eb;border-color:#2563eb}.dropdown-trigger-span .caret-icon{font-size:.7rem;color:#64748b}.badge{font-size:.68rem;font-weight:700;padding:1px 6px;border-radius:10px}.badge.badge-green{background:#dcfce7;color:#15803d}.badge.badge-red{background:#fee2e2;color:#b91c1c}.action-group-layout{display:flex;gap:4px}.btn-table-action{display:inline-flex;align-items:center;gap:3px;background:#fff;border:1px solid #cbd5e1;padding:2px 6px;border-radius:4px;font-size:.72rem;cursor:pointer}.btn-table-action mat-icon{font-size:.85rem;width:14px;height:14px}.btn-table-action:hover{background:#f8fafc;color:#2563eb}.btn-table-action.btn-delete:hover{color:#dc2626;border-color:#fca5a5;background:#fff5f5}.workspace-footer{display:flex;justify-content:space-between;align-items:center;padding-top:14px;border-top:1px solid #e2e8f0;flex-shrink:0;min-height:100px}.autocomplete-injection-box{display:flex;align-items:center;gap:12px;flex:1;max-width:600px}.action-btn-cluster{display:flex;justify-content:flex-end;align-items:center;gap:4px}.ontology-context-menu{position:fixed;background:#fff;border:1px solid #cbd5e1;border-radius:8px;box-shadow:0 10px 15px -3px #0000001a;width:280px;z-index:2000;max-height:300px;overflow-y:auto}.menu-section-title{background:#f8fafc;padding:6px 12px;font-size:.7rem;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:.05em;border-bottom:1px solid #e2e8f0}.menu-list{list-style:none;padding:0;margin:0}.menu-item-row{padding:8px 12px;font-size:.85rem;color:#334155;cursor:pointer}.menu-item-row .sub-id{color:#94a3b8;font-size:.75rem}.menu-item-row:hover{background:#f1f5f9;color:#2563eb}.menu-item-empty{padding:8px 12px;font-size:.8rem;color:#94a3b8;font-style:italic}\n"] }]
        }], ctorParameters: () => [], propDecorators: { sentences: [{ type: i0.Input, args: [{ isSignal: true, alias: "sentences", required: false }] }], segmentsReplaced: [{ type: i0.Output, args: ["segmentsReplaced"] }], availableModifiers: [{ type: i0.Input, args: [{ isSignal: true, alias: "availableModifiers", required: false }] }], hierarchyProvider: [{ type: i0.Input, args: [{ isSignal: true, alias: "hierarchyProvider", required: true }] }], autocompleteProvider: [{ type: i0.Input, args: [{ isSignal: true, alias: "autocompleteProvider", required: true }] }], complete: [{ type: i0.Output, args: ["complete"] }], cancel: [{ type: i0.Output, args: ["cancel"] }], badgeMoved: [{ type: i0.Output, args: ["badgeMoved"] }] } });

class HpoMiningComponent {
    pastedText = '';
    isMining = signal(false, ...(ngDevMode ? [{ debugName: "isMining" }] : /* istanbul ignore next */ []));
    success = output();
    error = output();
    cancel = output();
    // output that delegates the actual HTTP call to the host application
    miningRequested = output();
    /**
     * Triggers the text mining pipeline by handing the text off to the host application
     */
    runTextMining() {
        if (!this.pastedText.trim())
            return;
        this.isMining.set(true);
        // Delegate the async operation to the app layer
        this.miningRequested.emit({
            text: this.pastedText,
            callback: (result) => {
                this.isMining.set(false);
                if (typeof result === 'string') {
                    this.error.emit(result);
                }
                else {
                    this.success.emit(result);
                }
            }
        });
    }
    loadExampleText() {
        // from PMID:28775536
        this.pastedText = `Physical examination revealed short stature (149 Cm), low set ears, ptosis, antimongoloid palpebral slant, high arched palate and pectus excavatum. Pulse, blood pressure and jugular venous pressure were normal. There was no pallor, cyanosis, clubbing or pedal edema. Apex beat was palpable in the left fourth intercostal space in the midclavicular line, normal in the character.`;
    }
    onCancel() {
        this.cancel.emit();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoMiningComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.17", type: HpoMiningComponent, isStandalone: true, selector: "hpo-mining-workspace", outputs: { success: "success", error: "error", cancel: "cancel", miningRequested: "miningRequested" }, ngImport: i0, template: "<div class=\"clinical-text-container\">\n  <label for=\"clinical-text\" class=\"hpo-label\">Paste clinical text</label>\n  <div class=\"input-section\">\n    <textarea\n      id=\"clinical-text\"\n      [(ngModel)]=\"pastedText\"\n      rows=\"15\"\n      placeholder=\"Paste here with ctrl-V...\"\n      class=\"clinical-textarea\"\n      [disabled]=\"isMining()\"\n    ></textarea>\n    <a \n      href=\"javascript:void(0)\" \n      (click)=\"!isMining() && loadExampleText()\" \n      class=\"example-text-link\"\n      [class.disabled]=\"isMining()\">\n      Load Example Text\n    </a>\n    \n    <div class=\"actions-footer\">\n      <button \n        (click)=\"runTextMining()\"  \n        class=\"btn-outline-primary\"\n        [disabled]=\"isMining() || !pastedText.trim()\">\n        {{ isMining() ? 'Processing Text...' : 'Run HPO Text Mining' }}\n      </button>\n      <button \n        class=\"btn-outline-cancel\" \n        (click)=\"onCancel()\"\n        [disabled]=\"isMining()\">\n        Cancel\n      </button>\n    </div>\n  </div>\n</div>", styles: ["*{box-sizing:border-box}:host{display:flex;flex-direction:column;width:100%;height:100%}.clinical-text-container{width:100%;display:flex;flex-direction:column;flex:1;gap:1rem}.hpo-label{font-family:var(--hpo-font-sans);font-size:12px;font-weight:600;color:#334155;letter-spacing:.5px}.input-section{display:flex;flex-direction:column;align-items:stretch;flex:1;width:100%;position:relative}.clinical-textarea{display:block;width:100%;min-height:450px;font-family:Fira Code,monospace;padding-right:7rem;padding:1rem;border:2px solid #d1d5db;border-radius:8px;resize:vertical}.example-text-link{position:absolute;right:8px;bottom:8px;font-size:11px;color:#999;text-decoration:none;opacity:.7;transition:opacity .15s ease,color .15s ease}.example-text-link:hover{opacity:1;color:#666;text-decoration:underline}.example-text-link.disabled{pointer-events:none;opacity:.3}.actions-footer{display:flex;justify-content:flex-start;align-items:center;gap:8px;margin-top:8px}.btn-cluster{display:flex;gap:8px}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoMiningComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-mining-workspace', standalone: true, imports: [CommonModule, FormsModule], template: "<div class=\"clinical-text-container\">\n  <label for=\"clinical-text\" class=\"hpo-label\">Paste clinical text</label>\n  <div class=\"input-section\">\n    <textarea\n      id=\"clinical-text\"\n      [(ngModel)]=\"pastedText\"\n      rows=\"15\"\n      placeholder=\"Paste here with ctrl-V...\"\n      class=\"clinical-textarea\"\n      [disabled]=\"isMining()\"\n    ></textarea>\n    <a \n      href=\"javascript:void(0)\" \n      (click)=\"!isMining() && loadExampleText()\" \n      class=\"example-text-link\"\n      [class.disabled]=\"isMining()\">\n      Load Example Text\n    </a>\n    \n    <div class=\"actions-footer\">\n      <button \n        (click)=\"runTextMining()\"  \n        class=\"btn-outline-primary\"\n        [disabled]=\"isMining() || !pastedText.trim()\">\n        {{ isMining() ? 'Processing Text...' : 'Run HPO Text Mining' }}\n      </button>\n      <button \n        class=\"btn-outline-cancel\" \n        (click)=\"onCancel()\"\n        [disabled]=\"isMining()\">\n        Cancel\n      </button>\n    </div>\n  </div>\n</div>", styles: ["*{box-sizing:border-box}:host{display:flex;flex-direction:column;width:100%;height:100%}.clinical-text-container{width:100%;display:flex;flex-direction:column;flex:1;gap:1rem}.hpo-label{font-family:var(--hpo-font-sans);font-size:12px;font-weight:600;color:#334155;letter-spacing:.5px}.input-section{display:flex;flex-direction:column;align-items:stretch;flex:1;width:100%;position:relative}.clinical-textarea{display:block;width:100%;min-height:450px;font-family:Fira Code,monospace;padding-right:7rem;padding:1rem;border:2px solid #d1d5db;border-radius:8px;resize:vertical}.example-text-link{position:absolute;right:8px;bottom:8px;font-size:11px;color:#999;text-decoration:none;opacity:.7;transition:opacity .15s ease,color .15s ease}.example-text-link:hover{opacity:1;color:#666;text-decoration:underline}.example-text-link.disabled{pointer-events:none;opacity:.3}.actions-footer{display:flex;justify-content:flex-start;align-items:center;gap:8px;margin-top:8px}.btn-cluster{display:flex;gap:8px}\n"] }]
        }], propDecorators: { success: [{ type: i0.Output, args: ["success"] }], error: [{ type: i0.Output, args: ["error"] }], cancel: [{ type: i0.Output, args: ["cancel"] }], miningRequested: [{ type: i0.Output, args: ["miningRequested"] }] } });

class LoadOntologyComponent {
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ [])); // e.g., "HPO" or "MAxO"
    isLoading = input.required(...(ngDevMode ? [{ debugName: "isLoading" }] : /* istanbul ignore next */ []));
    isLoaded = input.required(...(ngDevMode ? [{ debugName: "isLoaded" }] : /* istanbul ignore next */ []));
    statusMessage = input.required(...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    termCount = input(undefined, ...(ngDevMode ? [{ debugName: "termCount" }] : /* istanbul ignore next */ []));
    helpUrl = input('https://p2gx.github.io/phenoblend/help/start.html', ...(ngDevMode ? [{ debugName: "helpUrl" }] : /* istanbul ignore next */ [])); // fallback
    helpLines = input(['Select the ontology file.'], ...(ngDevMode ? [{ debugName: "helpLines" }] : /* istanbul ignore next */ []));
    onLoad = output();
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: LoadOntologyComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: LoadOntologyComponent, isStandalone: true, selector: "ui-load-ontology", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, isLoading: { classPropertyName: "isLoading", publicName: "isLoading", isSignal: true, isRequired: true, transformFunction: null }, isLoaded: { classPropertyName: "isLoaded", publicName: "isLoaded", isSignal: true, isRequired: true, transformFunction: null }, statusMessage: { classPropertyName: "statusMessage", publicName: "statusMessage", isSignal: true, isRequired: true, transformFunction: null }, termCount: { classPropertyName: "termCount", publicName: "termCount", isSignal: true, isRequired: false, transformFunction: null }, helpUrl: { classPropertyName: "helpUrl", publicName: "helpUrl", isSignal: true, isRequired: false, transformFunction: null }, helpLines: { classPropertyName: "helpLines", publicName: "helpLines", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onLoad: "onLoad" }, ngImport: i0, template: "<div class=\"home-card__row\">\n    <div class=\"action-with-help\">\n        <button (click)=\"onLoad.emit()\" [disabled]=\"isLoading()\" class=\"btn-outline-primary home-card__action-btn\">\n            @if (isLoading()) {\n                <span class=\"custom-spinner\" aria-hidden=\"true\"></span>\n                <span>Loading...</span>\n            } @else {\n                <span>{{ label() }}</span>\n            }\n        </button>\n        \n        <hpo-help-button \n            [title]=\"'Loading the ' + label()\" \n            [lines]=\"helpLines()\" \n            [helpUrl]=\"helpUrl()\" />\n    </div>\n    \n    <div class=\"ontology-status\">\n        <span [ngClass]=\"{\n            'ontology-status__text--loading': isLoading(), \n            'ontology-status__text--loaded': isLoaded()}\" \n            class=\"ontology-status__text\">\n            @if(isLoaded()) {\n                <app-icon name=\"check\" [size]=\"16\" />\n                {{ statusMessage() }}\n            }\n        </span>\n    </div>\n</div>", styles: [".custom-spinner{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:spin .6s linear infinite;margin-right:6px;vertical-align:middle}@keyframes spin{to{transform:rotate(360deg)}}.ontology-status__icon{vertical-align:middle;margin-right:4px}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: i1$1.NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "component", type: HelpButtonComponent, selector: "hpo-help-button", inputs: ["title", "lines", "helpUrl"] }, { kind: "component", type: IconComponent, selector: "app-icon", inputs: ["name", "size"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: LoadOntologyComponent, decorators: [{
            type: Component,
            args: [{ selector: 'ui-load-ontology', standalone: true, imports: [
                        CommonModule,
                        HelpButtonComponent,
                        IconComponent
                    ], template: "<div class=\"home-card__row\">\n    <div class=\"action-with-help\">\n        <button (click)=\"onLoad.emit()\" [disabled]=\"isLoading()\" class=\"btn-outline-primary home-card__action-btn\">\n            @if (isLoading()) {\n                <span class=\"custom-spinner\" aria-hidden=\"true\"></span>\n                <span>Loading...</span>\n            } @else {\n                <span>{{ label() }}</span>\n            }\n        </button>\n        \n        <hpo-help-button \n            [title]=\"'Loading the ' + label()\" \n            [lines]=\"helpLines()\" \n            [helpUrl]=\"helpUrl()\" />\n    </div>\n    \n    <div class=\"ontology-status\">\n        <span [ngClass]=\"{\n            'ontology-status__text--loading': isLoading(), \n            'ontology-status__text--loaded': isLoaded()}\" \n            class=\"ontology-status__text\">\n            @if(isLoaded()) {\n                <app-icon name=\"check\" [size]=\"16\" />\n                {{ statusMessage() }}\n            }\n        </span>\n    </div>\n</div>", styles: [".custom-spinner{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:spin .6s linear infinite;margin-right:6px;vertical-align:middle}@keyframes spin{to{transform:rotate(360deg)}}.ontology-status__icon{vertical-align:middle;margin-right:4px}\n"] }]
        }], propDecorators: { label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], isLoading: [{ type: i0.Input, args: [{ isSignal: true, alias: "isLoading", required: true }] }], isLoaded: [{ type: i0.Input, args: [{ isSignal: true, alias: "isLoaded", required: true }] }], statusMessage: [{ type: i0.Input, args: [{ isSignal: true, alias: "statusMessage", required: true }] }], termCount: [{ type: i0.Input, args: [{ isSignal: true, alias: "termCount", required: false }] }], helpUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "helpUrl", required: false }] }], helpLines: [{ type: i0.Input, args: [{ isSignal: true, alias: "helpLines", required: false }] }], onLoad: [{ type: i0.Output, args: ["onLoad"] }] } });

class OrcidDialogComponent {
    fb = inject(FormBuilder);
    currentOrcid;
    closed = new EventEmitter();
    dialogEl;
    orcidForm = this.fb.group({
        orcid: [
            '',
            [Validators.required, Validators.pattern(/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/)],
        ],
    });
    ngOnInit() {
        if (this.currentOrcid) {
            this.orcidForm.patchValue({ orcid: this.currentOrcid });
        }
    }
    ngAfterViewInit() {
        if (this.dialogEl?.nativeElement) {
            this.dialogEl.nativeElement.showModal();
        }
    }
    onCancel() {
        this.dialogEl?.nativeElement.close();
        this.closed.emit(null);
    }
    onSave() {
        if (this.orcidForm.valid) {
            this.dialogEl?.nativeElement.close();
            this.closed.emit(this.orcidForm.value.orcid);
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: OrcidDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: OrcidDialogComponent, isStandalone: true, selector: "app-orcid-dialog", inputs: { currentOrcid: "currentOrcid" }, outputs: { closed: "closed" }, viewQueries: [{ propertyName: "dialogEl", first: true, predicate: ["dialogEl"], descendants: true }], ngImport: i0, template: " <dialog #dialogEl class=\"orcid-modal\">\n      <div class=\"dialog-content\">\n        <h2 class=\"dialog-title\">Enter ORCID researcher identifier</h2>\n\n        <div class=\"dialog-body\">\n          <form [formGroup]=\"orcidForm\" class=\"orcid-form\">\n            <div class=\"input-group\">\n              <label for=\"orcid-input\" class=\"input-label\">ORCID ID</label>\n              <input\n                id=\"orcid-input\"\n                type=\"text\"\n                formControlName=\"orcid\"\n                placeholder=\"0000-0000-0000-0000\"\n                maxlength=\"19\"\n                class=\"orcid-text-input\"\n                [class.invalid]=\"orcidForm.get('orcid')?.invalid && orcidForm.get('orcid')?.touched\"\n              />\n              <span class=\"input-hint\">Format: 0000-0000-0000-0000</span>\n              \n              @if (orcidForm.get('orcid')?.touched && orcidForm.get('orcid')?.hasError('required')) {\n                <span class=\"error-msg\">ORCID is required</span>\n              }\n              @if (orcidForm.get('orcid')?.touched && orcidForm.get('orcid')?.hasError('pattern')) {\n                <span class=\"error-msg\">Invalid ORCID format</span>\n              }\n            </div>\n          </form>\n\n          <div class=\"orcid-info\">\n            <app-icon name=\"info\" [size]=\"20\" />\n            <span>\n              ORCID provides a persistent digital identifier for researchers.\n              <a href=\"https://orcid.org/\" target=\"_blank\" class=\"info-link\">Learn more</a>\n            </span>\n          </div>\n        </div>\n\n        <div class=\"dialog-actions\">\n          <button\n            type=\"button\"\n            (click)=\"onCancel()\"\n            class=\"btn-outline-primary px-6 py-2 min-w-[100px]\"\n          >\n            Cancel\n          </button>\n          <button\n            type=\"button\"\n            (click)=\"onSave()\"\n            [disabled]=\"orcidForm.invalid\"\n            class=\"btn-outline-primary px-6 py-2 min-w-[100px] save-btn\"\n          >\n            Save\n          </button>\n        </div>\n      </div>\n    </dialog>", styles: ["dialog.orcid-modal{border:none;background:transparent;padding:0;border-radius:8px;box-shadow:0 20px 25px -5px #0000001a,0 10px 10px -5px #0000000a;width:100%;max-width:450px}dialog.orcid-modal::backdrop{background-color:#00000080;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}dialog.orcid-modal:not([open]){display:none}.dialog-content{background:#fff;padding:24px;display:flex;flex-direction:column}.dialog-title{margin:0 0 16px;font-size:1.25rem;font-weight:600;color:#1f2937}.dialog-body{padding-top:8px}.orcid-form{margin-top:8px}.input-group{display:flex;flex-direction:column;gap:4px}.input-label{font-size:.875rem;font-weight:500;color:#374151}.orcid-text-input{width:100%;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:1rem;outline:none;box-sizing:border-box}.orcid-text-input:focus{border-color:#3b82f6;box-shadow:0 0 0 2px #3b82f633}.orcid-text-input.invalid{border-color:#ef4444}.input-hint{font-size:.75rem;color:#6b7280}.error-msg{font-size:.75rem;color:#dc2626}.orcid-info{background:#f8f9fa;padding:12px;border-radius:6px;margin-top:20px;font-size:13px;display:flex;align-items:center;gap:10px;color:#4b5563;border:1px solid #e5e7eb}.info-link{color:#2563eb;text-decoration:underline}.dialog-actions{margin-top:24px;display:flex;justify-content:flex-end;gap:12px}.save-btn:disabled{opacity:.5;cursor:not-allowed}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: ReactiveFormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.FormGroupDirective, selector: "[formGroup]", inputs: ["formGroup"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }, { kind: "directive", type: i1.FormControlName, selector: "[formControlName]", inputs: ["formControlName", "disabled", "ngModel"], outputs: ["ngModelChange"] }, { kind: "component", type: IconComponent, selector: "app-icon", inputs: ["name", "size"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: OrcidDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-orcid-dialog', standalone: true, imports: [CommonModule, ReactiveFormsModule, IconComponent], template: " <dialog #dialogEl class=\"orcid-modal\">\n      <div class=\"dialog-content\">\n        <h2 class=\"dialog-title\">Enter ORCID researcher identifier</h2>\n\n        <div class=\"dialog-body\">\n          <form [formGroup]=\"orcidForm\" class=\"orcid-form\">\n            <div class=\"input-group\">\n              <label for=\"orcid-input\" class=\"input-label\">ORCID ID</label>\n              <input\n                id=\"orcid-input\"\n                type=\"text\"\n                formControlName=\"orcid\"\n                placeholder=\"0000-0000-0000-0000\"\n                maxlength=\"19\"\n                class=\"orcid-text-input\"\n                [class.invalid]=\"orcidForm.get('orcid')?.invalid && orcidForm.get('orcid')?.touched\"\n              />\n              <span class=\"input-hint\">Format: 0000-0000-0000-0000</span>\n              \n              @if (orcidForm.get('orcid')?.touched && orcidForm.get('orcid')?.hasError('required')) {\n                <span class=\"error-msg\">ORCID is required</span>\n              }\n              @if (orcidForm.get('orcid')?.touched && orcidForm.get('orcid')?.hasError('pattern')) {\n                <span class=\"error-msg\">Invalid ORCID format</span>\n              }\n            </div>\n          </form>\n\n          <div class=\"orcid-info\">\n            <app-icon name=\"info\" [size]=\"20\" />\n            <span>\n              ORCID provides a persistent digital identifier for researchers.\n              <a href=\"https://orcid.org/\" target=\"_blank\" class=\"info-link\">Learn more</a>\n            </span>\n          </div>\n        </div>\n\n        <div class=\"dialog-actions\">\n          <button\n            type=\"button\"\n            (click)=\"onCancel()\"\n            class=\"btn-outline-primary px-6 py-2 min-w-[100px]\"\n          >\n            Cancel\n          </button>\n          <button\n            type=\"button\"\n            (click)=\"onSave()\"\n            [disabled]=\"orcidForm.invalid\"\n            class=\"btn-outline-primary px-6 py-2 min-w-[100px] save-btn\"\n          >\n            Save\n          </button>\n        </div>\n      </div>\n    </dialog>", styles: ["dialog.orcid-modal{border:none;background:transparent;padding:0;border-radius:8px;box-shadow:0 20px 25px -5px #0000001a,0 10px 10px -5px #0000000a;width:100%;max-width:450px}dialog.orcid-modal::backdrop{background-color:#00000080;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}dialog.orcid-modal:not([open]){display:none}.dialog-content{background:#fff;padding:24px;display:flex;flex-direction:column}.dialog-title{margin:0 0 16px;font-size:1.25rem;font-weight:600;color:#1f2937}.dialog-body{padding-top:8px}.orcid-form{margin-top:8px}.input-group{display:flex;flex-direction:column;gap:4px}.input-label{font-size:.875rem;font-weight:500;color:#374151}.orcid-text-input{width:100%;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:1rem;outline:none;box-sizing:border-box}.orcid-text-input:focus{border-color:#3b82f6;box-shadow:0 0 0 2px #3b82f633}.orcid-text-input.invalid{border-color:#ef4444}.input-hint{font-size:.75rem;color:#6b7280}.error-msg{font-size:.75rem;color:#dc2626}.orcid-info{background:#f8f9fa;padding:12px;border-radius:6px;margin-top:20px;font-size:13px;display:flex;align-items:center;gap:10px;color:#4b5563;border:1px solid #e5e7eb}.info-link{color:#2563eb;text-decoration:underline}.dialog-actions{margin-top:24px;display:flex;justify-content:flex-end;gap:12px}.save-btn:disabled{opacity:.5;cursor:not-allowed}\n"] }]
        }], propDecorators: { currentOrcid: [{
                type: Input
            }], closed: [{
                type: Output
            }], dialogEl: [{
                type: ViewChild,
                args: ['dialogEl']
            }] } });

// phenopacket-loader.component.ts
class PhenopacketLoaderComponent {
    onIngest = input.required(...(ngDevMode ? [{ debugName: "onIngest" }] : /* istanbul ignore next */ []));
    isDragging = signal(false, ...(ngDevMode ? [{ debugName: "isDragging" }] : /* istanbul ignore next */ []));
    fileName = signal(null, ...(ngDevMode ? [{ debugName: "fileName" }] : /* istanbul ignore next */ []));
    errorMessage = signal(null, ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    phenopacketIngested = output();
    ingestError = output();
    onFileSelected(event) {
        const inputElement = event.target;
        if (inputElement.files && inputElement.files[0]) {
            this.processFile(inputElement.files[0]);
        }
    }
    onDragOver(event) {
        event.preventDefault();
        this.isDragging.set(true);
    }
    onDragLeave() {
        this.isDragging.set(false);
    }
    onDrop(event) {
        event.preventDefault();
        this.isDragging.set(false);
        if (event.dataTransfer?.files && event.dataTransfer.files[0]) {
            this.processFile(event.dataTransfer.files[0]);
        }
    }
    processFile(file) {
        if (!file.name.endsWith('.json')) {
            this.errorMessage.set('Invalid file type. Please upload a JSON phenopacket.');
            return;
        }
        this.fileName.set(file.name.toLowerCase());
        this.errorMessage.set(null);
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const jsonString = e.target?.result;
                // Quick local syntax validation sanity check
                JSON.parse(jsonString);
                // Execute the decoupled application callback handler seamlessly
                await this.onIngest()(jsonString);
            }
            catch (err) {
                this.errorMessage.set('Failed to process file contents. Verify structural validity.');
                this.fileName.set(null);
            }
        };
        reader.readAsText(file);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: PhenopacketLoaderComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: PhenopacketLoaderComponent, isStandalone: true, selector: "hpo-phenopacket-loader", inputs: { onIngest: { classPropertyName: "onIngest", publicName: "onIngest", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { phenopacketIngested: "phenopacketIngested", ingestError: "ingestError" }, ngImport: i0, template: "<div \n  class=\"drop-container\"\n  [class.drop-container--active]=\"isDragging()\"\n  (dragover)=\"onDragOver($event)\"\n  (dragleave)=\"onDragLeave()\"\n  (drop)=\"onDrop($event)\"\n>\n  <div class=\"drop-illustration\">\n    <i class=\"upload-icon\">\uD83D\uDCC4</i>\n    @if (fileName()) {\n      <p class=\"file-status\">Loaded: <code>{{ fileName() }}</code></p>\n    } @else {\n      <p>Drag and drop a Phenopacket file here, or click to browse.</p>\n    }\n  </div>\n\n  <button type=\"button\" (click)=\"fileInput.click()\">\n    Select Phenopacket Profile\n  </button>\n  \n  <input \n    #fileInput \n    type=\"file\" \n    accept=\".json\" \n    (change)=\"onFileSelected($event)\" \n    hidden \n  />\n</div>", styles: [".drop-container{--loader-bg: #ffffff;--loader-border-color: #cbd5e1;--loader-border-active: #3b82f6;--loader-text-primary: #1e293b;--loader-text-secondary: #64748b;--loader-success-bg: #f0fdf4;--loader-success-border: #4ade80;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2.5rem 2rem;border:2px dashed var(--loader-border-color);border-radius:12px;background-color:var(--loader-bg);cursor:pointer;transition:all .2s ease-in-out;text-align:center;min-height:200px;position:relative}.drop-container:hover{border-color:var(--loader-text-secondary);background-color:#f8fafc}.drop-container--active{border-color:var(--loader-border-active);background-color:#eff6ff;transform:scale(1.01)}.drop-container--active .upload-icon{transform:translateY(-4px);color:var(--loader-border-active)}.drop-container .drop-illustration{display:flex;flex-direction:column;align-items:center;gap:.75rem;margin-bottom:1.5rem;pointer-events:none}.drop-container .drop-illustration .upload-icon{font-size:2.5rem;transition:transform .2s ease}.drop-container .drop-illustration p{margin:0;font-size:1rem;color:var(--loader-text-primary);font-weight:500}.drop-container .drop-illustration .file-status{color:#16a34a}.drop-container .drop-illustration .file-status code{background-color:#e2e8f0;padding:.2rem .4rem;border-radius:4px;font-family:monospace;font-size:.9rem}.drop-container button{background-color:#3b82f6;color:#fff;border:none;padding:.625rem 1.25rem;font-size:.9rem;font-weight:600;border-radius:6px;cursor:pointer;transition:background-color .15s ease;box-shadow:0 1px 2px #0000000d}.drop-container button:hover{background-color:#2563eb}.drop-container button:active{background-color:#1d4ed8}.error-message{margin-top:1rem;padding:.75rem 1rem;background-color:#fef2f2;border:1px solid #fee2e2;border-radius:6px;color:#dc2626;font-size:.875rem;font-weight:500;text-align:left;width:100%;box-sizing:border-box}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: PhenopacketLoaderComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-phenopacket-loader', standalone: true, imports: [CommonModule], template: "<div \n  class=\"drop-container\"\n  [class.drop-container--active]=\"isDragging()\"\n  (dragover)=\"onDragOver($event)\"\n  (dragleave)=\"onDragLeave()\"\n  (drop)=\"onDrop($event)\"\n>\n  <div class=\"drop-illustration\">\n    <i class=\"upload-icon\">\uD83D\uDCC4</i>\n    @if (fileName()) {\n      <p class=\"file-status\">Loaded: <code>{{ fileName() }}</code></p>\n    } @else {\n      <p>Drag and drop a Phenopacket file here, or click to browse.</p>\n    }\n  </div>\n\n  <button type=\"button\" (click)=\"fileInput.click()\">\n    Select Phenopacket Profile\n  </button>\n  \n  <input \n    #fileInput \n    type=\"file\" \n    accept=\".json\" \n    (change)=\"onFileSelected($event)\" \n    hidden \n  />\n</div>", styles: [".drop-container{--loader-bg: #ffffff;--loader-border-color: #cbd5e1;--loader-border-active: #3b82f6;--loader-text-primary: #1e293b;--loader-text-secondary: #64748b;--loader-success-bg: #f0fdf4;--loader-success-border: #4ade80;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2.5rem 2rem;border:2px dashed var(--loader-border-color);border-radius:12px;background-color:var(--loader-bg);cursor:pointer;transition:all .2s ease-in-out;text-align:center;min-height:200px;position:relative}.drop-container:hover{border-color:var(--loader-text-secondary);background-color:#f8fafc}.drop-container--active{border-color:var(--loader-border-active);background-color:#eff6ff;transform:scale(1.01)}.drop-container--active .upload-icon{transform:translateY(-4px);color:var(--loader-border-active)}.drop-container .drop-illustration{display:flex;flex-direction:column;align-items:center;gap:.75rem;margin-bottom:1.5rem;pointer-events:none}.drop-container .drop-illustration .upload-icon{font-size:2.5rem;transition:transform .2s ease}.drop-container .drop-illustration p{margin:0;font-size:1rem;color:var(--loader-text-primary);font-weight:500}.drop-container .drop-illustration .file-status{color:#16a34a}.drop-container .drop-illustration .file-status code{background-color:#e2e8f0;padding:.2rem .4rem;border-radius:4px;font-family:monospace;font-size:.9rem}.drop-container button{background-color:#3b82f6;color:#fff;border:none;padding:.625rem 1.25rem;font-size:.9rem;font-weight:600;border-radius:6px;cursor:pointer;transition:background-color .15s ease;box-shadow:0 1px 2px #0000000d}.drop-container button:hover{background-color:#2563eb}.drop-container button:active{background-color:#1d4ed8}.error-message{margin-top:1rem;padding:.75rem 1rem;background-color:#fef2f2;border:1px solid #fee2e2;border-radius:6px;color:#dc2626;font-size:.875rem;font-weight:500;text-align:left;width:100%;box-sizing:border-box}\n"] }]
        }], propDecorators: { onIngest: [{ type: i0.Input, args: [{ isSignal: true, alias: "onIngest", required: true }] }], phenopacketIngested: [{ type: i0.Output, args: ["phenopacketIngested"] }], ingestError: [{ type: i0.Output, args: ["ingestError"] }] } });

/** Pure mapping for one exam. N/A (the default) adds nothing. */
function sonographyToAnnotations(entities, states, gestationalAge, ageForExcluded = true) {
    const out = [];
    for (const e of entities) {
        let term;
        let excluded = false;
        switch (states[e.anchor.hpoId] ?? 'na') {
            case 'low':
                term = e.low?.term;
                break;
            case 'high':
                term = e.high?.term;
                break;
            case 'normal':
                term = e.anchor;
                excluded = true;
                break;
        }
        if (!term)
            continue;
        const onsetString = excluded && !ageForExcluded ? undefined : gestationalAge;
        out.push({ termId: term.hpoId, label: term.hpoLabel, excluded, onsetString, modifiers: [] });
    }
    return out;
}
/** Annotations of several exams as one flat list, in the order the exams were added. */
function examsToAnnotations(entities, exams, ageForExcluded = true) {
    return exams.flatMap(x => sonographyToAnnotations(entities, x.states, x.gestationalAge, ageForExcluded));
}

const PERCENTILE = /^P(\d+(?:\.\d+)?)$/i;
function parseCutoff(cell, where) {
    const m = PERCENTILE.exec(cell);
    if (m) {
        const p = Number(m[1]);
        if (!(p > 0 && p < 100))
            throw new Error(`${where}: percentile must be between 0 and 100, got "${cell}"`);
        return { cutoff: p, kind: 'percentile' };
    }
    const v = Number(cell);
    if (!Number.isFinite(v) || v <= 0) {
        throw new Error(`${where}: cutoff must be "P<percentile>" or a positive ratio, got "${cell}"`);
    }
    return { cutoff: v, kind: 'ratio' };
}
function bound(id, label, cell, note, where) {
    if (!id)
        return undefined;
    if (!HPO_ID.test(id))
        throw new Error(`${where}: bad HPO id "${id}"`);
    if (!label)
        throw new Error(`${where}: missing label for ${id}`);
    return { term: { hpoId: id, hpoLabel: label }, ...parseCutoff(cell, where), ...(note ? { note } : {}) };
}
const HPO_ID = /^HP:\d{7}$/;
/** Builds and validates the entities. Throws with the row number and entity name on a bad row. */
function buildSonographyEntities(rows) {
    const out = [];
    const seenAnchors = new Set();
    rows.forEach((row, i) => {
        const where = `Sonography row ${i + 1} (${row[0]})`;
        const [entity, aId, aLabel, lId, lLabel, lCutoff, lNote, hId, hLabel, hCutoff, hNote, abbr] = row.map(s => (s.trim() === '-' ? '' : s.trim()));
        if (!HPO_ID.test(aId) || !aLabel)
            throw new Error(`${where}: bad anchor`);
        if (seenAnchors.has(aId))
            throw new Error(`${where}: duplicate anchor ${aId}`);
        seenAnchors.add(aId);
        const low = bound(lId, lLabel, lCutoff, lNote, where);
        const high = bound(hId, hLabel, hCutoff, hNote, where);
        if (!low && !high)
            throw new Error(`${where}: needs a low or a high term`);
        if (low && high && low.kind === high.kind && low.cutoff >= high.cutoff) {
            throw new Error(`${where}: low cutoff must be below high`);
        }
        if (low && high && low.term.hpoId === high.term.hpoId)
            throw new Error(`${where}: low and high term are identical`);
        out.push({
            entity,
            ...(abbr ? { abbreviation: abbr } : {}),
            anchor: { hpoId: aId, hpoLabel: aLabel },
            ...(low ? { low } : {}),
            ...(high ? { high } : {}),
        });
    });
    return out;
}
let cached;
/** HPO's recommended entities, built on first use so a typo can't break importing the library. */
function sonographyDefaults() {
    return (cached ??= buildSonographyEntities(ROWS));
}
// BEGIN GENERATED ROWS (from tools/sonography/sonography-defaults.tsv; do not edit by hand, edit the TSV and regenerate)
// prettier-ignore
const ROWS = [
    ["Fetal growth restriction", "HP:0001511", "Fetal growth restriction", "HP:0001511", "Fetal growth restriction", "P10", "-", "-", "-", "-", "-", "IUGR"],
    ["Biparietal diameter", "HP:6001417", "Abnormal biparietal diameter", "HP:0020259", "Decreased biparietal diameter", "P3", "2 SD below mean or P3", "HP:0020260", "Increased biparietal diameter", "P97", "2 SD above mean or P97", "BPD"],
    ["Fetal head circumference", "HP:0020305", "Abnormal fetal head circumference", "HP:0020306", "Decreased fetal head circumference", "P3", "2 SD below the mean or 3P", "HP:0020307", "Increased fetal head circumference", "P97", "2 SD above mean or 97P", "HC"],
    ["Fetal occipitofrontal diameter", "HP:0020297", "Abnormal occipitofrontal diameter", "HP:0020298", "Decreased occipitofrontal diameter", "P5", "-", "HP:0020299", "Increased occipitofrontal diameter", "P95", "-", "OFD"],
    ["Fetal femur length", "HP:6001418", "Abnormal fetal femur length", "HP:0011428", "Short fetal femur length", "P2.5", "Or < 0.9 of the length predicted from the biparietal diameter.", "-", "-", "-", "-", "FL"],
    ["Fetal abdominal circumference", "HP:0020303", "Abnormal fetal abdominal circumference", "HP:6000339", "Decreased fetal abdominal circumference", "P5", "-", "HP:0020304", "Increased fetal abdominal circumference", "P95", "-", "AC"],
    ["Fetal scapula length", "HP:0020408", "Reduced fetal scapula length", "HP:0020408", "Reduced fetal scapula length", "P5", "-", "-", "-", "-", "-", "SL"],
    ["Fetal clavicle length", "HP:0020409", "Reduced fetal clavicle length", "HP:0020409", "Reduced fetal clavicle length", "P5", "-", "-", "-", "-", "-", "CL"],
    ["Fetal femur length:biparietal diameter ratio", "HP:0020413", "Decreased fetal femur length:biparietal diameter ratio", "HP:0020413", "Decreased fetal femur length:biparietal diameter ratio", "0.376", "-", "-", "-", "-", "-", "FL:BDP"],
    ["Fetal rib length", "HP:0020423", "Decreased fetal rib length", "HP:0020423", "Decreased fetal rib length", "P5", "-", "-", "-", "-", "-", "RL"],
    ["Fetal humerus length", "HP:0011429", "Short fetal humerus length", "HP:0011429", "Short fetal humerus length", "P5", "A short humerus length is defined as a fetal humerus length below the 5th percentile for gestational age, or a ratio of observed-to-expected humeral length (based on biparietal diameter) of <0.90.", "-", "-", "-", "-", "HL"],
    ["Fetal femur/foot length ratio", "HP:0025663", "Reduced fetal femur/foot length ratio", "HP:0025663", "Reduced fetal femur/foot length ratio", "0.89", "-", "-", "-", "-", "-", "FL:foot ratio"],
    ["Fetal femur length:abdominal circumference ratio", "HP:0020412", "Decreased fetal femur length:abdominal circumference ratio", "HP:0020412", "Decreased fetal femur length:abdominal circumference ratio", "0.16", "-", "-", "-", "-", "-", "FL:AC ratio"],
    ["Fetal TC:AC ratio", "HP:0034226", "Decreased fetal thoracic circumference:abdominal circumference ratio", "HP:0034226", "Decreased fetal thoracic circumference:abdominal circumference ratio", "0.6", "-", "-", "-", "-", "-", "TC:AC ratio"],
    ["Fetal thoracic circumference", "HP:0020407", "Reduced fetal thoracic circumference", "HP:0020407", "Reduced fetal thoracic circumference", "P5", "-", "-", "-", "-", "-", "ThC"],
];
// END GENERATED ROWS

class HpoTwostepMiningComponent {
    config = input.required(...(ngDevMode ? [{ debugName: "config" }] : /* istanbul ignore next */ []));
    notificationService = inject(NotificationService);
    // Internal component state using signals
    currentStep = signal(1, ...(ngDevMode ? [{ debugName: "currentStep" }] : /* istanbul ignore next */ []));
    curatedSentences = signal([], ...(ngDevMode ? [{ debugName: "curatedSentences" }] : /* istanbul ignore next */ []));
    availableModifiers = signal([], ...(ngDevMode ? [{ debugName: "availableModifiers" }] : /* istanbul ignore next */ []));
    // Modern Outputs (Observable-like emitters without RxJS overhead)
    curationComplete = output();
    cancelled = output();
    errorOccurred = output();
    successOccurred = output();
    ngOnInit() {
        // Resolve modifiers on initialization using the input configuration
        this.config().availableModifiers()
            .then(modifiers => this.availableModifiers.set(modifiers))
            .catch(err => this.errorOccurred.emit(`Failed to load modifiers: ${err}`));
    }
    /**
     * Step 1 Callback: Ingests raw text annotations from the parser engine
     */
    handleMiningRequest(event) {
        this.config().mineTextProvider(event.text)
            .then((sentences) => event.callback(sentences))
            .catch((error) => event.callback(error?.message || 'Text mining execution failed.'));
    }
    onTextMiningSuccess(parsedSentences) {
        this.successOccurred.emit(`Parsed sentences: n=${parsedSentences.length}`);
        this.curatedSentences.set(parsedSentences);
        this.currentStep.set(2);
    }
    onTextMiningError(message) {
        this.errorOccurred.emit(`Ontology text mining parsing pipeline failed: ${message}.`);
    }
    /**
     * Step 2 Callback: Ingests final curated tokens to return to the backend database
     */
    onCurationComplete(finalSentences) {
        this.curationComplete.emit(finalSentences);
    }
    onSegmentsReplaced(event) {
        this.curatedSentences.update(all => all.map(s => s.start !== event.sentence.start
            ? s
            : {
                ...s,
                segments: [
                    ...s.segments.slice(0, event.segmentIndex),
                    ...event.newSegments,
                    ...s.segments.slice(event.segmentIndex + 1),
                ],
            }));
    }
    close() {
        this.cancelled.emit();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoTwostepMiningComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: HpoTwostepMiningComponent, isStandalone: true, selector: "lib-hpo-twostep-mining", inputs: { config: { classPropertyName: "config", publicName: "config", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { curationComplete: "curationComplete", cancelled: "cancelled", errorOccurred: "errorOccurred", successOccurred: "successOccurred" }, ngImport: i0, template: "<div class=\"hpo-twostep-container\">\n  @if (currentStep() === 1) {\n    <hpo-mining-workspace\n      (miningRequested)=\"handleMiningRequest($event)\"\n      (success)=\"onTextMiningSuccess($event)\"\n      (error)=\"onTextMiningError($event)\"\n      (cancel)=\"close()\">\n    </hpo-mining-workspace>\n  } @else if (currentStep() === 2) {\n     <hpo-polishing-workspace\n          [sentences]=\"curatedSentences()\"\n          [autocompleteProvider]=\"config().autocompleteProvider\"\n          [hierarchyProvider]=\"config().hierarchyProvider\"\n          [availableModifiers]=\"availableModifiers()\"\n          (segmentsReplaced)=\"onSegmentsReplaced($event)\"\n          (complete)=\"onCurationComplete($event)\"\n          (cancel)=\"close()\">\n        </hpo-polishing-workspace>\n  }\n</div>", styles: [".native-modal-container{background:#fff;width:100%;height:100%;border-radius:12px;border:1px solid #e2e8f0;border-top:3px solid #3f51b5;box-shadow:0 20px 25px -5px #0003;display:flex;flex-direction:column;overflow:hidden}.hpo-twostep-container{display:flex;flex-direction:column;flex:1;min-height:0}.modal-header{padding:1.25rem 2rem;min-height:0;border-bottom:1px solid #e5e7eb;display:flex;flex-direction:column;align-items:center}.modal-body{flex:1;min-height:0;padding:2rem;display:flex;flex-direction:column}.modal-footer{padding:1rem 1.5rem;background:#f9fafb;border-top:1px solid #e5e7eb;display:flex;justify-content:flex-end;gap:12px}hpo-mining-workspace,hpo-polishing-workspace{display:flex;flex-direction:column;width:100%;flex:1;min-height:0;box-sizing:border-box}\n"], dependencies: [{ kind: "component", type: HpoMiningComponent, selector: "hpo-mining-workspace", outputs: ["success", "error", "cancel", "miningRequested"] }, { kind: "component", type: HpoPolishingWorkspaceComponent, selector: "hpo-polishing-workspace", inputs: ["sentences", "availableModifiers", "hierarchyProvider", "autocompleteProvider"], outputs: ["segmentsReplaced", "complete", "cancel", "badgeMoved"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoTwostepMiningComponent, decorators: [{
            type: Component,
            args: [{ selector: 'lib-hpo-twostep-mining', standalone: true, imports: [
                        HpoMiningComponent,
                        HpoPolishingWorkspaceComponent,
                    ], template: "<div class=\"hpo-twostep-container\">\n  @if (currentStep() === 1) {\n    <hpo-mining-workspace\n      (miningRequested)=\"handleMiningRequest($event)\"\n      (success)=\"onTextMiningSuccess($event)\"\n      (error)=\"onTextMiningError($event)\"\n      (cancel)=\"close()\">\n    </hpo-mining-workspace>\n  } @else if (currentStep() === 2) {\n     <hpo-polishing-workspace\n          [sentences]=\"curatedSentences()\"\n          [autocompleteProvider]=\"config().autocompleteProvider\"\n          [hierarchyProvider]=\"config().hierarchyProvider\"\n          [availableModifiers]=\"availableModifiers()\"\n          (segmentsReplaced)=\"onSegmentsReplaced($event)\"\n          (complete)=\"onCurationComplete($event)\"\n          (cancel)=\"close()\">\n        </hpo-polishing-workspace>\n  }\n</div>", styles: [".native-modal-container{background:#fff;width:100%;height:100%;border-radius:12px;border:1px solid #e2e8f0;border-top:3px solid #3f51b5;box-shadow:0 20px 25px -5px #0003;display:flex;flex-direction:column;overflow:hidden}.hpo-twostep-container{display:flex;flex-direction:column;flex:1;min-height:0}.modal-header{padding:1.25rem 2rem;min-height:0;border-bottom:1px solid #e5e7eb;display:flex;flex-direction:column;align-items:center}.modal-body{flex:1;min-height:0;padding:2rem;display:flex;flex-direction:column}.modal-footer{padding:1rem 1.5rem;background:#f9fafb;border-top:1px solid #e5e7eb;display:flex;justify-content:flex-end;gap:12px}hpo-mining-workspace,hpo-polishing-workspace{display:flex;flex-direction:column;width:100%;flex:1;min-height:0;box-sizing:border-box}\n"] }]
        }], propDecorators: { config: [{ type: i0.Input, args: [{ isSignal: true, alias: "config", required: true }] }], curationComplete: [{ type: i0.Output, args: ["curationComplete"] }], cancelled: [{ type: i0.Output, args: ["cancelled"] }], errorOccurred: [{ type: i0.Output, args: ["errorOccurred"] }], successOccurred: [{ type: i0.Output, args: ["successOccurred"] }] } });

class DocumentButtonComponent {
    /** Tooltip / accessible title, e.g. "Show PMIDs" or "Edit Modes of Inheritance" */
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
    /** Visible text next to the icon, e.g. "PMIDs" or "MOI" */
    text = input('', ...(ngDevMode ? [{ debugName: "text" }] : /* istanbul ignore next */ []));
    clicked = output();
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: DocumentButtonComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: DocumentButtonComponent, isStandalone: true, selector: "hpo-document-button", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, text: { classPropertyName: "text", publicName: "text", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { clicked: "clicked" }, ngImport: i0, template: "<button class=\"btn-edit\" (click)=\"clicked.emit()\" [title]=\"label()\">\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"14\"\n    height=\"14\"\n    viewBox=\"0 0 24 24\"\n    fill=\"none\"\n    stroke=\"currentColor\"\n    stroke-width=\"2.5\"\n    stroke-linecap=\"round\"\n    stroke-linejoin=\"round\"\n  >\n    <path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"></path>\n    <polyline points=\"14 2 14 8 20 8\"></polyline>\n    <line x1=\"16\" y1=\"13\" x2=\"8\" y2=\"13\"></line>\n    <line x1=\"16\" y1=\"17\" x2=\"8\" y2=\"17\"></line>\n  </svg>\n  @if (text()) {\n    <span>{{ text() }}</span>\n  }\n</button>", styles: [".btn-edit{display:inline-flex;align-items:center;gap:4px;background-color:#f0f4f8;color:#06c;border:1px solid #cbd5e1;border-radius:4px;font-family:inherit;font-size:11px;font-weight:600;padding:3px 8px;cursor:pointer;white-space:nowrap;transition:all .1s ease}.btn-edit:hover{background-color:#06c;color:#fff;border-color:#06c}.btn-edit:active{transform:scale(.96)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: DocumentButtonComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-document-button', standalone: true, template: "<button class=\"btn-edit\" (click)=\"clicked.emit()\" [title]=\"label()\">\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"14\"\n    height=\"14\"\n    viewBox=\"0 0 24 24\"\n    fill=\"none\"\n    stroke=\"currentColor\"\n    stroke-width=\"2.5\"\n    stroke-linecap=\"round\"\n    stroke-linejoin=\"round\"\n  >\n    <path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"></path>\n    <polyline points=\"14 2 14 8 20 8\"></polyline>\n    <line x1=\"16\" y1=\"13\" x2=\"8\" y2=\"13\"></line>\n    <line x1=\"16\" y1=\"17\" x2=\"8\" y2=\"17\"></line>\n  </svg>\n  @if (text()) {\n    <span>{{ text() }}</span>\n  }\n</button>", styles: [".btn-edit{display:inline-flex;align-items:center;gap:4px;background-color:#f0f4f8;color:#06c;border:1px solid #cbd5e1;border-radius:4px;font-family:inherit;font-size:11px;font-weight:600;padding:3px 8px;cursor:pointer;white-space:nowrap;transition:all .1s ease}.btn-edit:hover{background-color:#06c;color:#fff;border-color:#06c}.btn-edit:active{transform:scale(.96)}\n"] }]
        }], propDecorators: { label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], text: [{ type: i0.Input, args: [{ isSignal: true, alias: "text", required: false }] }], clicked: [{ type: i0.Output, args: ["clicked"] }] } });

class ToastContainerComponent {
    notificationService = inject(NotificationService);
    popoverEl = viewChild.required('popoverEl');
    constructor() {
        effect(() => {
            const toasts = this.notificationService.toasts();
            const el = this.popoverEl()?.nativeElement;
            if (!el || toasts.length === 0)
                return;
            // Re-showing moves this popover to the top of the top-layer stack,
            // so a toast fired while a modal <dialog> is open still renders above it.
            if (el.matches(':popover-open')) {
                el.hidePopover();
            }
            el.showPopover();
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: ToastContainerComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: ToastContainerComponent, isStandalone: true, selector: "app-toast-container", viewQueries: [{ propertyName: "popoverEl", first: true, predicate: ["popoverEl"], descendants: true, isSignal: true }], ngImport: i0, template: `
    <div #popoverEl popover="manual" class="toast-stack">
      @for (toast of notificationService.toasts(); track toast.id) {
        <div class="toast" [class]="'toast-' + toast.kind">
          <span class="toast-message">{{ toast.message }}</span>
          <button class="toast-dismiss" (click)="notificationService.dismiss(toast.id)">
            {{ toast.dismissLabel }}
          </button>
        </div>
      }
    </div>
  `, isInline: true, styles: [".toast-stack{position:fixed;inset:auto 0 24px;margin:0 auto;width:max-content;max-width:90vw;border:none;padding:0;background:transparent;display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none}.toast{pointer-events:auto;display:flex;align-items:center;gap:12px;padding:10px 16px;border-radius:8px;color:#fff;font-size:.9rem;box-shadow:0 4px 12px #0003}.toast-error{background:#b00020}.toast-success{background:#2e7d32}.toast-warning{background:#b45309}.toast-dismiss{background:transparent;border:none;color:inherit;font-weight:600;text-decoration:underline;cursor:pointer}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: ToastContainerComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-toast-container', standalone: true, template: `
    <div #popoverEl popover="manual" class="toast-stack">
      @for (toast of notificationService.toasts(); track toast.id) {
        <div class="toast" [class]="'toast-' + toast.kind">
          <span class="toast-message">{{ toast.message }}</span>
          <button class="toast-dismiss" (click)="notificationService.dismiss(toast.id)">
            {{ toast.dismissLabel }}
          </button>
        </div>
      }
    </div>
  `, styles: [".toast-stack{position:fixed;inset:auto 0 24px;margin:0 auto;width:max-content;max-width:90vw;border:none;padding:0;background:transparent;display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none}.toast{pointer-events:auto;display:flex;align-items:center;gap:12px;padding:10px 16px;border-radius:8px;color:#fff;font-size:.9rem;box-shadow:0 4px 12px #0003}.toast-error{background:#b00020}.toast-success{background:#2e7d32}.toast-warning{background:#b45309}.toast-dismiss{background:transparent;border:none;color:inherit;font-weight:600;text-decoration:underline;cursor:pointer}\n"] }]
        }], ctorParameters: () => [], propDecorators: { popoverEl: [{ type: i0.ViewChild, args: ['popoverEl', { isSignal: true }] }] } });

/**
 * Enters a gestational age as weeks and days and turns it into the canonical string used by the
 * library, for example "G18w1d" (or "G18w" when days is 0).
 *
 * The bound value is null while the fields are empty or invalid. Gestational ages used before are
 * offered as one-click chips (they come from the shared AgeService).
 */
class HpoGestationalAgeInputComponent {
    /** The gestational age, e.g. "G18w1d". Null while the fields are empty or invalid. */
    value = model(null, ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    label = input('Gestational age', ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
    /** Offer the gestational ages used before as quick-pick chips. */
    showRecent = input(true, ...(ngDevMode ? [{ debugName: "showRecent" }] : /* istanbul ignore next */ []));
    /** Emitted when the user presses Enter in the weeks or days field. */
    entered = output();
    ageService = inject(AgeService);
    weeksEl = viewChild.required('weeksEl');
    maxWeeks = this.ageService.maxGestationalWeeks;
    weeks = signal('', ...(ngDevMode ? [{ debugName: "weeks" }] : /* istanbul ignore next */ []));
    days = signal('', ...(ngDevMode ? [{ debugName: "days" }] : /* istanbul ignore next */ []));
    recent = computed(() => (this.showRecent() ? this.ageService.gestationalTerms().slice(0, 8) : []), ...(ngDevMode ? [{ debugName: "recent" }] : /* istanbul ignore next */ []));
    result = computed(() => {
        const w = this.weeks().trim();
        const d = this.days().trim();
        if (!w && !d)
            return { value: null, error: null, warning: null };
        if (!w)
            return { value: null, error: 'Enter the weeks.', warning: null };
        const weeks = Number(w);
        const value = this.ageService.formatGestationalAge(weeks, d ? Number(d) : 0);
        if (value === null) {
            return {
                value: null,
                error: `Weeks must be a whole number from 1 to ${this.maxWeeks}, days from 0 to 6.`,
                warning: null,
            };
        }
        return { value, error: null, warning: weeks < 10 ? 'Unusually early for a sonographic measurement: please check.' : null };
    }, ...(ngDevMode ? [{ debugName: "result" }] : /* istanbul ignore next */ []));
    constructor() {
        // The parent can change the value (for example clear it). Mirror that into the two fields,
        // but not when the change came from the fields themselves.
        effect(() => {
            const v = this.value();
            if (v === untracked(() => this.result().value))
                return;
            const parts = v ? this.ageService.parseGestationalAge(v) : null;
            untracked(() => {
                this.weeks.set(parts ? String(parts.weeks) : '');
                this.days.set(parts && parts.days ? String(parts.days) : '');
            });
        });
    }
    onWeeks(ev) {
        this.weeks.set(ev.target.value);
        this.value.set(this.result().value);
    }
    onDays(ev) {
        this.days.set(ev.target.value);
        this.value.set(this.result().value);
    }
    pick(term) {
        const parts = this.ageService.parseGestationalAge(term);
        if (!parts)
            return;
        this.weeks.set(String(parts.weeks));
        this.days.set(parts.days ? String(parts.days) : '');
        this.value.set(this.result().value);
    }
    /** Moves keyboard focus to the weeks field and selects its content. */
    focus() {
        const el = this.weeksEl().nativeElement;
        el.focus();
        el.select();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoGestationalAgeInputComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: HpoGestationalAgeInputComponent, isStandalone: true, selector: "hpo-gestational-age-input", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, showRecent: { classPropertyName: "showRecent", publicName: "showRecent", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { value: "valueChange", entered: "entered" }, viewQueries: [{ propertyName: "weeksEl", first: true, predicate: ["weeksEl"], descendants: true, isSignal: true }], ngImport: i0, template: "<div class=\"gai\">\n  <span class=\"gai-label\">{{ label() }}</span>\n\n  <span class=\"gai-fields\" role=\"group\" [attr.aria-label]=\"label()\">\n    <input #weeksEl class=\"gai-num\" type=\"number\" inputmode=\"numeric\" min=\"1\" [attr.max]=\"maxWeeks\" step=\"1\"\n           aria-label=\"Weeks\" placeholder=\"wk\" autocomplete=\"off\"\n           [value]=\"weeks()\" (input)=\"onWeeks($event)\" (keydown.enter)=\"entered.emit()\">\n    <span class=\"gai-unit\">weeks</span>\n    <input class=\"gai-num\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"6\" step=\"1\"\n           aria-label=\"Days\" placeholder=\"d\" autocomplete=\"off\"\n           [value]=\"days()\" (input)=\"onDays($event)\" (keydown.enter)=\"entered.emit()\">\n    <span class=\"gai-unit\">days</span>\n  </span>\n\n  @if (result().value; as v) {\n    <span class=\"gai-canonical\" title=\"The value that will be recorded\">{{ v }}</span>\n  }\n  @if (result().error; as e) {\n    <span class=\"gai-error\" role=\"alert\">{{ e }}</span>\n  } @else if (result().warning; as w) {\n    <span class=\"gai-warning\">{{ w }}</span>\n  }\n\n  @if (recent().length) {\n    <span class=\"gai-recent\">\n      <span class=\"gai-recent-label\">Recent:</span>\n      @for (t of recent(); track t) {\n        <button type=\"button\" class=\"gai-chip\" [class.active]=\"value() === t\" (click)=\"pick(t)\">{{ t }}</button>\n      }\n    </span>\n  }\n</div>\n", styles: [".gai{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .75rem;font-size:13px}.gai-label{font-weight:600;color:#1f2937}.gai-fields{display:inline-flex;align-items:center;gap:.35rem}.gai-num{width:3.6rem;padding:.25rem .4rem;font:inherit;text-align:right;border:1px solid #d1d5db;border-radius:var(--hpo-radius, 6px)}.gai-num:focus{outline:2px solid var(--hpo-primary, #1e3a8a);outline-offset:-1px}.gai-unit{color:var(--hpo-cancel, #64748b)}.gai-canonical{padding:.1rem .45rem;border-radius:var(--hpo-radius, 6px);background:#eff6ff;color:var(--hpo-primary, #1e3a8a);font-variant-numeric:tabular-nums}.gai-error{color:#b91c1c}.gai-warning{color:#b45309}.gai-recent{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.3rem}.gai-recent-label{color:var(--hpo-cancel, #64748b)}.gai-chip{padding:.1rem .5rem;font:inherit;cursor:pointer;border-radius:999px;border:1px solid #d1d5db;background:#fff;color:#374151;transition:var(--hpo-transition, all .2s ease-in-out)}.gai-chip:hover{border-color:var(--hpo-primary, #1e3a8a);color:var(--hpo-primary, #1e3a8a)}.gai-chip.active{background:var(--hpo-primary, #1e3a8a);border-color:var(--hpo-primary, #1e3a8a);color:#fff}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoGestationalAgeInputComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-gestational-age-input', standalone: true, template: "<div class=\"gai\">\n  <span class=\"gai-label\">{{ label() }}</span>\n\n  <span class=\"gai-fields\" role=\"group\" [attr.aria-label]=\"label()\">\n    <input #weeksEl class=\"gai-num\" type=\"number\" inputmode=\"numeric\" min=\"1\" [attr.max]=\"maxWeeks\" step=\"1\"\n           aria-label=\"Weeks\" placeholder=\"wk\" autocomplete=\"off\"\n           [value]=\"weeks()\" (input)=\"onWeeks($event)\" (keydown.enter)=\"entered.emit()\">\n    <span class=\"gai-unit\">weeks</span>\n    <input class=\"gai-num\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"6\" step=\"1\"\n           aria-label=\"Days\" placeholder=\"d\" autocomplete=\"off\"\n           [value]=\"days()\" (input)=\"onDays($event)\" (keydown.enter)=\"entered.emit()\">\n    <span class=\"gai-unit\">days</span>\n  </span>\n\n  @if (result().value; as v) {\n    <span class=\"gai-canonical\" title=\"The value that will be recorded\">{{ v }}</span>\n  }\n  @if (result().error; as e) {\n    <span class=\"gai-error\" role=\"alert\">{{ e }}</span>\n  } @else if (result().warning; as w) {\n    <span class=\"gai-warning\">{{ w }}</span>\n  }\n\n  @if (recent().length) {\n    <span class=\"gai-recent\">\n      <span class=\"gai-recent-label\">Recent:</span>\n      @for (t of recent(); track t) {\n        <button type=\"button\" class=\"gai-chip\" [class.active]=\"value() === t\" (click)=\"pick(t)\">{{ t }}</button>\n      }\n    </span>\n  }\n</div>\n", styles: [".gai{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .75rem;font-size:13px}.gai-label{font-weight:600;color:#1f2937}.gai-fields{display:inline-flex;align-items:center;gap:.35rem}.gai-num{width:3.6rem;padding:.25rem .4rem;font:inherit;text-align:right;border:1px solid #d1d5db;border-radius:var(--hpo-radius, 6px)}.gai-num:focus{outline:2px solid var(--hpo-primary, #1e3a8a);outline-offset:-1px}.gai-unit{color:var(--hpo-cancel, #64748b)}.gai-canonical{padding:.1rem .45rem;border-radius:var(--hpo-radius, 6px);background:#eff6ff;color:var(--hpo-primary, #1e3a8a);font-variant-numeric:tabular-nums}.gai-error{color:#b91c1c}.gai-warning{color:#b45309}.gai-recent{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.3rem}.gai-recent-label{color:var(--hpo-cancel, #64748b)}.gai-chip{padding:.1rem .5rem;font:inherit;cursor:pointer;border-radius:999px;border:1px solid #d1d5db;background:#fff;color:#374151;transition:var(--hpo-transition, all .2s ease-in-out)}.gai-chip:hover{border-color:var(--hpo-primary, #1e3a8a);color:var(--hpo-primary, #1e3a8a)}.gai-chip.active{background:var(--hpo-primary, #1e3a8a);border-color:var(--hpo-primary, #1e3a8a);color:#fff}\n"] }]
        }], ctorParameters: () => [], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: i0.Output, args: ["valueChange"] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], showRecent: [{ type: i0.Input, args: [{ isSignal: true, alias: "showRecent", required: false }] }], entered: [{ type: i0.Output, args: ["entered"] }], weeksEl: [{ type: i0.ViewChild, args: ['weeksEl', { isSignal: true }] }] } });

class HpoSonographyDialogComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : /* istanbul ignore next */ []));
    /**
     * All annotations from Apply (every exam added, plus the one being edited), each with the
     * gestational age of its exam as `onsetString`. Undefined on cancel / Esc / backdrop.
     */
    done = output();
    options = [
        { value: 'low', text: 'Low' },
        { value: 'normal', text: 'Normal' },
        { value: 'high', text: 'High' },
        { value: 'na', text: 'N/A' },
    ];
    ageService = inject(AgeService);
    /** The tiles chosen for the exam being edited. */
    states = signal({}, ...(ngDevMode ? [{ debugName: "states" }] : /* istanbul ignore next */ []));
    /** Key of the threshold note currently expanded, e.g. "HP:0020410:low". */
    openNote = signal(null, ...(ngDevMode ? [{ debugName: "openNote" }] : /* istanbul ignore next */ []));
    /** Gestational age of the exam being edited. Starts from `data().gestationalAge`. */
    gestationalAge = linkedSignal(() => this.data().gestationalAge ?? null, ...(ngDevMode ? [{ debugName: "gestationalAge" }] : /* istanbul ignore next */ []));
    /** Exams already added with "Add exam". */
    committed = signal([], ...(ngDevMode ? [{ debugName: "committed" }] : /* istanbul ignore next */ []));
    requireAge = computed(() => this.data().requireGestationalAge ?? true, ...(ngDevMode ? [{ debugName: "requireAge" }] : /* istanbul ignore next */ []));
    ageForExcluded = computed(() => this.data().ageForExcluded ?? true, ...(ngDevMode ? [{ debugName: "ageForExcluded" }] : /* istanbul ignore next */ []));
    currentAnnotations = computed(() => sonographyToAnnotations(this.data().entities, this.states(), this.gestationalAge() ?? undefined, this.ageForExcluded()), ...(ngDevMode ? [{ debugName: "currentAnnotations" }] : /* istanbul ignore next */ []));
    committedAnnotations = computed(() => examsToAnnotations(this.data().entities, this.committed(), this.ageForExcluded()), ...(ngDevMode ? [{ debugName: "committedAnnotations" }] : /* istanbul ignore next */ []));
    allAnnotations = computed(() => [...this.committedAnnotations(), ...this.currentAnnotations()], ...(ngDevMode ? [{ debugName: "allAnnotations" }] : /* istanbul ignore next */ []));
    nObserved = computed(() => this.allAnnotations().filter(a => !a.excluded).length, ...(ngDevMode ? [{ debugName: "nObserved" }] : /* istanbul ignore next */ []));
    nExcluded = computed(() => this.allAnnotations().filter(a => a.excluded).length, ...(ngDevMode ? [{ debugName: "nExcluded" }] : /* istanbul ignore next */ []));
    /** One line per added exam, for the "Exams added" strip. */
    committedView = computed(() => this.committed().map(x => ({
        age: x.gestationalAge ?? 'no age',
        count: sonographyToAnnotations(this.data().entities, x.states, x.gestationalAge, this.ageForExcluded()).length,
    })), ...(ngDevMode ? [{ debugName: "committedView" }] : /* istanbul ignore next */ []));
    hasSelection = computed(() => this.currentAnnotations().length > 0, ...(ngDevMode ? [{ debugName: "hasSelection" }] : /* istanbul ignore next */ []));
    /** The exam being edited has findings but no gestational age, and one is required. */
    missingAge = computed(() => this.hasSelection() && this.requireAge() && !this.gestationalAge(), ...(ngDevMode ? [{ debugName: "missingAge" }] : /* istanbul ignore next */ []));
    dialogEl = viewChild.required('dlg');
    ageInput = viewChild.required(HpoGestationalAgeInputComponent);
    pending;
    emitted = false;
    /** Text typed in the search box. */
    query = signal('', ...(ngDevMode ? [{ debugName: "query" }] : /* istanbul ignore next */ []));
    constructor() {
        afterNextRender(() => this.dialogEl().nativeElement.showModal());
    }
    stateOf(e) {
        return this.states()[e.anchor.hpoId] ?? 'na';
    }
    set(e, s) {
        this.states.update(m => ({ ...m, [e.anchor.hpoId]: s }));
    }
    isDisabled(e, s) {
        return (s === 'low' && !e.low) || (s === 'high' && !e.high);
    }
    titleFor(e, s) {
        if (s === 'na')
            return 'No annotation will be added';
        const t = s === 'low' ? e.low?.term : s === 'high' ? e.high?.term : e.anchor;
        if (!t)
            return 'No such HPO term';
        return `${s === 'normal' ? 'Excluded' : 'Observed'}: ${t.hpoLabel} (${t.hpoId})`;
    }
    thresholdText(b, side) {
        const op = side === 'low' ? '<' : '>';
        return b.kind === 'percentile' ? `${op} ${ordinal(b.cutoff)}` : `${op} ${b.cutoff}`;
    }
    toggleNote(key) {
        this.openNote.update(k => (k === key ? null : key));
    }
    openAnchor(ev, e) {
        ev.preventDefault();
        void openExternalUrl(`https://hpo.jax.org/browse/term/${e.anchor.hpoId}`);
    }
    /** Enter in the age fields: move on to the first finding row. */
    focusFirstRow() {
        this.dialogEl().nativeElement
            .querySelector('.sono-table input[type="radio"]:not(:disabled)')?.focus();
    }
    /** Stores the exam being edited and clears the tiles for the next one. */
    commitCurrent() {
        this.committed.update(list => [...list, { gestationalAge: this.gestationalAge() ?? undefined, states: this.states() }]);
        this.states.set({});
    }
    /** Adds the current exam to the list and gets ready for the next one: tiles and age are cleared. */
    onAddExam() {
        if (!this.hasSelection() || this.missingAge())
            return;
        this.commitCurrent();
        this.gestationalAge.set(null);
        this.ageInput().focus();
    }
    onRemoveExam(index) {
        this.committed.update(list => list.filter((_, i) => i !== index));
    }
    onApply() {
        if (this.missingAge())
            return;
        if (this.hasSelection())
            this.commitCurrent();
        this.pending = examsToAnnotations(this.data().entities, this.committed(), this.ageForExcluded());
        // remember the ages so the app's other age pickers offer them too
        for (const x of this.committed()) {
            if (x.gestationalAge) {
                this.ageService.addSelectedTerm(x.gestationalAge);
                this.ageService.setLastApplied(x.gestationalAge);
            }
        }
        this.close();
    }
    close() { const d = this.dialogEl().nativeElement; if (d.open)
        d.close(); }
    onBackdropClick(ev) { if (ev.target === ev.currentTarget)
        this.close(); }
    /** Single emission point: Apply, Cancel, Esc and backdrop all land here. */
    onNativeClose() {
        if (this.emitted)
            return;
        this.emitted = true;
        this.done.emit(this.pending);
    }
    /** Entities matching the query in the entity name, abbreviation, or any of its HPO labels. */
    visibleEntities = computed(() => {
        const q = this.query().trim().toLowerCase();
        const all = this.data().entities;
        if (!q)
            return all;
        return all.filter(e => [e.entity, e.abbreviation, e.anchor.hpoLabel, e.low?.term.hpoLabel, e.high?.term.hpoLabel]
            .some(s => s?.toLowerCase().includes(q)));
    }, ...(ngDevMode ? [{ debugName: "visibleEntities" }] : /* istanbul ignore next */ []));
    onQuery(ev) {
        this.query.set(ev.target.value);
        this.openNote.set(null); // a note row for a hidden entity would look orphaned
    }
    clearQuery() { this.query.set(''); }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoSonographyDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.17", type: HpoSonographyDialogComponent, isStandalone: true, selector: "hpo-sonography-dialog", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { done: "done" }, viewQueries: [{ propertyName: "dialogEl", first: true, predicate: ["dlg"], descendants: true, isSignal: true }, { propertyName: "ageInput", first: true, predicate: HpoGestationalAgeInputComponent, descendants: true, isSignal: true }], ngImport: i0, template: "<dialog #dlg class=\"compact-dialog-overlay sono-dialog\"\n        (close)=\"onNativeClose()\" (click)=\"onBackdropClick($event)\">\n  <div class=\"sono-shell\">\n    <h2 class=\"dialog-title\">Prenatal sonography measurements</h2>\n\n    <div class=\"sono-exam\">\n      <hpo-gestational-age-input\n        label=\"Exam gestational age\"\n        [(value)]=\"gestationalAge\"\n        (entered)=\"focusFirstRow()\" />\n\n      @if (committedView().length) {\n        <div class=\"sono-committed\" aria-label=\"Exams added\">\n          <span class=\"sono-committed-label\">Exams added:</span>\n          @for (x of committedView(); track $index) {\n            <span class=\"exam-chip\">\n              {{ x.age }} ({{ x.count }} {{ x.count === 1 ? 'finding' : 'findings' }})\n              <button type=\"button\" class=\"exam-remove\" [attr.aria-label]=\"'Remove exam ' + x.age\"\n                      (click)=\"onRemoveExam($index)\">\n                <app-icon name=\"close\" [size]=\"12\" />\n              </button>\n            </span>\n          }\n        </div>\n      }\n    </div>\n\n        <div class=\"sono-search\">\n      <input type=\"search\" placeholder=\"Search measurement or abbreviation (FL, ThC\u2026)\"\n             aria-label=\"Search measurements\"\n             [value]=\"query()\" (input)=\"onQuery($event)\"\n             (keydown.enter)=\"focusFirstRow()\" (keydown.escape)=\"clearQuery(); $event.stopPropagation()\">\n      @if (query()) {\n        <span class=\"sono-count\">{{ visibleEntities().length }} of {{ data().entities.length }}</span>\n      }\n    </div>\n\n    <div class=\"sono-scroll\">\n      <table class=\"sono-table\">\n        <thead>\n          <tr><th>Entity</th><th>Low</th><th>High</th><th>Finding</th></tr>\n        </thead>\n        <tbody>\n          @for (e of visibleEntities(); track e.anchor.hpoId) {\n            <tr>\n             <td class=\"entity\">\n                <a href=\"#\" (click)=\"openAnchor($event, e)\"\n                  [title]=\"e.anchor.hpoLabel + ' (' + e.anchor.hpoId + ') \u2013 opens HPO'\">{{ e.entity }}</a>\n                @if (e.abbreviation) {\n                  <span class=\"abbr\">({{ e.abbreviation }})</span>\n                }\n              </td>\n\n              <td class=\"thr\">\n                @if (e.low; as b) {\n                  {{ thresholdText(b, 'low') }}\n                  @if (b.note) {\n                    <button type=\"button\" class=\"info-btn\" aria-label=\"More information\"\n                            [attr.aria-expanded]=\"openNote() === e.anchor.hpoId + ':low'\"\n                            (click)=\"toggleNote(e.anchor.hpoId + ':low')\">\n                      <app-icon name=\"info\" [size]=\"14\" />\n                    </button>\n                  }\n                } @else { <span class=\"none\">\u2014</span> }\n              </td>\n\n              <td class=\"thr\">\n                @if (e.high; as b) {\n                  {{ thresholdText(b, 'high') }}\n                  @if (b.note) {\n                    <button type=\"button\" class=\"info-btn\" aria-label=\"More information\"\n                            [attr.aria-expanded]=\"openNote() === e.anchor.hpoId + ':high'\"\n                            (click)=\"toggleNote(e.anchor.hpoId + ':high')\">\n                      <app-icon name=\"info\" [size]=\"14\" />\n                    </button>\n                  }\n                } @else { <span class=\"none\">\u2014</span> }\n              </td>\n\n              <td>\n                <div class=\"sono-segments\" role=\"radiogroup\" [attr.aria-label]=\"e.entity\">\n                  @for (o of options; track o.value) {\n                    <label class=\"sono-seg\" [attr.data-state]=\"o.value\"\n                           [class.selected]=\"stateOf(e) === o.value\"\n                           [class.disabled]=\"isDisabled(e, o.value)\"\n                           [title]=\"titleFor(e, o.value)\">\n                      <input type=\"radio\" [name]=\"e.anchor.hpoId\" [value]=\"o.value\"\n                             [checked]=\"stateOf(e) === o.value\"\n                             [disabled]=\"isDisabled(e, o.value)\"\n                             (change)=\"set(e, o.value)\">\n                      {{ o.text }}\n                    </label>\n                  }\n                </div>\n              </td>\n            </tr>\n\n            @if (openNote() === e.anchor.hpoId + ':low') {\n              <tr class=\"note-row\"><td colspan=\"4\"><b>Low:</b> {{ e.low?.note }}</td></tr>\n            }\n            @if (openNote() === e.anchor.hpoId + ':high') {\n              <tr class=\"note-row\"><td colspan=\"4\"><b>High:</b> {{ e.high?.note }}</td></tr>\n            }\n          }\n          @empty {\n            <tr><td colspan=\"4\" class=\"sono-empty\">No measurement matches \u201C{{ query() }}\u201D.</td></tr>\n          }\n        </tbody>\n      </table>\n    </div>\n\n    <div class=\"sono-footer\">\n      <span class=\"sono-summary\">{{ nObserved() }} observed \u00B7 {{ nExcluded() }} excluded</span>\n      @if (missingAge()) {\n        <span class=\"sono-hint\" role=\"status\">Enter a gestational age to add or apply.</span>\n      }\n      <button type=\"button\" class=\"btn-outline-cancel\" (click)=\"close()\">Cancel</button>\n      <button type=\"button\" class=\"btn-outline-primary\" [disabled]=\"!hasSelection() || missingAge()\"\n              title=\"Keep these findings under this age and start another exam\"\n              (click)=\"onAddExam()\">Add exam</button>\n      <button type=\"button\" class=\"btn-outline-primary sono-apply\" [disabled]=\"missingAge()\"\n              (click)=\"onApply()\">Apply</button>\n    </div>\n  </div>\n</dialog>\n", styles: [".sono-dialog{padding:1px;width:min(760px,95vw);max-height:90vh;overflow:hidden}.sono-shell{display:flex;flex-direction:column;max-height:90vh;padding-bottom:.75rem}.sono-exam{flex:0 0 auto;padding:.5rem 1rem .75rem;border-bottom:1px solid #e5e7eb;display:grid;gap:.5rem}.sono-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:0 1rem}.sono-footer{flex:0 0 auto}.sono-table{width:100%;border-collapse:collapse;font-size:13px}.sono-table th{position:sticky;top:0;background:#fff;text-align:left;padding:.5rem .4rem;border-bottom:1px solid #e5e7eb;z-index:1}.sono-table td{padding:.3rem .4rem;border-bottom:1px solid #f1f5f9;vertical-align:middle}.sono-table .entity a{color:var(--hpo-primary, #1e3a8a);text-decoration:none}.sono-table .entity a:hover{text-decoration:underline}.sono-table .thr{white-space:nowrap;font-variant-numeric:tabular-nums}.sono-table .none{color:var(--hpo-disabled-text, #94a3b8)}.sono-table .note-row td{background:#f8fafc;color:#475569;font-size:12px;padding:.4rem .8rem}.info-btn{border:0;background:none;padding:0 0 0 4px;cursor:pointer;color:var(--hpo-cancel, #64748b);vertical-align:middle}.info-btn:hover{color:var(--hpo-primary, #1e3a8a)}.sono-segments{display:inline-flex;border:1px solid #d1d5db;border-radius:var(--hpo-radius, 6px);overflow:hidden}.sono-seg{padding:.25rem .65rem;font-size:12px;cursor:pointer;-webkit-user-select:none;user-select:none;border-left:1px solid #e5e7eb;transition:var(--hpo-transition, all .2s ease-in-out)}.sono-seg:first-child{border-left:0}.sono-seg input{position:absolute;opacity:0;pointer-events:none}.sono-seg:focus-within{outline:2px solid var(--hpo-primary, #1e3a8a);outline-offset:-2px}.sono-seg.disabled{background:var(--hpo-disabled-bg, #e2e8f0);color:var(--hpo-disabled-text, #94a3b8);cursor:not-allowed}.sono-seg.selected{color:#fff;background:var(--hpo-cancel, #64748b)}.sono-seg.selected[data-state=low]{background:#2563eb}.sono-seg.selected[data-state=normal]{background:#15803d}.sono-seg.selected[data-state=high]{background:#c2410c}.sono-summary{margin-right:auto;font-size:12px;color:var(--hpo-cancel, #64748b)}.sono-table .abbr{margin-left:.35em;color:var(--hpo-cancel, #64748b);font-size:12px}.sono-committed{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem;font-size:12px}.sono-committed-label{color:var(--hpo-cancel, #64748b)}.exam-chip{display:inline-flex;align-items:center;gap:.3rem;padding:.1rem .2rem .1rem .55rem;border-radius:999px;background:#eff6ff;color:var(--hpo-primary, #1e3a8a);font-variant-numeric:tabular-nums}.exam-remove{display:inline-flex;border:0;background:none;padding:2px;cursor:pointer;color:inherit;border-radius:50%}.exam-remove:hover{background:#1e3a8a1f}.sono-hint{font-size:12px;color:#b45309}.sono-apply{background-color:var(--hpo-primary, #1e3a8a);color:#fff}.sono-apply:hover:not(:disabled){background-color:var(--hpo-primary-hover, #172554);color:#fff}.sono-search{flex:0 0 auto;padding:.5rem 1rem .25rem;display:flex;align-items:center;gap:.75rem}.sono-search input{flex:1;padding:.35rem .6rem;border:1px solid #d1d5db;border-radius:var(--hpo-radius, 6px);font:inherit;font-size:13px}.sono-count{font-size:12px;color:var(--hpo-cancel, #64748b);white-space:nowrap}.sono-empty{text-align:center;color:var(--hpo-disabled-text, #94a3b8);padding:1rem}\n"], dependencies: [{ kind: "component", type: IconComponent, selector: "app-icon", inputs: ["name", "size"] }, { kind: "component", type: HpoGestationalAgeInputComponent, selector: "hpo-gestational-age-input", inputs: ["value", "label", "showRecent"], outputs: ["valueChange", "entered"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.17", ngImport: i0, type: HpoSonographyDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hpo-sonography-dialog', standalone: true, imports: [IconComponent, HpoGestationalAgeInputComponent], template: "<dialog #dlg class=\"compact-dialog-overlay sono-dialog\"\n        (close)=\"onNativeClose()\" (click)=\"onBackdropClick($event)\">\n  <div class=\"sono-shell\">\n    <h2 class=\"dialog-title\">Prenatal sonography measurements</h2>\n\n    <div class=\"sono-exam\">\n      <hpo-gestational-age-input\n        label=\"Exam gestational age\"\n        [(value)]=\"gestationalAge\"\n        (entered)=\"focusFirstRow()\" />\n\n      @if (committedView().length) {\n        <div class=\"sono-committed\" aria-label=\"Exams added\">\n          <span class=\"sono-committed-label\">Exams added:</span>\n          @for (x of committedView(); track $index) {\n            <span class=\"exam-chip\">\n              {{ x.age }} ({{ x.count }} {{ x.count === 1 ? 'finding' : 'findings' }})\n              <button type=\"button\" class=\"exam-remove\" [attr.aria-label]=\"'Remove exam ' + x.age\"\n                      (click)=\"onRemoveExam($index)\">\n                <app-icon name=\"close\" [size]=\"12\" />\n              </button>\n            </span>\n          }\n        </div>\n      }\n    </div>\n\n        <div class=\"sono-search\">\n      <input type=\"search\" placeholder=\"Search measurement or abbreviation (FL, ThC\u2026)\"\n             aria-label=\"Search measurements\"\n             [value]=\"query()\" (input)=\"onQuery($event)\"\n             (keydown.enter)=\"focusFirstRow()\" (keydown.escape)=\"clearQuery(); $event.stopPropagation()\">\n      @if (query()) {\n        <span class=\"sono-count\">{{ visibleEntities().length }} of {{ data().entities.length }}</span>\n      }\n    </div>\n\n    <div class=\"sono-scroll\">\n      <table class=\"sono-table\">\n        <thead>\n          <tr><th>Entity</th><th>Low</th><th>High</th><th>Finding</th></tr>\n        </thead>\n        <tbody>\n          @for (e of visibleEntities(); track e.anchor.hpoId) {\n            <tr>\n             <td class=\"entity\">\n                <a href=\"#\" (click)=\"openAnchor($event, e)\"\n                  [title]=\"e.anchor.hpoLabel + ' (' + e.anchor.hpoId + ') \u2013 opens HPO'\">{{ e.entity }}</a>\n                @if (e.abbreviation) {\n                  <span class=\"abbr\">({{ e.abbreviation }})</span>\n                }\n              </td>\n\n              <td class=\"thr\">\n                @if (e.low; as b) {\n                  {{ thresholdText(b, 'low') }}\n                  @if (b.note) {\n                    <button type=\"button\" class=\"info-btn\" aria-label=\"More information\"\n                            [attr.aria-expanded]=\"openNote() === e.anchor.hpoId + ':low'\"\n                            (click)=\"toggleNote(e.anchor.hpoId + ':low')\">\n                      <app-icon name=\"info\" [size]=\"14\" />\n                    </button>\n                  }\n                } @else { <span class=\"none\">\u2014</span> }\n              </td>\n\n              <td class=\"thr\">\n                @if (e.high; as b) {\n                  {{ thresholdText(b, 'high') }}\n                  @if (b.note) {\n                    <button type=\"button\" class=\"info-btn\" aria-label=\"More information\"\n                            [attr.aria-expanded]=\"openNote() === e.anchor.hpoId + ':high'\"\n                            (click)=\"toggleNote(e.anchor.hpoId + ':high')\">\n                      <app-icon name=\"info\" [size]=\"14\" />\n                    </button>\n                  }\n                } @else { <span class=\"none\">\u2014</span> }\n              </td>\n\n              <td>\n                <div class=\"sono-segments\" role=\"radiogroup\" [attr.aria-label]=\"e.entity\">\n                  @for (o of options; track o.value) {\n                    <label class=\"sono-seg\" [attr.data-state]=\"o.value\"\n                           [class.selected]=\"stateOf(e) === o.value\"\n                           [class.disabled]=\"isDisabled(e, o.value)\"\n                           [title]=\"titleFor(e, o.value)\">\n                      <input type=\"radio\" [name]=\"e.anchor.hpoId\" [value]=\"o.value\"\n                             [checked]=\"stateOf(e) === o.value\"\n                             [disabled]=\"isDisabled(e, o.value)\"\n                             (change)=\"set(e, o.value)\">\n                      {{ o.text }}\n                    </label>\n                  }\n                </div>\n              </td>\n            </tr>\n\n            @if (openNote() === e.anchor.hpoId + ':low') {\n              <tr class=\"note-row\"><td colspan=\"4\"><b>Low:</b> {{ e.low?.note }}</td></tr>\n            }\n            @if (openNote() === e.anchor.hpoId + ':high') {\n              <tr class=\"note-row\"><td colspan=\"4\"><b>High:</b> {{ e.high?.note }}</td></tr>\n            }\n          }\n          @empty {\n            <tr><td colspan=\"4\" class=\"sono-empty\">No measurement matches \u201C{{ query() }}\u201D.</td></tr>\n          }\n        </tbody>\n      </table>\n    </div>\n\n    <div class=\"sono-footer\">\n      <span class=\"sono-summary\">{{ nObserved() }} observed \u00B7 {{ nExcluded() }} excluded</span>\n      @if (missingAge()) {\n        <span class=\"sono-hint\" role=\"status\">Enter a gestational age to add or apply.</span>\n      }\n      <button type=\"button\" class=\"btn-outline-cancel\" (click)=\"close()\">Cancel</button>\n      <button type=\"button\" class=\"btn-outline-primary\" [disabled]=\"!hasSelection() || missingAge()\"\n              title=\"Keep these findings under this age and start another exam\"\n              (click)=\"onAddExam()\">Add exam</button>\n      <button type=\"button\" class=\"btn-outline-primary sono-apply\" [disabled]=\"missingAge()\"\n              (click)=\"onApply()\">Apply</button>\n    </div>\n  </div>\n</dialog>\n", styles: [".sono-dialog{padding:1px;width:min(760px,95vw);max-height:90vh;overflow:hidden}.sono-shell{display:flex;flex-direction:column;max-height:90vh;padding-bottom:.75rem}.sono-exam{flex:0 0 auto;padding:.5rem 1rem .75rem;border-bottom:1px solid #e5e7eb;display:grid;gap:.5rem}.sono-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:0 1rem}.sono-footer{flex:0 0 auto}.sono-table{width:100%;border-collapse:collapse;font-size:13px}.sono-table th{position:sticky;top:0;background:#fff;text-align:left;padding:.5rem .4rem;border-bottom:1px solid #e5e7eb;z-index:1}.sono-table td{padding:.3rem .4rem;border-bottom:1px solid #f1f5f9;vertical-align:middle}.sono-table .entity a{color:var(--hpo-primary, #1e3a8a);text-decoration:none}.sono-table .entity a:hover{text-decoration:underline}.sono-table .thr{white-space:nowrap;font-variant-numeric:tabular-nums}.sono-table .none{color:var(--hpo-disabled-text, #94a3b8)}.sono-table .note-row td{background:#f8fafc;color:#475569;font-size:12px;padding:.4rem .8rem}.info-btn{border:0;background:none;padding:0 0 0 4px;cursor:pointer;color:var(--hpo-cancel, #64748b);vertical-align:middle}.info-btn:hover{color:var(--hpo-primary, #1e3a8a)}.sono-segments{display:inline-flex;border:1px solid #d1d5db;border-radius:var(--hpo-radius, 6px);overflow:hidden}.sono-seg{padding:.25rem .65rem;font-size:12px;cursor:pointer;-webkit-user-select:none;user-select:none;border-left:1px solid #e5e7eb;transition:var(--hpo-transition, all .2s ease-in-out)}.sono-seg:first-child{border-left:0}.sono-seg input{position:absolute;opacity:0;pointer-events:none}.sono-seg:focus-within{outline:2px solid var(--hpo-primary, #1e3a8a);outline-offset:-2px}.sono-seg.disabled{background:var(--hpo-disabled-bg, #e2e8f0);color:var(--hpo-disabled-text, #94a3b8);cursor:not-allowed}.sono-seg.selected{color:#fff;background:var(--hpo-cancel, #64748b)}.sono-seg.selected[data-state=low]{background:#2563eb}.sono-seg.selected[data-state=normal]{background:#15803d}.sono-seg.selected[data-state=high]{background:#c2410c}.sono-summary{margin-right:auto;font-size:12px;color:var(--hpo-cancel, #64748b)}.sono-table .abbr{margin-left:.35em;color:var(--hpo-cancel, #64748b);font-size:12px}.sono-committed{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem;font-size:12px}.sono-committed-label{color:var(--hpo-cancel, #64748b)}.exam-chip{display:inline-flex;align-items:center;gap:.3rem;padding:.1rem .2rem .1rem .55rem;border-radius:999px;background:#eff6ff;color:var(--hpo-primary, #1e3a8a);font-variant-numeric:tabular-nums}.exam-remove{display:inline-flex;border:0;background:none;padding:2px;cursor:pointer;color:inherit;border-radius:50%}.exam-remove:hover{background:#1e3a8a1f}.sono-hint{font-size:12px;color:#b45309}.sono-apply{background-color:var(--hpo-primary, #1e3a8a);color:#fff}.sono-apply:hover:not(:disabled){background-color:var(--hpo-primary-hover, #172554);color:#fff}.sono-search{flex:0 0 auto;padding:.5rem 1rem .25rem;display:flex;align-items:center;gap:.75rem}.sono-search input{flex:1;padding:.35rem .6rem;border:1px solid #d1d5db;border-radius:var(--hpo-radius, 6px);font:inherit;font-size:13px}.sono-count{font-size:12px;color:var(--hpo-cancel, #64748b);white-space:nowrap}.sono-empty{text-align:center;color:var(--hpo-disabled-text, #94a3b8);padding:1rem}\n"] }]
        }], ctorParameters: () => [], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], done: [{ type: i0.Output, args: ["done"] }], dialogEl: [{ type: i0.ViewChild, args: ['dlg', { isSignal: true }] }], ageInput: [{ type: i0.ViewChild, args: [i0.forwardRef(() => HpoGestationalAgeInputComponent), { isSignal: true }] }] } });
function ordinal(n) {
    const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

/*
 * Public API of ng-hpo-uikit
 */
/* services */

/**
 * Generated bundle index. Do not edit.
 */

export { AgeService, DocumentButtonComponent, FooterComponent, HelpButtonComponent, HpoAgeSelectorComponent, HpoAgeSelectorDialogComponent, HpoGestationalAgeInputComponent, HpoMiningComponent, HpoModifierComponent, HpoPolishRowComponent, HpoPolishingWorkspaceComponent, HpoSonographyDialogComponent, HpoTwostepMiningComponent, IconComponent, LoadOntologyComponent, ModifierSelectorComponent, NotificationService, OntologyAutocompleteComponent, OrcidDialogComponent, PhenopacketLoaderComponent, TextMiningContainerComponent, ToastContainerComponent, buildSonographyEntities, examsToAnnotations, sonographyDefaults, sonographyToAnnotations, ui_from_fenominal };
//# sourceMappingURL=ng-hpo-uikit.mjs.map

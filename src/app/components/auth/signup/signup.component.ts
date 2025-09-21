import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {
  registerForm!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.toastr.warning('يرجى ملء جميع الحقول بشكل صحيح.', '⚠️ تنبيه');
      return;
    }

    const signupData = {
      name: this.registerForm.get('name')?.value,
      email: this.registerForm.get('email')?.value,
      phoneNumber: this.registerForm.get('phone')?.value,
      password: this.registerForm.get('password')?.value,
    };

    this.authService.signup(signupData).subscribe({
      next: (res) => {
  const signupData = {
    name: this.registerForm.get('name')?.value,
    email: this.registerForm.get('email')?.value,
    password: this.registerForm.get('password')?.value,
  };
  localStorage.setItem('userData', JSON.stringify(signupData));

  this.toastr.success('تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن.', '✅ نجاح');
  this.router.navigate(['/login']);
},

      error: (err) => {
        const message = err?.error?.message?.toLowerCase() || '';

        if (message.includes('email') || message.includes('البريد الإلكتروني')) {
          this.toastr.error('هذا البريد الإلكتروني مستخدم من قبل. يرجى استخدام بريد آخر.', '❌ خطأ');
        } else if (message.includes('phone') || message.includes('رقم الهاتف')) {
          this.toastr.error('رقم الهاتف مستخدم من قبل. يرجى استخدام رقم مختلف.', '❌ خطأ');
        } else if (message.includes('validation')) {
          this.toastr.warning('يرجى التأكد من صحة البيانات المدخلة.', '⚠️ تنبيه');
        } else {
          this.toastr.error('حدث خطأ غير متوقع. حاول مرة أخرى لاحقًا.', '❌ خطأ');
        }
      }
    });
  }
}

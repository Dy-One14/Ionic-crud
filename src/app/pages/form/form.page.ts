import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { ApiService, Mahasiswa } from '../../services/api.service';
@Component({
selector: 'app-form',
standalone: true,
imports: [CommonModule, FormsModule, IonicModule],
templateUrl: './form.page.html',
styleUrls: ['./form.page.scss'],
})
export class FormPage implements OnInit {
mode: 'add' | 'edit' = 'add';
id?: number;
formData: Mahasiswa = {
nama: '',
nim: '',
jurusan: ''
};
constructor(
private route: ActivatedRoute,
private api: ApiService,
private navCtrl: NavController,
private toastCtrl: ToastController
) {}
ngOnInit() {
this.route.queryParams.subscribe(params => {
if (params['id']) {
this.mode = 'edit';
this.id = +params['id'];
this.loadData(this.id);
} else {
this.mode = 'add';
}
});
}
loadData(id: number) {
this.api.getMahasiswaById(id).subscribe((res: Mahasiswa) => {
this.formData = {
id: res.id,
nama: res.nama,
nim: res.nim,
jurusan: res.jurusan,
};
});
}
submitForm() {
if (this.mode === 'add') {
this.api.addMahasiswa(this.formData).subscribe(async () => {
await this.showToast('Data berhasil ditambahkan');
this.navCtrl.back();
});
} else {
this.api.updateMahasiswa(this.id!, this.formData).subscribe(async () => {
await this.showToast('Data berhasil diupdate');
this.navCtrl.back();
});
}
}
async showToast(msg: string) {
const toast = await this.toastCtrl.create({
message: msg,
duration: 2000,position: 'bottom',
});
await toast.present();
}
}

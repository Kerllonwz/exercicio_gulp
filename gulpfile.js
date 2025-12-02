const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');

// ===========================
// TAREFA 1: Compilar SASS
// ===========================
function compileSass() {
    return gulp
        .src('scss/**/*.scss')
        .pipe(sass({
            outputStyle: 'compressed'
        }).on('error', sass.logError))
        .pipe(rename({
            dirname: 'dist/css'
        }))
        .pipe(gulp.dest('.'));
}

// ===========================
// TAREFA 2: Comprimir Imagens
// ===========================
function compressImages() {
    return gulp
        .src('images/**/*.{jpg,jpeg,png,gif,svg}')
        .pipe(imagemin([
            imagemin.mozjpeg({ quality: 75, progressive: true }),
            imagemin.optipng({ optimizationLevel: 5 }),
            imagemin.svgo({
                plugins: [
                    { removeViewBox: true },
                    { cleanupIDs: false }
                ]
            })
        ]))
        .pipe(gulp.dest('dist/images'));
}

// ===========================
// TAREFA 3: Minificar JavaScript
// ===========================
function minifyJs() {
    return gulp
        .src('js/**/*.js')
        .pipe(uglify())
        .pipe(rename({
            suffix: '.min'
        }))
        .pipe(gulp.dest('dist/js'));
}

// ===========================
// TAREFA 4: Watch (Monitoramento)
// ===========================
function watch() {
    gulp.watch('scss/**/*.scss', compileSass);
    gulp.watch('images/**/*.{jpg,jpeg,png,gif,svg}', compressImages);
    gulp.watch('js/**/*.js', minifyJs);
    console.log('👀 Monitorando arquivos para mudanças...');
}

// ===========================
// TAREFA 5: Build (Executar todas)
// ===========================
function build() {
    return gulp.series(compileSass, compressImages, minifyJs)();
}

// ===========================
// TAREFAS EXPORTADAS
// ===========================
exports.sass = compileSass;
exports.images = compressImages;
exports.js = minifyJs;
exports.watch = watch;
exports.build = gulp.series(compileSass, compressImages, minifyJs);
exports.default = gulp.series(
    gulp.parallel(compileSass, compressImages, minifyJs),
    watch
);

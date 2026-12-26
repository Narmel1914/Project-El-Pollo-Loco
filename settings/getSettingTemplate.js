function getSettingTemplate() {
    return /*html*/`
        <div class="settings-content" id="settings-content">
            <h2>Game controls</h2>

            <table class="settings-table">
                <thead>
                    <tr>
                        <th scope="col">Key</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                <tr>
                    <td>
                        <kbd class="settings-key" aria-label="Flèche droite">
                            <i class="bi bi-arrow-right" aria-hidden="true"></i>
                            <span class="visually-hidden">Right Arrow/span>
                        </kbd>
                    </td>
                    <td>Move Pepe to the right</td>
                </tr>
                <tr>
                    <td>
                        <kbd class="settings-key" aria-label="Flèche gauche">
                            <i class="bi bi-arrow-left" aria-hidden="true"></i>
                            <span class="visually-hidden">Left Arrow</span>
                        </kbd>
                    </td>
                    <td>Move Pepe to the left</td>
                </tr>
                 <tr>
                    <td>
                        <kbd class="settings-key settings-key--space">ESPACE</kbd>
                    </td>
                    <td>Junp Pepe </td>
                </tr>
                    <tr>
                        <td><kbd class="settings-key">D</kbd></td>
                        <td>Pepe throw a bottle</td>
                    </tr>
                </tbody>
            </table>
            <button type="button" class="btn_close" id="settings-back">
                Return
            </button>
        </div>
    `;
}
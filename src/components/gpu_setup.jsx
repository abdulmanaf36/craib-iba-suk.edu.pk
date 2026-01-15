import React from "react";
import "./gpu_setup.css";
import "../assets/fonts/font-awesome/css/font-awesome.min.css";

const GPUSetup = () => {
  return (
    <div className="gpu-setup-container">
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 16,
        }}
      >
        <a
          href="https://drive.google.com/drive/folders/1ZxRFO7cu1nc09amjMjS77U3Xf8t2ulHS?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="gpu-files-btn"
        >
          <i className="fa fa-download"></i> Download Compatible Files
        </a>
      </div>
      <h2>
        <i className="fa fa-microchip gpu-title-icon"></i> GPU Tensorflow &
        PyTorch Installation Guide
      </h2>
      <div className="gpu-section">
        <h3>
          <i className="fa fa-cogs section-icon"></i> Prerequisites
        </h3>
        <ul className="gpu-steps-list">
          <li>
            <i className="fa fa-download step-icon"></i> Install{" "}
            <b>NVidia compatible drivers</b>{" "}
            <a
              href="https://www.nvidia.com/Download/index.aspx"
              target="_blank"
              rel="noopener noreferrer"
            >
              (Official NVidia Drivers)
            </a>
          </li>
          <li>
            <i className="fa fa-windows step-icon"></i> Install{" "}
            <b>Microsoft Visual Studio</b> with C++ development workload{" "}
            <a
              href="https://visualstudio.microsoft.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              (Official Visual Studio)
            </a>
          </li>
          <li>
            <i className="fa fa-microchip step-icon"></i> Install <b>CUDA</b>{" "}
            (11.6 is working properly in my case){" "}
            <a
              href="https://developer.nvidia.com/cuda-toolkit-archive"
              target="_blank"
              rel="noopener noreferrer"
            >
              (CUDA Toolkit Archive)
            </a>
          </li>
          <li>
            <i className="fa fa-folder-open step-icon"></i> Copy <b>cuDNN</b>{" "}
            folder (compatible with the version of CUDA){" "}
            <a
              href="https://developer.nvidia.com/cudnn"
              target="_blank"
              rel="noopener noreferrer"
            >
              (cuDNN Download)
            </a>
          </li>
          <li>
            <i className="fa fa-cogs step-icon"></i> Edit{" "}
            <b>environment variables</b>. Add path for the cuDNN and CUDA
          </li>
          <li>
            <i className="fa fa-exclamation-triangle step-icon"></i> Copy{" "}
            <code>zllb.dll</code> from the following location (if you get an
            error):
            <br />
            <b>FROM</b>:<br />
            <code>
              C:\Program Files\NVIDIA Corporation\Nsight Systems
              2021.5.2\host-windows-x64
            </code>
            <br />
            <b>TO</b>:<br />
            <code>
              C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.6\bin
            </code>
            <br />
            Rename the file to <code>zlibwapi.dll</code>
          </li>
          <li>
            <i className="fa fa-python step-icon"></i> Install <b>Python 3.9</b>{" "}
            <a
              href="https://www.python.org/downloads/release/python-390/"
              target="_blank"
              rel="noopener noreferrer"
            >
              (Python 3.9 Download)
            </a>
          </li>
        </ul>
      </div>
      <div className="gpu-section">
        <h3>
          <i className="fa fa-cube section-icon"></i> TensorFlow Installation
        </h3>
        <ul className="gpu-steps-list">
          <li>
            <i className="fa fa-terminal step-icon"></i> Install{" "}
            <b>TensorFlow (&lt;2.10)</b> from command prompt:
            <br />
            <code>pip install tensorflow==2.9</code>{" "}
            <a
              href="https://www.tensorflow.org/install/gpu"
              target="_blank"
              rel="noopener noreferrer"
            >
              (Official TensorFlow GPU Guide)
            </a>
          </li>
        </ul>
      </div>
      <div className="gpu-section">
        <h3>
          <i className="fa fa-fire section-icon"></i> PyTorch Installation
        </h3>
        <ul className="gpu-steps-list">
          <li>
            <i className="fa fa-terminal step-icon"></i> Install <b>PyTorch</b>{" "}
            (check CUDA version):
            <br />
            <code>
              pip3 install torch torchvision torchaudio --index-url
              https://download.pytorch.org/whl/cu118
            </code>
            <br />
            <a
              href="https://pytorch.org/get-started/locally/"
              target="_blank"
              rel="noopener noreferrer"
            >
              (Official PyTorch Get Started)
            </a>
          </li>
        </ul>
      </div>
      <div className="gpu-section">
        <h3>
          <i className="fa fa-laptop section-icon"></i> Tools & Testing
        </h3>
        <ul className="gpu-steps-list">
          <li>
            <i className="fa fa-laptop step-icon"></i> Install{" "}
            <b>Jupyter/VSCode</b> as per your convenience
          </li>
          <li>
            <i className="fa fa-check-circle step-icon"></i> Test the GPU by
            running the <code>testing.py</code> program given in the folder.
            <br />
            Also view the <b>Task Manager</b> during program execution to verify
            the GPU utilization.
            <br />
            You may also view the GPU utilization by running{" "}
            <code>nvidia-smi</code> command on cmd.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default GPUSetup;
